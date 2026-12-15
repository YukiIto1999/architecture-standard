# supply-chain

supply-chain は、依存関係と成果物の出所を確かめ、改ざんを防ぐ方法を決める規範のグループである。
依存関係を取り込む前に出所と保守の状況を確かめ、バージョンを固定して既知の脆弱性に対処し、CI とビルドキャッシュで信頼しない入力を実行させず、書き込みもさせない。
外部からの脆弱性の報告を受ける窓口と開示の方針を用意し、法令が求める脆弱性とインシデントの報告に備える。
配布する成果物は、受け取る側が出所と改ざんされていないことを確かめられ、修正を受け取れる形で渡し、配布したバージョンは付け直さない。

信頼境界、権限、暗号に関する一般の規範は [security](../security/README.md) で扱う。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [共有のビルドキャッシュには信頼したビルド環境だけが書き込み、既存のキーを上書きさせない](./build-cache-integrity.md) | 必須 | 信頼の度合いが違うビルド環境（保護されたブランチの CI と、信頼しない変更をビルドする CI か開発者のマシン）が、同じキャッシュを共有するシステム。 |
| [配布したバージョンは付け直さず、変えるときは新しいバージョンを出す](./immutable-published-versions.md) | 必須 | `配布: する`。 |
| [既知の脆弱性は影響と到達可能性で扱いを決める](./known-vulnerabilities.md) | 必須 | 依存するコンポーネントを使って成果物をビルドするシステム。 |
| [依存するコンポーネントのバージョンを固定する](./pinned-dependencies.md) | 必須 | 依存するコンポーネントを取得してビルドか実行をするシステム。 |
| [法令が届け出を求める製品は、対象かどうかを役割と除外で判定し、悪用された脆弱性と重大な事故ごとに届け先と期限を前もって手順に定める](./statutory-vulnerability-reporting.md) | 必須 | `配布: する` か `アクセス元: インターネット` のシステムで、製品の脆弱性か事故の届け出を求める法令（EU の Cyber Resilience Act など）が適用される市場に、製品を事業として提供するもの。 |
| [配布する成果物は、受け取る側が使う前に出所と改ざんされていないことを検証できる形で渡す](./supply-chain-assurance.md) | 必須 | `配布: する`。 |
| [CI は信頼しない入力を、シークレット、公開の権限、書き込みの権限を持つコンテキストで実行しない](./untrusted-ci-input.md) | 必須 | 外部から変更か入力を受け取るリポジトリで、CI を使うシステム。 |
| [依存は取り込む前に出所と保守を確かめ、取り込んだ後は取り下げとバージョンの終了を追う](./dependency-admission.md) | 既定 | 依存するコンポーネントを取得してビルドか実行をするシステムと、外部の管理サービスか実行基盤の上で動くシステム。 |
| [配布するバイナリとイメージには、SBOM と来歴を添える](./distributed-artifact-provenance.md) | 既定 | `配布: する`。 |
| [配布した成果物には、修正を受け取る側へ届ける経路を用意する](./fix-delivery-for-distributed.md) | 既定 | `配布: する`、`寿命: 継続する`。 |
| [外部からの脆弱性の報告を受ける窓口と開示方針を公開する](./vulnerability-intake.md) | 既定 | `配布: する` か `アクセス元: インターネット`。 |

### 手段

