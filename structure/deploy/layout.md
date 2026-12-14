# deploy の構造

deploy は、surface と runtime の成果物を配備先へ届け、主体の外へ配る置き場である。置くかどうかは [skeleton](../skeleton.md) の deploy の節による。
この部で infrastructure は配備先の宣言を指し、core の infrastructure の層とは別である。

## 区画は前提が成り立つものだけ置く

```
deploy/
├─ infrastructure/   配備先の宣言
├─ delivery/         成果物を配備先へ反映する定義
├─ provenance/       成果物の署名、SBOM、provenance
└─ secrets/          暗号化した secret
```

infrastructure は配備先を自分たちで運用するとき、delivery は配備先へ反映するとき、provenance は下の配布形態の表が署名か provenance を求めるとき、secrets は secret をリポジトリで持つときに置く。

- 実現する: [proportional-mechanisms](../../norms/scope/proportional-mechanisms.md)、[consistent-patterns](../../norms/code/consistent-patterns.md)
- 判定: 主体が運用する配備先へだけ配備するプロジェクトに、provenance の区画がある。

## 同じ主体のプロジェクトは同じ deploy の形を使い、各プロジェクトの配備の宣言はそのプロジェクトの中に置く

接続先、secret の参照、移行の適用計画のような一つのプロジェクトの配備の事実は、そのプロジェクトの `deploy/` に置く。開発環境の設定（dotfiles、エディタやエージェントの設定）に、プロジェクトの配備の事実を置かない。
同じ主体の複数のプロジェクトは、区画、宣言の書き方、反映の入口を揃え、新しいプロジェクトも同じ形で始める。

- 実現する: [consistent-patterns](../../norms/code/consistent-patterns.md)、[information-scope](../../norms/documentation/information-scope.md)
- 判定:
  - 同じ主体のプロジェクトのあいだで、deploy の区画か反映の入口が理由なく違う。
  - プロジェクトの接続先や配備の手順が、開発環境の設定か別のプロジェクトにだけある。

## 共有する配備先そのものの事実は、その配備先を所有する一か所に置き、各プロジェクトは参照する

hardware、計算機の利用者、接続の経路、共有する listener、計算機の鍵、OS の世代は、どの配備にも属さない配備先そのものの事実である。これらの正本は、その配備先を所有する一つのリポジトリ（配備先のプロジェクトか、そのプロジェクトの `deploy/infrastructure/`）に置き、載る各プロジェクトはそれを参照して再定義しない。どこが所有するかは、載る各プロジェクトの README に一文で書く。
共有する配備先は、配備先そのものの事実と各配備の宣言から再現し、動いている実行環境から数え上げない。

- 実現する: [one-source-per-fact](../../norms/facts/one-source-per-fact.md)
- 前提: 一つの配備先に二つ以上のプロジェクトの配備を載せる。
- 判定:
  - 同じ listener、OS の世代、計算機の鍵が、複数のプロジェクトに別々に宣言されている。
  - 配備先を、宣言でなく動いている実行環境の一覧から作り直している。

## 一つの配備先に複数の配備を載せるなら、配備ごとに隔離した実行環境を持ち、反映は自分の配備だけを変える

配備ごとに、ネットワーク、永続領域、書き込み権限、資源の上限を分ける。反映は自分の配備の項だけを加え除き、他の配備の宣言と永続領域を変えない。隔離の機構と確かめ方は [tools/platforms/nixos](../../tools/platforms/nixos.md) にある。

- 実現する: [least-privilege](../../norms/security/least-privilege.md)、[defense-in-depth](../../norms/security/defense-in-depth.md)
- 前提: 一つの配備先に二つ以上の配備を載せる。
- 判定:
  - ある配備の service の権限で、別の配備の永続領域へ書き込めるか、管理操作ができる。
  - 一つの配備の反映が、別の配備の宣言か永続領域を変えている。

## 顧客ごとに配備を分けて tenant を分けるなら、一つの配備に一つの顧客のシステムとデータストアを立てる

