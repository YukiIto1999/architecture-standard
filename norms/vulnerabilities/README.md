# vulnerabilities

vulnerabilities は、自分のシステムと依存の脆弱性を、どう見つけ、どの期限で直して届け、報告するかを決める規範のグループである。
既知の脆弱性は影響と到達可能性で扱いを決め、稼働中のシステムに対する自動の脆弱性スキャンをデプロイ前の検証に組み込む。
外部からの脆弱性の報告を受ける窓口と開示の方針を公開し、法令が求める脆弱性とインシデントの報告に備える。配布した成果物には、修正を受け取る側へ届ける経路を用意する。

依存を取り込む前の出所の確認とバージョンの固定は [supply-chain](../supply-chain/README.md)、守る資産と想定する攻撃者は [threats](../threats/README.md) が扱う。
攻撃者の視点の検証と法令の届け出の進め方は [process/incident](../../process/incident.md) にある。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [既知の脆弱性は影響と到達可能性で扱いを決める](./known-vulnerabilities.md) | 必須 | 依存するコンポーネントを使って成果物をビルドするシステム。 |
| [法令が届け出を求める製品は、対象かどうかを役割と除外で判定し、悪用された脆弱性と重大な事故ごとに届け先と期限を前もって手順に定める](./statutory-vulnerability-reporting.md) | 必須 | `配布: する` か `アクセス元: インターネット` のシステムで、製品の脆弱性か事故の届け出を求める法令（EU の Cyber Resilience Act など）が適用される市場に、製品を事業として提供するもの。 |
| [稼働中のシステムに対する自動の脆弱性スキャンをデプロイ前の検証に組み込み、手動のペネトレーションテストとは分ける](./dynamic-security-testing.md) | 既定 | `アクセス元: インターネット` で、HTTP の画面か API のエンドポイントを持つシステム。 |
| [配布した成果物には、修正を受け取る側へ届ける経路を用意する](./fix-delivery-for-distributed.md) | 既定 | `配布: する`、`寿命: 継続する`。 |
| [外部からの脆弱性の報告を受ける窓口と開示方針を公開する](./vulnerability-intake.md) | 既定 | `配布: する` か `アクセス元: インターネット`。 |

### 手段

- [known-vulnerabilities](./known-vulnerabilities.md)
  - [配布する実行ファイルは配布先の共有ライブラリのバージョンに依存しない形で作り、リンクした依存の修正は再ビルドしたバージョンで届ける](../../structure/deploy/layout.md#配布する実行ファイルは配布先の共有ライブラリのバージョンに依存しない形で作りリンクした依存の修正は再ビルドしたバージョンで届ける)（structure/deploy/layout.md）
  - [成果物をコンテナイメージでデプロイするなら、最終イメージに実行に必要なものだけを入れ、`root` 以外のユーザーで動かす](../../structure/deploy/layout.md#成果物をコンテナイメージでデプロイするなら最終イメージに実行に必要なものだけを入れroot-以外のユーザーで動かす)（structure/deploy/layout.md）
  - [所有者が運用するデプロイ先へは成果物をダイジェストで指定してデプロイし、デプロイする成果物の SBOM を脆弱性の検査に使う](../../structure/deploy/layout.md#所有者が運用するデプロイ先へは成果物をダイジェストで指定してデプロイしデプロイする成果物の-sbom-を脆弱性の検査に使う)（structure/deploy/layout.md）
  - [検出で止め、許容は ID ごとに理由と期限を付けて記録する](../../tools/build/osv-scanner.md#検出で止め許容は-id-ごとに理由と期限を付けて記録する)（tools/build/osv-scanner.md）
  - [検査は依存を変えたとき、リリースの前、定期の三つの時点で実行する](../../tools/build/osv-scanner.md#検査は依存を変えたときリリースの前定期の三つの時点で実行する)（tools/build/osv-scanner.md）
- [fix-delivery-for-distributed](./fix-delivery-for-distributed.md)
  - [配布の経路に更新の仕組みが無い Tauri の desktop は、Updater プラグインの署名を検証する自動更新で修正を届ける](../../languages/rust/publication.md#配布の経路に更新の仕組みが無い-tauri-の-desktop-はupdater-プラグインの署名を検証する自動更新で修正を届ける)（languages/rust/publication.md）
  - [配布する実行ファイルは配布先の共有ライブラリのバージョンに依存しない形で作り、リンクした依存の修正は再ビルドしたバージョンで届ける](../../structure/deploy/layout.md#配布する実行ファイルは配布先の共有ライブラリのバージョンに依存しない形で作りリンクした依存の修正は再ビルドしたバージョンで届ける)（structure/deploy/layout.md）
  - [配布経路が更新を届けるならそれに任せ、届けない成果物には署名を検証する自動更新の配布先を宣言する](../../structure/deploy/layout.md#配布経路が更新を届けるならそれに任せ届けない成果物には署名を検証する自動更新の配布先を宣言する)（structure/deploy/layout.md）
  - [シェルと同梱するバックエンドは、一つの配布と更新の単位にする](../../structure/runtimes/desktop/layout.md#シェルと同梱するバックエンドは一つの配布と更新の単位にする)（structure/runtimes/desktop/layout.md）

<!-- generated:end -->
