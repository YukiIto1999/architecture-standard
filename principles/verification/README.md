# verification

verification が守るのは、検証の合格が、確かめた性質を実装が満たすことの証拠になっていることである。これが壊れると、実装と同じ誤りを共有する期待値、違反で落ちない検査、判定まで至らなかった実行が合格として数えられ、欠陥が受け入れられたまま利用者へ届く。
最適化するのは、守るものへの影響と取り返しに見合う証拠を、最も小さい手間と待ち時間で得ることである。一つの検証の合格が排除できる誤りは、その検証が観測した入力と状態の範囲の中で、実装と独立に決めた期待値と比べ、違反があれば落ちる判定が当たった誤りに限られる。観測した範囲の外の誤り、期待値が実装と共有する誤り、判定が落ちない誤りは、合格の後も残る。検証の価値は通した数でなく、残せない誤りをどれだけ観測の範囲に入れて排除したかで決まり、手間と待ち時間は、排除する誤りが守るものに与える影響に見合う分だけ払う。

- 対象: 確かめる性質ごとの技法の選び方、期待値の出所、テストオラクルの宣言、既存の違反の追跡、検査が読む外部の入力の版、検査を頼る前の確かめ方、検証の重さ

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 性質を、どの検証の技法で確かめるか。 | [検証の技法は、確かめる性質と入力の領域から選ぶ](./choose-technique-by-property.md) | 既定 | 常に |
| カバレッジとミューテーションの分析の結果を、何に使い、未検出をどう分類するか。 | [カバレッジとミューテーションの結果はテストオラクルの弱さを探す手掛かりにし、ゲートや目標にしない](./coverage-and-mutation-as-leads.md) | 既定 | 常に |
| テストの置き場の外にあるテストオラクルを、変更の差分からどう見分けられるようにするか。 | [テストの置き場の外にあるテストオラクルは、比較元のバージョンからも読める宣言でバージョン管理の中に置く](./declared-test-oracles.md) | 既定 | 常に |
| 要件が存在を定める要素が揃っていることを、どう確かめるか。 | [要件が存在を定める要素は、正本から導いた一覧と実在を突き合わせ、一覧が空なら失敗させる](./enumerate-required-elements.md) | 既定 | 常に |
| 業務の受入条件を、どの形の例に書き、修正でどう保つか。 | [業務の受入条件は、拒否と境界値を含めた実行可能な例に書き、修正では同じ例を更新する](./executable-specification.md) | 既定 | `利用者: 特定の人 / 不特定多数` |
| 検査に使う入力を、どの領域からどう生成するか。 | [生成する入力は経路が運べる表現から領域を定め、有効な入力は制約を満たすように組み立て、拒否する入力は別の領域として生成する](./generate-input-domains.md) | 既定 | 常に |
| 検査の期待値を、何から求めるか。 | [期待値は、検証対象と別の方法で求める](./independent-oracle.md) | 既定 | 常に |
| 頼るテストオラクルは、何で落ち、何で落ちてはならないか。 | [頼るテストオラクルは、守る性質の違反で落ち、仕様が許す振る舞いでは落ちない](./judges-fail-on-violation.md) | 既定 | 常に |
| すぐには直さない既存の違反を、検査とどう並べて保つか。 | [すぐには直さない既存の違反は、項目ごとに書いたベースラインで追跡し、既定の更新は解消した項目を除くことだけにする](./known-violation-baseline.md) | 既定 | 常に |
| 制約をいつ機械の検査に固定し、どの手段とどの入口で強制するか。 | [繰り返し破られた制約と破れると守るものが壊れる制約は、判定できる最も内側の機械検査に固定し、迂回できない入口で強制する](./machine-enforced-constraints.md) | 既定 | 常に |
| 状態を持つ対象の振る舞いを、どう確かめるか。 | [状態を持つ対象は、実装と独立した参照モデルに対する操作列で、契約が保証する観測点ごとに比べて確かめる](./model-based-state-testing.md) | 既定 | 常に |
| 検証の技法、量、段階と、変更ごとに待つ検証を、何に合わせて決めるか。 | [検証の重さは、守る性質の影響、変更の取り返し、システムの利用者と寿命に合わせ、変更ごとに待つ検証はその変更が触れる性質に限る](./proportional-verification.md) | 既定 | 常に |
| 見つけた欠陥と反例を、どんな検査として固定するか。 | [欠陥と反例を固定する検査は、見つけた一件の入力でなく破られた性質を判定し、反例は前提を保って縮小して再生に要る情報を残す](./regression-examples.md) | 既定 | 常に |
| バージョンを固定しない外部の入力を読む検査で、一回の実行の判定を、どの版の入力に結び付けるか。 | [バージョンを固定しない外部の入力を読む検査は、実行の初めに一つのバージョンへ解決してそれだけを読み、解決したバージョンを結果とキャッシュキーに含める](./resolved-check-inputs.md) | 既定 | 常に |

