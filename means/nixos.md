# NixOS と systemd

## 用途

所有者が運用するマシンの上で、サーバーと worker の起動・監視・再起動、リソース制限、定時起動を宣言から再現する。

## 採用

NixOS と systemd を既定とする。
前提は、`実行形態: 常駐` のサーバーか worker、または定時に起動するジョブを、所有者が運用するマシン（物理のマシンか VM）で動かすこと。
マネージドなコンテナ基盤、PaaS、FaaS へデプロイするシステムには非適用で、その基盤が起動、監視、リソース制限、定時起動を担う。
desktop、mobile、利用者の端末の OS は対象外である。
ユニットとタイマーの宣言は [means/skeleton/deploy](./skeleton/deploy/layout.md) の infrastructure に置く。
利用者の手元のマシン（WSL、家庭のマシン）で無人の常駐を保つ場合も、起動の順序と再起動の方針をユニットで宣言する。ユニットが適用されるのはゲストの OS が動いている間だけなので、次の三つをユニットの外で決める。
- 電源: ホストのマシンが休止とスリープに入らず、停電や更新の再起動の後に自動で起動する設定にする。
- ホストからゲストの起動: WSL は利用者がそれを呼ぶまで起動せず、ゲストの systemd のサービスは WSL のインスタンスを存続させない。`/etc/wsl.conf` の `[boot]` の `command` もインスタンスが起動したときに動くだけで、Windows の起動でゲストを起こさない。ホストの起動時にゲストを起こす仕組み（Windows のタスク スケジューラで、ログインを待たずに起動時に `wsl.exe -d <distro>` を実行するなど）を置き、使われていないゲストの自動の停止を止める。
- ゲストのユニット: ゲストで systemd を有効にし、常駐のユニットを起動時に有効にする。
これらを置いたら、ホストを再起動してログインしない状態で常駐が起動し応答することを、マシンの外から観測して確かめる（[outside-in-monitoring](../concerns/alerting/outside-in-monitoring.md)）。この観測が通らないなら、そのマシンを常駐のデプロイ先にせず、所有者が運用する別のマシンかマネージドな基盤を使う。

現行の設定（2026-12-15 確認、systemd 254 以降、WSL の文書 2026-10-16 版）: 再起動の間隔を伸ばす `RestartSteps=` と `RestartMaxDelaySec=` は systemd 254 で加わり、`RestartSec=` が 0 でないときだけ適用される。起動回数の上限は `StartLimitIntervalSec=` と `StartLimitBurst=` で設定し、上限を超えたユニットは起動されなくなる。WSL の文書は、systemd のサービスが WSL のインスタンスを存続させないと明記している。WSL 2 で systemd を init システムにするのはゲストの `/etc/wsl.conf` の `[boot]` の `systemd=true` である（既定は `false`）。ホストの `.wslconfig` の `[general]` の `instanceIdleTimeout`（既定 15000 ミリ秒）が過ぎると使われていないディストリビューションは止まり、-1 にすると止まらなくなる。`[wsl2]` の `vmIdleTimeout`（既定 60000 ミリ秒）は VM が停止するまでの時間で、負の値にすると `wsl.exe --shutdown` まで動き続ける。

## 判断基準

- 一つの宣言から、デプロイ先の OS、サービスのユニット、タイマーを再現できる。
- 起動・監視・再起動、リソースの上限、停止の期限、定時起動を systemd に委ね、アプリケーションに実装せずに済む。
- 一台のマシンに載せる複数のデプロイを、NixOS コンテナで分けられる。

## 撤回の契機

- NixOS か systemd のライセンスかリリースの方針の変更。
- デプロイ先を OS の宣言で再現できなくなる（デプロイ先がマネージドな基盤へ移るなど、前提の消滅）。
- デプロイとマシンの数が、一つの宣言の単位で人が見渡せる数を超え、複数のマシンへの配置と伸縮を基盤に任せる必要が出る。移る先は、まずマネージドなコンテナ基盤（コンテナを渡せば配置、伸縮、再起動を基盤が行い、クラスターを所有者が運用しないもの）を検討し、Kubernetes は、マネージドなコンテナ基盤が表せない配置の制約（同じマシンへの同居と分離、独自のコントローラー、複数の基盤の間で同じ宣言を使うこと）が要るときに限る。

## 手段

### deploy の実行基盤への委譲は、systemd のユニットの設定で宣言する