- 実現する: [tenant-isolation](../../norms/authorization/tenant-isolation.md)
- 前提: `tenant: 複数` で、顧客ごとに専有の配備を提供する業務モデル。複数の顧客が一つの配備を共有する系は、[tenant-isolation](../../norms/authorization/tenant-isolation.md) と [tenant-scoped-rows](../../norms/persistence/tenant-scoped-rows.md) を行で実現する。
- 判定: 顧客ごとに専有とした配備のデータストアに、別の顧客の行がある。

## サービスの起動、監視、再起動、資源の制限、定時の起動は実行基盤の宣言に置き、アプリケーションに再実装しない

宣言は `deploy/infrastructure/` に置き、起動する入口と設定は成果物の起動と設定の公開契約を入力にする。プログラムは停止の合図を受けた後の受付の停止と期限内の終了を自分で受け持つ。実行基盤の採用は [tools/platforms/nixos](../../tools/platforms/nixos.md) が、worker の定時の入口は [worker](../surfaces/worker/layout.md) が持つ。

- 実現する: [reuse-before-new](../../norms/scope/reuse-before-new.md)、[graceful-shutdown](../../norms/lifecycle/graceful-shutdown.md)
- 前提: 主体が運用する配備先で、サービスを宣言で管理できる実行基盤を使う。
- 判定:
  - アプリケーションが、自分の再起動の loop、資源の上限の強制、固定の時刻の scheduler を持つ。
  - 再起動か資源の上限の設定が、実行基盤の宣言とアプリケーションの両方にある。

## 手元で使う成果物と配る成果物は一つの実装にし、配布の経路ごとの違いはビルドの入力で組み立てる

配布の経路（store、marketplace、パッケージレジストリ、自前の配布先）が求める metadata、識別子、署名の設定、接続先は、同じ実装をビルドするときの経路ごとの入力として組み立てる。登録、審査、channel の運用は、配ると決めてから始める。
配らないことを、host の読み込みの条件、権限、接続先の認証を緩める理由にしない。

- 実現する: [no-speculation](../../norms/scope/no-speculation.md)、[least-privilege](../../norms/security/least-privilege.md)
- 判定:
  - 手元用と配布用で、別のソースか経路で分岐した実装がある。
  - 手元で読み込むために、配る版より広い権限か緩い認証を宣言している。

## 主体の外へ配る成果物の署名、SBOM、provenance は、配布形態ごとに次の手段で同じビルドから作り、deploy/provenance に置く

| 配布形態 | 署名 | SBOM | provenance |
|---|---|---|---|
| パッケージレジストリへ公開する | レジストリの仕組み（trusted publishing など） | 作らない（利用側が依存を解決する） | レジストリが受け付けるなら作る |
| バイナリやイメージを主体の外へ配る | Cosign の鍵ペア署名 | 配る最終成果物から作る | SLSA の Build Provenance |
| 自動更新する desktop や拡張 | updater の署名か、OS や store の署名 | 配る最終成果物から作る | SLSA の Build Provenance |

作る時点と検証の時点は [process/release](../../process/release.md) が持つ。機構の採用は [cosign](../../tools/build/cosign.md) と [syft](../../tools/build/syft.md) による。

- 実現する: [supply-chain-assurance](../../norms/supply-chain/supply-chain-assurance.md)、[distributed-artifact-provenance](../../norms/supply-chain/distributed-artifact-provenance.md)
- 判定:
  - 配る成果物の署名、SBOM、provenance が、配る成果物と別のビルドで作られている。
  - 署名か provenance を備える成果物を、検証せずに配備するか更新に使っている。

## 配る版は版番号と digest で一意にし、タグを付け直さず、直すときは新しい版を作る

- 実現する: [immutable-published-versions](../../norms/supply-chain/immutable-published-versions.md)
- 前提: `成果物の流通: 主体の外へ配る`。
- 判定: 配布の手順に、既存のタグか版番号を上書きする操作（force push、同じ版の再公開）がある。