### 手段

- [coverage-and-mutation-as-leads](./coverage-and-mutation-as-leads.md)
  - [未実行のリージョンを、検証を見直す手掛かりとして読み、`--fail-under` をゲートにしない](../../means/rust/inspection.md#未実行のリージョンを検証を見直す手掛かりとして読み--fail-under-をゲートにしない)（means/rust/inspection.md）
  - [レポートの結果の種類を分けて読み、未検出の件数をゲートにしない](../../means/rust/inspection.md#レポートの結果の種類を分けて読み未検出の件数をゲートにしない)（means/rust/inspection.md）
  - [カバレッジは分岐まで数え、未実行の箇所を探すために読む](../../means/typescript/inspection.md#カバレッジは分岐まで数え未実行の箇所を探すために読む)（means/typescript/inspection.md）
  - [生き残ったミュータントを品質ゲートにせず、`thresholds.break`、`--fail-on-survived`、クリティカルリージョンを設定しない](../../means/typescript/mutator.md#生き残ったミュータントを品質ゲートにせずthresholdsbreak--fail-on-survivedクリティカルリージョンを設定しない)（means/typescript/mutator.md）
- [declared-test-oracles](./declared-test-oracles.md)
  - [属性を付けたファイルの変更は、比較元の属性で差分から選び、属性の宣言自体の変更も挙げる](../../means/git.md#属性を付けたファイルの変更は比較元の属性で差分から選び属性の宣言自体の変更も挙げる)（means/git.md）
  - [テストの置き場の外にあるテストオラクルは、ルートの `.gitattributes` に `judge` 属性で宣言する](../../means/skeleton/tests/layout.md#テストの置き場の外にあるテストオラクルはルートの-gitattributes-に-judge-属性で宣言する)（means/skeleton/tests/layout.md）
- [enumerate-required-elements](./enumerate-required-elements.md)
  - [TypeScript が所有する公開 API の仕様は Cucumber.js で一度だけ実行し、ステップバインディングを突き合わせる](../../means/typescript/inspection.md#typescript-が所有する公開-api-の仕様は-cucumberjs-で一度だけ実行しステップバインディングを突き合わせる)（means/typescript/inspection.md）
- [executable-specification](./executable-specification.md)
  - [業務の受入の例は conformance に置き、公開エントリポイント越しに実行する](../../means/skeleton/tests/layout.md#業務の受入の例は-conformance-に置き公開エントリポイント越しに実行する)（means/skeleton/tests/layout.md）
  - [TypeScript が所有する公開 API の仕様は Cucumber.js で一度だけ実行し、ステップバインディングを突き合わせる](../../means/typescript/inspection.md#typescript-が所有する公開-api-の仕様は-cucumberjs-で一度だけ実行しステップバインディングを突き合わせる)（means/typescript/inspection.md）
- [known-violation-baseline](./known-violation-baseline.md)
  - [受入の設定は `updateSnapshots: 'none'` にし、ベースラインの作成を `--update-snapshots=missing` を明示した別の操作にする](../../means/typescript/playwright.md#受入の設定は-updatesnapshots-none-にしベースラインの作成を---update-snapshotsmissing-を明示した別の操作にする)（means/typescript/playwright.md）
- [machine-enforced-constraints](./machine-enforced-constraints.md)
  - [Nullable を有効にし、コンパイラとアナライザーの警告を検証のコマンドでエラーにする](../../means/csharp/inspection.md#nullable-を有効にしコンパイラとアナライザーの警告を検証のコマンドでエラーにする)（means/csharp/inspection.md）
  - [共有のアナライザーは Directory.Build.props から一度だけ取り込み、出荷する構成ごとにソリューションをビルドして確かめる](../../means/csharp/inspection.md#共有のアナライザーは-directorybuildprops-から一度だけ取り込み出荷する構成ごとにソリューションをビルドして確かめる)（means/csharp/inspection.md）
  - [自作のアナライザーとジェネレーターは netstandard2.0 の別プロジェクトにし、Analyzer として参照する](../../means/csharp/inspection.md#自作のアナライザーとジェネレーターは-netstandard20-の別プロジェクトにしanalyzer-として参照する)（means/csharp/inspection.md）
  - [依存の向きと境界は ArchUnitNET の規則として検証のコマンドで実行する](../../means/csharp/inspection.md#依存の向きと境界は-archunitnet-の規則として検証のコマンドで実行する)（means/csharp/inspection.md）
  - [C# で書いた形式モデルは spec/ の別プロジェクトに置き、製品の csproj から除いて、混入と参照を ArchUnitNET で落とす](../../means/csharp/inspection.md#c-で書いた形式モデルは-spec-の別プロジェクトに置き製品の-csproj-から除いて混入と参照を-archunitnet-で落とす)（means/csharp/inspection.md）
  - [クライアント側のフックは早く知らせる補助にとどめ、強制はサーバー側の検査かメインブランチへの統合の条件に置く](../../means/git.md#クライアント側のフックは早く知らせる補助にとどめ強制はサーバー側の検査かメインブランチへの統合の条件に置く)（means/git.md）
  - [メインブランチへの統合は、必須のステータスチェックを課すルールセットで強制し、迂回できる主体を置かない](../../means/github.md#メインブランチへの統合は必須のステータスチェックを課すルールセットで強制し迂回できる主体を置かない)（means/github.md）
  - [依存の向きはワークスペースのクレート依存で強制し、クレートに乗らない規則は syn で検査する](../../means/rust/inspection.md#依存の向きはワークスペースのクレート依存で強制しクレートに乗らない規則は-syn-で検査する)（means/rust/inspection.md）
  - [Rust で書いた形式モデルは spec/ の別クレートに置き、dev-dependencies からだけ参照する](../../means/rust/inspection.md#rust-で書いた形式モデルは-spec-の別クレートに置きdev-dependencies-からだけ参照する)（means/rust/inspection.md）
  - [ワークスペースの lint をすべてのメンバーに継承させ、警告が出たら検証のコマンドを失敗にする](../../means/rust/inspection.md#ワークスペースの-lint-をすべてのメンバーに継承させ警告が出たら検証のコマンドを失敗にする)（means/rust/inspection.md）
  - [DB のスキーマとのずれは `cargo sqlx prepare --check` で確かめ、`SQLX_OFFLINE` に `force` を付けない](../../means/rust/sqlx.md#db-のスキーマとのずれは-cargo-sqlx-prepare---check-で確かめsqlx_offline-に-force-を付けない)（means/rust/sqlx.md）
  - [検証とリリースのタスクはルートのタスク定義だけに置き、CI、フック、開発シェルから同じタスク名の一つのコマンドで呼ぶ](../../means/skeleton/README.md#検証とリリースのタスクはルートのタスク定義だけに置きciフック開発シェルから同じタスク名の一つのコマンドで呼ぶ)（means/skeleton/README.md）
  - [ルートの単位をまたぐ依存の表を、ルートの tests のアーキテクチャテストで検査する](../../means/skeleton/README.md#ルートの単位をまたぐ依存の表をルートの-tests-のアーキテクチャテストで検査する)（means/skeleton/README.md）
  - [機構は公開 domain と application だけを外へ見せ、業務と core を参照せず、機構のあいだを循環させない](../../means/skeleton/libs/layout.md#機構は公開-domain-と-application-だけを外へ見せ業務と-core-を参照せず機構のあいだを循環させない)（means/skeleton/libs/layout.md）
  - [コンパイル時の検査と生成のツールは libs の機構に置き、使う側のビルド設定の共通のエントリポイントで一度だけ取り込む](../../means/skeleton/libs/layout.md#コンパイル時の検査と生成のツールは-libs-の機構に置き使う側のビルド設定の共通のエントリポイントで一度だけ取り込む)（means/skeleton/libs/layout.md）
  - [性能の計測と構造の静的検査は、機能の合否を判定するテストと別の区分に置く](../../means/skeleton/tests/layout.md#性能の計測と構造の静的検査は機能の合否を判定するテストと別の区分に置く)（means/skeleton/tests/layout.md）
  - [型検査は TypeScript の `tsc` で行い、型検査と lint の警告を検証のコマンドでエラーにする](../../means/typescript/inspection.md#型検査は-typescript-の-tsc-で行い型検査と-lint-の警告を検証のコマンドでエラーにする)（means/typescript/inspection.md）
  - [シグナルへ書いた後の同期の読み取りを lint で止め、書いた値は引数か変数で渡す](../../means/typescript/viewer.md#シグナルへ書いた後の同期の読み取りを-lint-で止め書いた値は引数か変数で渡す)（means/typescript/viewer.md）
- [model-based-state-testing](./model-based-state-testing.md)
  - [証明したモデルは実行ファイルにし、実装へ流したのと同じ操作列の観測を比べるテストオラクルに使う](../../means/lean.md#証明したモデルは実行ファイルにし実装へ流したのと同じ操作列の観測を比べるテストオラクルに使う)（means/lean.md）
  - [実装のテストの操作列と期待する観測は、TLC が書き出した状態のグラフの遷移から作る](../../means/tla-plus.md#実装のテストの操作列と期待する観測はtlc-が書き出した状態のグラフの遷移から作る)（means/tla-plus.md）
- [proportional-verification](./proportional-verification.md)
  - [受入のコマンドは `nx affected` にし、タスクが読む入力を `inputs` に宣言して、選択とキャッシュキーの両方に使う](../../means/nx.md#受入のコマンドは-nx-affected-にしタスクが読む入力を-inputs-に宣言して選択とキャッシュキーの両方に使う)（means/nx.md）
  - [ビルドの単位ごとに Nx のプロジェクトを置き、テストの `inputs` に、そのテストに届かない単位のファイルを入れない](../../means/nx.md#ビルドの単位ごとに-nx-のプロジェクトを置きテストの-inputs-にそのテストに届かない単位のファイルを入れない)（means/nx.md）
  - [.NET の依存と入力は `@nx/dotnet` の評価から取り、選ばれたプロジェクトは一つのビルドにまとめて実行する](../../means/nx.md#net-の依存と入力は-nxdotnet-の評価から取り選ばれたプロジェクトは一つのビルドにまとめて実行する)（means/nx.md）
  - [検査は依存を変えたとき、リリースの前、定期の三つの時点で実行する](../../means/osv-scanner.md#検査は依存を変えたときリリースの前定期の三つの時点で実行する)（means/osv-scanner.md）
  - [製品が読むモデルを同じリポジトリで学習するなら、学習の工程をルートの training に置き、製品との境界をバージョンの付いたパッケージだけにする](../../means/skeleton/README.md#製品が読むモデルを同じリポジトリで学習するなら学習の工程をルートの-training-に置き製品との境界をバージョンの付いたパッケージだけにする)（means/skeleton/README.md）
- [resolved-check-inputs](./resolved-check-inputs.md)
  - [標準の本文は、解決したコミットから `git show` で読む](../../means/git.md#標準の本文は解決したコミットから-git-show-で読む)（means/git.md）

<!-- generated:end -->
