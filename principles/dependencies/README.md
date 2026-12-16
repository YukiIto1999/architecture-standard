# dependencies

dependencies は、取り込む依存とビルドの入力の出所と改ざんをどう確かめるかを決める規範の主題である。
依存関係は出所を確かめ、公開から一定の期間を待ってから取り込んでバージョンを固定し、CI とビルドキャッシュで信頼しない入力を実行させず、書き込みもさせない。

依存の候補を作るか足すかは [scope](../scope/README.md)、配布する成果物は [distribution](../../concerns/distribution/README.md)、自分のシステムの脆弱性の発見と報告は [vulnerabilities](../../concerns/vulnerabilities/README.md)、守る資産と想定する攻撃者は [threats](../../concerns/threats/README.md) で扱う。

- 対象: 取り込む依存とビルドの入力の採否、出所、固定、既知の脆弱性（配布する成果物は distribution）

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [共有のビルドキャッシュには信頼したビルド環境だけが書き込み、既存のキーを上書きさせない](./build-cache-integrity.md) | 必須 | 信頼の度合いが違うビルド環境（保護されたブランチの CI と、信頼しない変更をビルドする CI か開発者のマシン）が、同じキャッシュを共有するシステム。 |
| [既知の脆弱性は影響と到達可能性で扱いを決める](./known-vulnerabilities.md) | 必須 | 依存するコンポーネントを使って成果物をビルドするシステム。 |
| [依存するコンポーネントのバージョンを固定する](./pinned-dependencies.md) | 必須 | 依存するコンポーネントを取得してビルドか実行をするシステム。 |
| [CI は信頼しない入力を、シークレット、公開の権限、書き込みの権限を持つコンテキストで実行しない](./untrusted-ci-input.md) | 必須 | 外部から変更か入力を受け取るリポジトリで、CI を使うシステム。 |
| [依存は、出所を確かめて公開から一定の期間を待ってから取り込み、取り込んだ後は取り下げとバージョンの終了を追う](./dependency-admission.md) | 既定 | 依存するコンポーネントを取得してビルドか実行をするシステムと、外部の管理サービスか実行基盤の上で動くシステム。 |
| [依存と製品は、保守の継続、提供条件、持ち込む依存と権限、独立に確かめた保証で選び、バージョンは保守されている系列に追随する](./dependency-adoption.md) | 既定 | 新しい依存、製品、ツールを採用するか、採用した依存のバージョンの系列を決める場面。 |

### 手段

- [build-cache-integrity](./build-cache-integrity.md)
  - [リモートキャッシュは、既存のキーに 409 を返すサーバーで、書き込みの資格情報を保護されたブランチの CI だけに渡す](../../means/nx.md#リモートキャッシュは既存のキーに-409-を返すサーバーで書き込みの資格情報を保護されたブランチの-ci-だけに渡す)（means/nx.md）
- [known-vulnerabilities](./known-vulnerabilities.md)
  - [検出で止め、許容は ID ごとに理由と期限を付けて記録する](../../means/osv-scanner.md#検出で止め許容は-id-ごとに理由と期限を付けて記録する)（means/osv-scanner.md）
  - [検査は依存を変えたとき、リリースの前、定期の三つの時点で実行する](../../means/osv-scanner.md#検査は依存を変えたときリリースの前定期の三つの時点で実行する)（means/osv-scanner.md）
  - [配布する実行ファイルは配布先の共有ライブラリのバージョンに依存しない形で作り、リンクした依存の修正は再ビルドしたバージョンで届ける](../../means/skeleton/deploy/layout.md#配布する実行ファイルは配布先の共有ライブラリのバージョンに依存しない形で作りリンクした依存の修正は再ビルドしたバージョンで届ける)（means/skeleton/deploy/layout.md）
  - [成果物をコンテナイメージでデプロイするなら、最終イメージに実行に必要なものだけを入れ、`root` 以外のユーザーで動かす](../../means/skeleton/deploy/layout.md#成果物をコンテナイメージでデプロイするなら最終イメージに実行に必要なものだけを入れroot-以外のユーザーで動かす)（means/skeleton/deploy/layout.md）
  - [所有者が運用するデプロイ先へは成果物をダイジェストで指定してデプロイし、デプロイする成果物の SBOM を脆弱性の検査に使う](../../means/skeleton/deploy/layout.md#所有者が運用するデプロイ先へは成果物をダイジェストで指定してデプロイしデプロイする成果物の-sbom-を脆弱性の検査に使う)（means/skeleton/deploy/layout.md）
- [pinned-dependencies](./pinned-dependencies.md)
  - [開発環境は devenv の宣言とロックファイルから再現し、言語のロックファイルのバージョンを再定義しない](../../means/devenv.md#開発環境は-devenv-の宣言とロックファイルから再現し言語のロックファイルのバージョンを再定義しない)（means/devenv.md）
  - [所有者が運用するデプロイ先へは成果物をダイジェストで指定してデプロイし、デプロイする成果物の SBOM を脆弱性の検査に使う](../../means/skeleton/deploy/layout.md#所有者が運用するデプロイ先へは成果物をダイジェストで指定してデプロイしデプロイする成果物の-sbom-を脆弱性の検査に使う)（means/skeleton/deploy/layout.md）
  - [独立したリポジトリの機構は、出所、固定した Git のコミット、libs/\<mechanism\> のパスで取り込む](../../means/skeleton/libs/layout.md#独立したリポジトリの機構は出所固定した-git-のコミットlibsmechanism-のパスで取り込む)（means/skeleton/libs/layout.md）

<!-- generated:end -->