[deploy](./skeleton/deploy/layout.md) の「実行基盤の宣言に置き、アプリケーションに再実装しない」を、NixOS では次の形で宣言する。
server と worker のエントリポイントはユニットの `ExecStart=` から直接起動し、成果物を個別のアプリケーションコンテナに包まない。
再起動は `Restart=`、停止の期限は `TimeoutStopSec=`、リソースの上限は `MemoryMax=`、`CPUQuota=`、`TasksMax=` で設定する。
再起動の繰り返しは `RestartSteps=` と `RestartMaxDelaySec=` で間隔を伸ばし、`StartLimitIntervalSec=` と `StartLimitBurst=` で上限を設定し、上限に達して失敗したユニットを観測できるようにする。

- 実現する: [reuse-before-new](../principles/scope/reuse-before-new.md)、[graceful-shutdown](../concerns/lifecycle/graceful-shutdown.md)
- 判定:
  - ユニットの `ExecStart=` がコンテナのランタイムを起動している。
  - `TimeoutStopSec=` の期限の中で、プログラムが受付をやめて終わらない。
  - `Restart=` を設定したユニットに、起動回数の上限か、上限に達して失敗したことを知る経路が無い。

### 一台のマシンに載せる複数のデプロイは、デプロイごとの NixOS コンテナで分ける

複数のデプロイが載るマシンでは、デプロイごとに NixOS コンテナ（`containers.<name>`）を宣言し、ネットワーク、永続ストレージ、書き込み権限、リソースの上限をデプロイ単位で割り当てる。
マシン側はコンテナの起動と停止、デプロイ全体のリソースの上限、デプロイ間で共有する公開エンドポイントのリスナーを担い、コンテナの中の systemd がデプロイのサービスを担う。
永続ストレージの寿命はコンテナの再生成と分ける。
NixOS コンテナはマシンとカーネルを共有するので、信頼しない管理者や利用者から分けるときはマシンか VM を分ける。

- 実現する: [least-privilege](../concerns/authorization/least-privilege.md)、[minimal-attack-surface](../concerns/threats/minimal-attack-surface.md)
- 前提: 一台のマシンに複数のデプロイを載せる。
- 判定:
  - デプロイのサービスの権限で、他のデプロイの永続ストレージへの書き込みか管理操作ができる。
  - 公開を宣言していない待受に、マシンの外か同じマシンの他のデプロイから到達できる。
  - コンテナの置き換えで永続ストレージが初期化される。

### 共有するマシンのデプロイの一覧は各デプロイの宣言から作り、反映は自分のデプロイのエンドポイントで確かめる

マシン上のデプロイの一覧（マシンの宣言が読むコンテナの集合など）は、各デプロイの宣言から作り直すものとして扱う。反映では、一覧に自分のデプロイの項目だけを冪等に追加・削除する。
常駐するサービスの反映は、そのデプロイの readiness のエンドポイントで確かめ、マシン全体の集約状態（`nixos-rebuild switch` の終了ステータスや `systemctl is-system-running`）で判定しない。

- 実現する: [one-source-per-fact](../principles/data/one-source-per-fact.md)、[liveness-vs-readiness](../concerns/lifecycle/liveness-vs-readiness.md)
- 前提: 一台のマシンに、複数のプロジェクトのデプロイを載せる。
- 判定:
  - 一つのデプロイの反映が、他のデプロイの項目を書き換えるか消す。
  - 反映の成否をマシン全体の集約状態で判定している。
  - 反映を確かめるためだけの公開経路を置いている。

### 定時起動は systemd のタイマーで宣言し、一度だけの実行は予定時刻から導いたキーで守る

固定の時刻と間隔での起動は、`systemd.timers` か `systemd.services.<name>.startAt` で宣言し、起動するサービスは `oneshot` にして worker の定時起動のエントリポイントだけを起動する。
タイマーは一台のマシン上での起動のシグナルで、停止中に過ぎた時刻は `Persistent=true` でも一回の起動にまとめられる。
複数のマシンでの一回だけの起動と、過ぎたすべての予定時刻の処理は、エントリポイントが予定時刻から導いた冪等キーと永続化した記録で守る（[worker](./skeleton/surfaces/worker/layout.md)）。

- 実現する: [idempotent-operations](../concerns/idempotency/idempotent-operations.md)、[reuse-before-new](../principles/scope/reuse-before-new.md)
- 前提: 定時に起動するジョブがある。
- 判定:
  - デプロイ先に、宣言に無いタイマーがある。
  - 定時起動のエントリポイントが予定時刻から導いた冪等キーを持たず、タイマーの起動を排他か一度だけの実行の根拠にしている。
