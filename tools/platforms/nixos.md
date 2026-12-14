# NixOS と systemd

## 用途

主体が運用する計算機の上で、サーバーと worker の起動・監視・再起動、資源制限、定時起動を宣言から再現する。

## 採用

NixOS と systemd を既定とする。
前提は、`動き方: 常駐する` のサーバーか worker、または定時に起動する仕事を、主体が運用する計算機（物理の計算機か VM）で動かすこと。
managed なコンテナ基盤、PaaS、FaaS へ配備する系には非適用で、その基盤が起動、監視、資源制限、定時起動を担う。
desktop、mobile、利用者の端末の OS は対象外である。
unit と timer の宣言は [structure/deploy](../../structure/deploy/layout.md) の infrastructure に置く。
利用者の手元の計算機（WSL、家庭の計算機）で無人の常駐を保つ場合も、起動の順と再起動の方針を unit で宣言する。unit が効くのは guest の OS が動いている間だけなので、次の三つを unit の外で決める。
- 電源: host の計算機が休止と sleep に入らず、停電や更新の再起動の後に自動で起動する設定にする。
- host から guest の起動: WSL は利用者がそれを呼ぶまで起動せず、guest の systemd のサービスは WSL のインスタンスを存続させない。`/etc/wsl.conf` の `[boot]` の `command` もインスタンスが起動したときに動くだけで、Windows の起動で guest を起こさない。host の起動時に guest を起こす仕組み（Windows のタスク スケジューラで、login を待たずに起動時に `wsl.exe -d <distro>` を走らせるなど）を置き、使われていない guest の自動の停止を止める。
- guest の unit: guest で systemd を有効にし、常駐の unit を起動時に有効にする。
これらを置いたら、host を再起動して login しない状態で常駐が起動し応答することを、計算機の外から観測して確かめる（[outside-in-monitoring](../../norms/reliability/outside-in-monitoring.md)）。この観測が通らないなら、その計算機を常駐の配備先にせず、主体が運用する別の計算機か managed な基盤を使う。

現行の設定（2026-12-15 確認、systemd 254 以降、WSL の文書 2026-10-16 版）: 再起動の間隔を伸ばす `RestartSteps=` と `RestartMaxDelaySec=` は systemd 254 で加わり、`RestartSec=` が零でないときだけ効く。起動の回数の上限は `StartLimitIntervalSec=` と `StartLimitBurst=` で置き、上限を超えた unit は起動されなくなる。WSL の文書は、systemd のサービスが WSL のインスタンスを存続させないと明記する。WSL 2 で systemd を init にするのは guest の `/etc/wsl.conf` の `[boot]` の `systemd=true` である（既定は false）。host の `.wslconfig` の `[general]` の `instanceIdleTimeout`（既定 15000 ミリ秒）が過ぎると使われていない distro は止まり、-1 で止まらなくなる。`[wsl2]` の `vmIdleTimeout`（既定 60000 ミリ秒）は VM の停止までの時間で、負の値で `wsl.exe --shutdown` まで動き続ける。

## 判断基準

- 一つの宣言から、配備先の OS、サービスの unit、timer を再現できる。
- 起動・監視・再起動、資源の上限、停止の期限、定時起動を systemd に委ね、アプリケーションに持たせずに済む。
- 一台の計算機に載せる複数の配備を、NixOS コンテナで分けられる。

## 撤回の契機

- NixOS か systemd のライセンスかリリースの方針の変更。
- 配備先を OS の宣言で再現できなくなる（配備先が managed な基盤へ移るなど、前提の消滅）。
- 配備と計算機の数が、一つの宣言の単位で人が見渡せる数を超え、複数の計算機への配置と伸縮を基盤に任せる必要が出る。移る先は、まず managed なコンテナ基盤（コンテナを渡せば配置、伸縮、再起動を基盤が行い、cluster を主体が運用しないもの）を検討し、Kubernetes は、managed なコンテナ基盤が表せない配置の制約（同じ計算機への同居と分離、独自の controller、複数の基盤の間で同じ宣言を使うこと）が要るときに限る。

## 手段

### deploy の実行基盤への委譲は、systemd の unit の設定で宣言する

