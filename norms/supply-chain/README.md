# supply-chain

supply-chain は、依存と成果物の出所と改竄をどう防ぐかを決める規範の群である。
依存を取り込む前に出所と保守を確かめ、版を固定して既知の脆弱性を扱い、CI とビルドの cache に信頼しない入力の実行と書き込みをさせない。
外からの脆弱性の報告を受ける窓口と開示の方針を持ち、法令が求める脆弱性と事象の報告に備える。
主体の外へ配る成果物は、受け取る側が出所と改竄の無さを確かめられ、修正を受け取れる形で渡し、配った版は付け直さない。

信頼境界、権限、暗号の一般の規範は [security](../security/README.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [共有のビルドの cache には信頼した実行者だけが書き、既存の鍵を上書きさせない](./build-cache-integrity.md) | 必須 | 信頼の違う実行者（保護された branch の CI と、信頼しない変更をビルドする CI か開発者の計算機）が、同じ cache を共有する系。 |
| [主体の外へ配った版は付け直さず、変えるときは新しい版を出す](./immutable-published-versions.md) | 必須 | `成果物の流通: 主体の外へ配る`。 |
| [既知の脆弱性は影響と到達可能性で扱いを決める](./known-vulnerabilities.md) | 必須 | 依存する部品を使って成果物をビルドする系。 |
| [依存する部品の版を固定する](./pinned-dependencies.md) | 必須 | 依存する部品を使って成果物をビルドする系。 |
| [法令が届け出を求める製品は、対象かを役割と除外で判定し、悪用された脆弱性と重大な事故ごとに届け先と期限を前もって手順に持つ](./statutory-vulnerability-reporting.md) | 必須 | `成果物の流通: 主体の外へ配る` か `到達範囲: インターネット` の系で、製品の脆弱性か事故の届け出を求める法令（EU の Cyber Resilience Act など）が効く市場に、製品を事業として提供するもの。 |
| [主体の外へ配る成果物は、受け取る側が使う前に出所と改竄の無さを検証できる形で渡す](./supply-chain-assurance.md) | 必須 | `成果物の流通: 主体の外へ配る`。 |
| [CI は信頼しない入力を、secret、公開の権限、書き込みの権限を持つ文脈で実行しない](./untrusted-ci-input.md) | 必須 | 外部から変更か入力を受け取るリポジトリで、CI を使う系。 |
| [依存は取り込む前に出所と保守を確かめ、取り込んだ後は取り下げと版の終了を追う](./dependency-admission.md) | 既定 | 依存する部品を使って成果物をビルドするか、外部の管理サービスか実行基盤の上で動く系。 |
| [主体の外へ配るバイナリとイメージには、SBOM と provenance を添える](./distributed-artifact-provenance.md) | 既定 | `成果物の流通: 主体の外へ配る`。 |
| [主体の外へ配った成果物には、修正を受け取る側へ届ける経路を持つ](./fix-delivery-for-distributed.md) | 既定 | `成果物の流通: 主体の外へ配る`、`寿命: 継続する`。 |
| [外からの脆弱性の報告を受ける窓口と開示の方針を公開する](./vulnerability-intake.md) | 既定 | `成果物の流通: 主体の外へ配る` か `到達範囲: インターネット`。 |

### 手段

- [build-cache-integrity](./build-cache-integrity.md)
  - [remote cache は、既存の鍵に 409 を返すサーバーで、書き込みの資格情報を保護された branch の CI だけに渡す](../../tools/build/nx.md#remote-cache-は既存の鍵に-409-を返すサーバーで書き込みの資格情報を保護された-branch-の-ci-だけに渡す)（tools/build/nx.md）
- [immutable-published-versions](./immutable-published-versions.md)
  - [配る版は版番号と digest で一意にし、タグを付け直さず、直すときは新しい版を作る](../../structure/deploy/layout.md#配る版は版番号と-digest-で一意にしタグを付け直さず直すときは新しい版を作る)（structure/deploy/layout.md）
- [known-vulnerabilities](./known-vulnerabilities.md)
  - [主体の外へ配る実行ファイルは配布先の共有ライブラリの版に依らない形で作り、結んだ依存の修正は再ビルドした版で届ける](../../structure/deploy/layout.md#主体の外へ配る実行ファイルは配布先の共有ライブラリの版に依らない形で作り結んだ依存の修正は再ビルドした版で届ける)（structure/deploy/layout.md）
  - [成果物をコンテナのイメージで配備するなら、最終のイメージに実行に要るものだけを入れ、root でない利用者で動かす](../../structure/deploy/layout.md#成果物をコンテナのイメージで配備するなら最終のイメージに実行に要るものだけを入れroot-でない利用者で動かす)（structure/deploy/layout.md）
  - [主体が運用する配備先へは成果物を digest で指定して配備し、配備する成果物の SBOM を脆弱性の検査に使う](../../structure/deploy/layout.md#主体が運用する配備先へは成果物を-digest-で指定して配備し配備する成果物の-sbom-を脆弱性の検査に使う)（structure/deploy/layout.md）
  - [検出で止め、許容は ID ごとに理由と期限を付けて記録する](../../tools/build/osv-scanner.md#検出で止め許容は-id-ごとに理由と期限を付けて記録する)（tools/build/osv-scanner.md）
  - [検査は依存を変えたとき、リリースの前、定期の三つの時点で動かす](../../tools/build/osv-scanner.md#検査は依存を変えたときリリースの前定期の三つの時点で動かす)（tools/build/osv-scanner.md）
- [pinned-dependencies](./pinned-dependencies.md)
  - [主体が運用する配備先へは成果物を digest で指定して配備し、配備する成果物の SBOM を脆弱性の検査に使う](../../structure/deploy/layout.md#主体が運用する配備先へは成果物を-digest-で指定して配備し配備する成果物の-sbom-を脆弱性の検査に使う)（structure/deploy/layout.md）
  - [独立したリポジトリの機構は、origin、固定した Git のコミット、libs/\<mechanism\> のパスで取り込む](../../structure/libs/layout.md#独立したリポジトリの機構はorigin固定した-git-のコミットlibsmechanism-のパスで取り込む)（structure/libs/layout.md）
  - [開発環境は devenv の宣言と lock から再現し、言語の lockfile の版を再定義しない](../../tools/build/devenv.md#開発環境は-devenv-の宣言と-lock-から再現し言語の-lockfile-の版を再定義しない)（tools/build/devenv.md）
- [supply-chain-assurance](./supply-chain-assurance.md)
  - [配布の経路が更新を持たない Tauri の desktop は、updater plugin の署名を検証する自動更新で修正を届ける](../../languages/rust/publication.md#配布の経路が更新を持たない-tauri-の-desktop-はupdater-plugin-の署名を検証する自動更新で修正を届ける)（languages/rust/publication.md）
  - [主体の外へ配る成果物の署名、SBOM、provenance は、配布形態ごとに次の手段で同じビルドから作り、deploy/provenance に置く](../../structure/deploy/layout.md#主体の外へ配る成果物の署名sbomprovenance-は配布形態ごとに次の手段で同じビルドから作りdeployprovenance-に置く)（structure/deploy/layout.md）
  - [配布の経路が更新を届けるならそれに任せ、届けない成果物には署名を検証する自動更新の配布先を宣言する](../../structure/deploy/layout.md#配布の経路が更新を届けるならそれに任せ届けない成果物には署名を検証する自動更新の配布先を宣言する)（structure/deploy/layout.md）
  - [署名の鍵はビルド基盤の secret に置き、受け取る側は鍵と builder を照合して検証する](../../tools/build/cosign.md#署名の鍵はビルド基盤の-secret-に置き受け取る側は鍵と-builder-を照合して検証する)（tools/build/cosign.md）
- [distributed-artifact-provenance](./distributed-artifact-provenance.md)
  - [主体の外へ配る成果物の署名、SBOM、provenance は、配布形態ごとに次の手段で同じビルドから作り、deploy/provenance に置く](../../structure/deploy/layout.md#主体の外へ配る成果物の署名sbomprovenance-は配布形態ごとに次の手段で同じビルドから作りdeployprovenance-に置く)（structure/deploy/layout.md）
  - [署名の鍵はビルド基盤の secret に置き、受け取る側は鍵と builder を照合して検証する](../../tools/build/cosign.md#署名の鍵はビルド基盤の-secret-に置き受け取る側は鍵と-builder-を照合して検証する)（tools/build/cosign.md）
- [fix-delivery-for-distributed](./fix-delivery-for-distributed.md)
  - [配布の経路が更新を持たない Tauri の desktop は、updater plugin の署名を検証する自動更新で修正を届ける](../../languages/rust/publication.md#配布の経路が更新を持たない-tauri-の-desktop-はupdater-plugin-の署名を検証する自動更新で修正を届ける)（languages/rust/publication.md）
  - [主体の外へ配る実行ファイルは配布先の共有ライブラリの版に依らない形で作り、結んだ依存の修正は再ビルドした版で届ける](../../structure/deploy/layout.md#主体の外へ配る実行ファイルは配布先の共有ライブラリの版に依らない形で作り結んだ依存の修正は再ビルドした版で届ける)（structure/deploy/layout.md）
  - [配布の経路が更新を届けるならそれに任せ、届けない成果物には署名を検証する自動更新の配布先を宣言する](../../structure/deploy/layout.md#配布の経路が更新を届けるならそれに任せ届けない成果物には署名を検証する自動更新の配布先を宣言する)（structure/deploy/layout.md）
  - [shell と同梱するバックエンドは一組の配布と更新の単位にする](../../structure/runtimes/desktop/layout.md#shell-と同梱するバックエンドは一組の配布と更新の単位にする)（structure/runtimes/desktop/layout.md）

<!-- generated:end -->