- [build-cache-integrity](./build-cache-integrity.md)
  - [リモートキャッシュは、既存のキーに 409 を返すサーバーで、書き込みの資格情報を保護されたブランチの CI だけに渡す](../../tools/build/nx.md#リモートキャッシュは既存のキーに-409-を返すサーバーで書き込みの資格情報を保護されたブランチの-ci-だけに渡す)（tools/build/nx.md）
- [immutable-published-versions](./immutable-published-versions.md)
  - [配るバージョンはバージョン番号とダイジェストで一意にし、タグを付け直さず、直すときは新しいバージョンを作る](../../structure/deploy/layout.md#配るバージョンはバージョン番号とダイジェストで一意にしタグを付け直さず直すときは新しいバージョンを作る)（structure/deploy/layout.md）
- [known-vulnerabilities](./known-vulnerabilities.md)
  - [配布する実行ファイルは配布先の共有ライブラリのバージョンに依存しない形で作り、リンクした依存の修正は再ビルドしたバージョンで届ける](../../structure/deploy/layout.md#配布する実行ファイルは配布先の共有ライブラリのバージョンに依存しない形で作りリンクした依存の修正は再ビルドしたバージョンで届ける)（structure/deploy/layout.md）
  - [成果物をコンテナイメージでデプロイするなら、最終イメージに実行に必要なものだけを入れ、`root` 以外のユーザーで動かす](../../structure/deploy/layout.md#成果物をコンテナイメージでデプロイするなら最終イメージに実行に必要なものだけを入れroot-以外のユーザーで動かす)（structure/deploy/layout.md）
  - [所有者が運用するデプロイ先へは成果物をダイジェストで指定してデプロイし、デプロイする成果物の SBOM を脆弱性の検査に使う](../../structure/deploy/layout.md#所有者が運用するデプロイ先へは成果物をダイジェストで指定してデプロイしデプロイする成果物の-sbom-を脆弱性の検査に使う)（structure/deploy/layout.md）
  - [検出で止め、許容は ID ごとに理由と期限を付けて記録する](../../tools/build/osv-scanner.md#検出で止め許容は-id-ごとに理由と期限を付けて記録する)（tools/build/osv-scanner.md）
  - [検査は依存を変えたとき、リリースの前、定期の三つの時点で実行する](../../tools/build/osv-scanner.md#検査は依存を変えたときリリースの前定期の三つの時点で実行する)（tools/build/osv-scanner.md）
- [pinned-dependencies](./pinned-dependencies.md)
  - [所有者が運用するデプロイ先へは成果物をダイジェストで指定してデプロイし、デプロイする成果物の SBOM を脆弱性の検査に使う](../../structure/deploy/layout.md#所有者が運用するデプロイ先へは成果物をダイジェストで指定してデプロイしデプロイする成果物の-sbom-を脆弱性の検査に使う)（structure/deploy/layout.md）
  - [独立したリポジトリの機構は、出所、固定した Git のコミット、libs/\<mechanism\> のパスで取り込む](../../structure/libs/layout.md#独立したリポジトリの機構は出所固定した-git-のコミットlibsmechanism-のパスで取り込む)（structure/libs/layout.md）
  - [開発環境は devenv の宣言とロックファイルから再現し、言語のロックファイルのバージョンを再定義しない](../../tools/build/devenv.md#開発環境は-devenv-の宣言とロックファイルから再現し言語のロックファイルのバージョンを再定義しない)（tools/build/devenv.md）
- [supply-chain-assurance](./supply-chain-assurance.md)
  - [配布の経路に更新の仕組みが無い Tauri の desktop は、Updater プラグインの署名を検証する自動更新で修正を届ける](../../languages/rust/publication.md#配布の経路に更新の仕組みが無い-tauri-の-desktop-はupdater-プラグインの署名を検証する自動更新で修正を届ける)（languages/rust/publication.md）
  - [配布する成果物の署名、SBOM、来歴は、配布形態ごとに次の手段で同じビルドから作り、deploy/provenance に置く](../../structure/deploy/layout.md#配布する成果物の署名sbom来歴は配布形態ごとに次の手段で同じビルドから作りdeployprovenance-に置く)（structure/deploy/layout.md）
  - [配布経路が更新を届けるならそれに任せ、届けない成果物には署名を検証する自動更新の配布先を宣言する](../../structure/deploy/layout.md#配布経路が更新を届けるならそれに任せ届けない成果物には署名を検証する自動更新の配布先を宣言する)（structure/deploy/layout.md）
  - [署名の鍵はビルド基盤のシークレットに置き、受け取る側は鍵とビルダーを照合して検証する](../../tools/build/cosign.md#署名の鍵はビルド基盤のシークレットに置き受け取る側は鍵とビルダーを照合して検証する)（tools/build/cosign.md）
- [distributed-artifact-provenance](./distributed-artifact-provenance.md)
  - [配布する成果物の署名、SBOM、来歴は、配布形態ごとに次の手段で同じビルドから作り、deploy/provenance に置く](../../structure/deploy/layout.md#配布する成果物の署名sbom来歴は配布形態ごとに次の手段で同じビルドから作りdeployprovenance-に置く)（structure/deploy/layout.md）
  - [署名の鍵はビルド基盤のシークレットに置き、受け取る側は鍵とビルダーを照合して検証する](../../tools/build/cosign.md#署名の鍵はビルド基盤のシークレットに置き受け取る側は鍵とビルダーを照合して検証する)（tools/build/cosign.md）
- [fix-delivery-for-distributed](./fix-delivery-for-distributed.md)
  - [配布の経路に更新の仕組みが無い Tauri の desktop は、Updater プラグインの署名を検証する自動更新で修正を届ける](../../languages/rust/publication.md#配布の経路に更新の仕組みが無い-tauri-の-desktop-はupdater-プラグインの署名を検証する自動更新で修正を届ける)（languages/rust/publication.md）
  - [配布する実行ファイルは配布先の共有ライブラリのバージョンに依存しない形で作り、リンクした依存の修正は再ビルドしたバージョンで届ける](../../structure/deploy/layout.md#配布する実行ファイルは配布先の共有ライブラリのバージョンに依存しない形で作りリンクした依存の修正は再ビルドしたバージョンで届ける)（structure/deploy/layout.md）
  - [配布経路が更新を届けるならそれに任せ、届けない成果物には署名を検証する自動更新の配布先を宣言する](../../structure/deploy/layout.md#配布経路が更新を届けるならそれに任せ届けない成果物には署名を検証する自動更新の配布先を宣言する)（structure/deploy/layout.md）
  - [シェルと同梱するバックエンドは、一つの配布と更新の単位にする](../../structure/runtimes/desktop/layout.md#シェルと同梱するバックエンドは一つの配布と更新の単位にする)（structure/runtimes/desktop/layout.md）

<!-- generated:end -->