## 配布の経路が更新を届けるならそれに任せ、届けない成果物には署名を検証する自動更新の配布先を宣言する

store、marketplace、OS のパッケージの仕組みのように、経路が更新の配信と検証を備えるなら、自前の更新の機構を作らない。
経路が更新を届けない desktop や拡張に自動更新を付けるなら、更新の配布先を `deploy/infrastructure/` に宣言し、更新の機構が署名を検証してから適用する。desktop の更新の機構は言語の採用（[rust の publication](../../languages/rust/publication.md)）による。

- 実現する: [fix-delivery-for-distributed](../../norms/supply-chain/fix-delivery-for-distributed.md)、[supply-chain-assurance](../../norms/supply-chain/supply-chain-assurance.md)
- 判定:
  - 更新を届ける経路で配る成果物が、自前の更新の確認や取得の機構を持つ。
  - 自前の更新の配布先が宣言に無く、手で用意されている。

## 主体が運用する配備先へは成果物を digest で指定して配備し、配備する成果物の SBOM を脆弱性の検査に使う

署名と provenance は、配る成果物の前提に当たらないので求めない。SBOM は配備する最終成果物から作る。

- 実現する: [known-vulnerabilities](../../norms/supply-chain/known-vulnerabilities.md)、[pinned-dependencies](../../norms/supply-chain/pinned-dependencies.md)
- 前提: `成果物の流通: 主体の中で完結する` で、作った計算機の外の配備先で動かす。
- 判定:
  - 配備の宣言が、成果物を可変のタグで指定している。
  - 配備する成果物の依存の一覧を、脆弱性の検査に掛けていない。

## deploy は成果物と、その起動と設定の公開契約だけを入力にする

deploy は core の業務型や operation を参照しない。スキーマの移行は、所有者が公開する移行の成果物と適用時の設定を入力にする。配備先ごとの違いは infrastructure と delivery の定義に閉じる。

- 実現する: [stable-abstract-dependencies](../../norms/modularity/stable-abstract-dependencies.md)
- 判定: deploy のスクリプトが、core のソースか内部の operation を呼んでいる。

## 配備先は宣言で定義し、同じ宣言から同じ配備先を再現する

一つの配備先の宣言を一つの単位にまとめ、複数の配備先の定義を一つの単位に混ぜない。手で変えた構成を作らない。

- 実現する: [one-source-per-fact](../../norms/facts/one-source-per-fact.md)
- 前提: 主体が運用する配備先がある。
- 判定: 配備先の構成に、宣言に無い手作業の変更がある。

## delivery は版を付けた不変の成果物を desired state として反映し、戻すときは前の版の宣言へ戻す

動いている配備先を手続きで書き換えない。戻すか前進の修正かの判断は [process/release の「戻すか前進の修正かを決める」](../../process/release.md#戻すか前進の修正かを決める) による。
戻せる間は、戻す先の版の成果物（イメージ、パッケージ）と配備の宣言を置き場の保持の規則で消さず、反映の前にそれらを取得できることを確かめる。
独立した移行の集合を適用する計画は delivery の反映定義に含め、各所有者の成果物を入力にして順に適用し、移行の SQL を delivery へ写して一つの原本にしない。

- 実現する: [incremental-reversible-change](../../norms/change/incremental-reversible-change.md)、[migration-applier](../../norms/migration/migration-applier.md)
- 判定:
  - 戻すために新しい版を切るか、動いている配備先を手で書き換えている。
  - 戻す先の版の成果物か宣言が保持の規則で消える設定のまま、戻せる段として反映している。
  - 複数の所有者の移行が、delivery の中の一つのファイルに写されている。

## secret は deploy/secrets に暗号化して置き、宣言には参照を置く

暗号化の機構の採用は [tools/platforms/sops](../../tools/platforms/sops.md) にある。

- 実現する: [secret-storage](../../norms/secrets/secret-storage.md)
- 前提: secret をリポジトリで持つ。
- 判定: deploy の宣言か delivery の定義に、secret の値が平文で現れる。