[deploy](../../structure/deploy/layout.md) の「実行基盤の宣言に置き、アプリケーションに再実装しない」を、NixOS では次の形で宣言する。
server と worker の入口は unit の `ExecStart=` から直接起動し、成果物を個別のアプリケーションコンテナに包まない。
再起動は `Restart=`、停止の期限は `TimeoutStopSec=`、資源の上限は `MemoryMax=`、`CPUQuota=`、`TasksMax=` に置く。
再起動の繰り返しは `RestartSteps=` と `RestartMaxDelaySec=` で間隔を伸ばし、`StartLimitIntervalSec=` と `StartLimitBurst=` で上限を置き、上限で失敗した unit を観測に出す。

- 実現する: [reuse-before-new](../../norms/scope/reuse-before-new.md)、[graceful-shutdown](../../norms/lifecycle/graceful-shutdown.md)
- 判定:
  - unit の `ExecStart=` がコンテナの runtime を起動している。
  - `TimeoutStopSec=` の期限の中で、プログラムが受付をやめて終わらない。
  - `Restart=` を置いた unit に、起動の回数の上限か、上限で失敗したことを知る経路が無い。

### 一台の計算機に載せる複数の配備は、配備ごとの NixOS コンテナで分ける

複数の配備が載る計算機では、配備ごとに NixOS コンテナ（`containers.<name>`）を宣言し、ネットワーク、永続領域、書き込み権限、資源の上限を配備の単位で割り当てる。
計算機の側はコンテナの起動と停止、配備全体の資源の上限、配備の間で共有する公開入口の listener を持ち、コンテナの中の systemd が配備のサービスを持つ。
永続領域の寿命はコンテナの再生成と分ける。
NixOS コンテナは計算機と kernel を共有するので、信頼しない管理者や利用者から分けるときは計算機か VM を分ける。

- 実現する: [least-privilege](../../norms/security/least-privilege.md)、[minimal-attack-surface](../../norms/security/minimal-attack-surface.md)
- 前提: 一台の計算機に複数の配備を載せる。
- 判定:
  - 配備のサービスの権限で、他の配備の永続領域への書き込みか管理操作ができる。
  - 公開を宣言していない待受に、計算機の外か同じ計算機の他の配備から到達できる。
  - コンテナの置き換えで永続領域が初期化される。

### 共有する計算機の配備の一覧は各配備の宣言から作り、反映は自分の配備の面で確かめる

計算機の上の配備の一覧（計算機の宣言が読むコンテナの集合など）は、各配備の宣言から作り直すものとして扱い、反映は一覧へ自分の配備の項だけを冪等に加除する。
常駐するサービスの反映は、その配備の準備の面で確かめ、計算機全体の集約状態（`nixos-rebuild switch` の終了 status や `systemctl is-system-running`）で判定しない。

- 実現する: [one-source-per-fact](../../norms/facts/one-source-per-fact.md)、[liveness-vs-readiness](../../norms/lifecycle/liveness-vs-readiness.md)
- 前提: 一台の計算機に、複数のプロジェクトの配備を載せる。
- 判定:
  - 一つの配備の反映が、他の配備の項を書き換えるか消す。
  - 反映の成否を計算機全体の集約状態で判定している。
  - 反映を確かめるためだけの公開経路を置いている。

### 定時起動は systemd の timer で宣言し、一度だけの実行は予定時刻の鍵で守る

固定の時刻と間隔の起動は、`systemd.timers` か `systemd.services.<name>.startAt` で宣言し、起動するサービスは oneshot にして worker の定時起動の入口だけを起動する。
timer は一台の計算機の上での起動の合図で、停止中に過ぎた時刻は `Persistent=true` でも一回の起動にまとまる。
複数の計算機での一回だけの起動と、過ぎたすべての予定時刻の処理は、入口が予定時刻から導いた冪等の鍵と durable な記録で守る（[worker](../../structure/surfaces/worker/layout.md)）。

- 実現する: [idempotent-operations](../../norms/idempotency/idempotent-operations.md)、[reuse-before-new](../../norms/scope/reuse-before-new.md)
- 前提: 定時に起動する仕事を持つ。
- 判定:
  - 配備先に、宣言に無い timer がある。
  - 定時起動の入口が予定時刻から導いた冪等の鍵を持たず、timer の起動を排他か一度だけの実行の根拠にしている。
