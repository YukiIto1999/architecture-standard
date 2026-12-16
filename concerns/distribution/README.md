# distribution

distribution は、配布する成果物の出所と改ざんをどう確かめさせ、修正をどう届けるかを決める規範の関心である。
配布する成果物は、受け取る側が出所と改ざんされていないことを確かめられる形で渡し、配布したバージョンは付け直さない。

取り込む依存の出所と固定は [dependencies](../../principles/dependencies/README.md)、自分のシステムの脆弱性の発見と報告は [vulnerabilities](../vulnerabilities/README.md)、守る資産と想定する攻撃者は [threats](../threats/README.md) で扱う。

- 対象: 所有者が運用しないマシンへ渡す成果物の出所、改ざんの検出、公開した版、修正の届け方
- 前提: `配布: する`

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [配布したバージョンは付け直さず、変えるときは新しいバージョンを出す](./immutable-published-versions.md) | 必須 | `配布: する`。 |
| [配布する成果物は、受け取る側が使う前に出所と改ざんされていないことを検証できる形で渡す](./supply-chain-assurance.md) | 必須 | `配布: する`。 |
| [配布するバイナリとイメージには、SBOM と来歴を添える](./distributed-artifact-provenance.md) | 既定 | `配布: する`。 |
| [配布した成果物には、修正を受け取る側へ届ける経路を用意する](./fix-delivery-for-distributed.md) | 既定 | `配布: する`、`寿命: 継続する`。 |

### 手段

- [immutable-published-versions](./immutable-published-versions.md)
  - [配るバージョンはバージョン番号とダイジェストで一意にし、タグを付け直さず、直すときは新しいバージョンを作る](../../means/skeleton/deploy/layout.md#配るバージョンはバージョン番号とダイジェストで一意にしタグを付け直さず直すときは新しいバージョンを作る)（means/skeleton/deploy/layout.md）
- [supply-chain-assurance](./supply-chain-assurance.md)
  - [署名の鍵はビルド基盤のシークレットに置き、受け取る側は鍵とビルダーを照合して検証する](../../means/cosign.md#署名の鍵はビルド基盤のシークレットに置き受け取る側は鍵とビルダーを照合して検証する)（means/cosign.md）
  - [配布の経路に更新の仕組みが無い Tauri の desktop は、Updater プラグインの署名を検証する自動更新で修正を届ける](../../means/rust/publication.md#配布の経路に更新の仕組みが無い-tauri-の-desktop-はupdater-プラグインの署名を検証する自動更新で修正を届ける)（means/rust/publication.md）
  - [配布する成果物の署名、SBOM、来歴は、配布形態ごとに次の手段で同じビルドから作り、deploy/provenance に置く](../../means/skeleton/deploy/layout.md#配布する成果物の署名sbom来歴は配布形態ごとに次の手段で同じビルドから作りdeployprovenance-に置く)（means/skeleton/deploy/layout.md）
  - [配布経路が更新を届けるならそれに任せ、届けない成果物には署名を検証する自動更新の配布先を宣言する](../../means/skeleton/deploy/layout.md#配布経路が更新を届けるならそれに任せ届けない成果物には署名を検証する自動更新の配布先を宣言する)（means/skeleton/deploy/layout.md）
- [distributed-artifact-provenance](./distributed-artifact-provenance.md)
  - [署名の鍵はビルド基盤のシークレットに置き、受け取る側は鍵とビルダーを照合して検証する](../../means/cosign.md#署名の鍵はビルド基盤のシークレットに置き受け取る側は鍵とビルダーを照合して検証する)（means/cosign.md）
  - [配布する成果物の署名、SBOM、来歴は、配布形態ごとに次の手段で同じビルドから作り、deploy/provenance に置く](../../means/skeleton/deploy/layout.md#配布する成果物の署名sbom来歴は配布形態ごとに次の手段で同じビルドから作りdeployprovenance-に置く)（means/skeleton/deploy/layout.md）
- [fix-delivery-for-distributed](./fix-delivery-for-distributed.md)
  - [配布の経路に更新の仕組みが無い Tauri の desktop は、Updater プラグインの署名を検証する自動更新で修正を届ける](../../means/rust/publication.md#配布の経路に更新の仕組みが無い-tauri-の-desktop-はupdater-プラグインの署名を検証する自動更新で修正を届ける)（means/rust/publication.md）
  - [配布する実行ファイルは配布先の共有ライブラリのバージョンに依存しない形で作り、リンクした依存の修正は再ビルドしたバージョンで届ける](../../means/skeleton/deploy/layout.md#配布する実行ファイルは配布先の共有ライブラリのバージョンに依存しない形で作りリンクした依存の修正は再ビルドしたバージョンで届ける)（means/skeleton/deploy/layout.md）
  - [配布経路が更新を届けるならそれに任せ、届けない成果物には署名を検証する自動更新の配布先を宣言する](../../means/skeleton/deploy/layout.md#配布経路が更新を届けるならそれに任せ届けない成果物には署名を検証する自動更新の配布先を宣言する)（means/skeleton/deploy/layout.md）
  - [シェルと同梱するバックエンドは、一つの配布と更新の単位にする](../../means/skeleton/runtimes/desktop/layout.md#シェルと同梱するバックエンドは一つの配布と更新の単位にする)（means/skeleton/runtimes/desktop/layout.md）

<!-- generated:end -->
