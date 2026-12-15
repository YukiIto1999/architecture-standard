# verification

verification は、何をどの技法とどの期待値で確かめ、何を受入の判定に使うかを決める規範のグループである。

検証は次の四つの問いに答える。
最初の問いは [requirements](../requirements/README.md) が扱い、このグループは残りの三つと、重さと待ち時間の規律を定める。
判定を得る時点と受入の回数は process の契約の [作業中は触れた性質の速い検査だけを実行し、受入は送る候補に一回だけ行う](../../process/README.md#作業中は触れた性質の速い検査だけを実行し受入は送る候補に一回だけ行う) が、受入と分析の仕組みは [process/checks](../../process/checks.md) が定める。
作業者がテストオラクルを判定される変更の中でどう扱うかは契約の [テストオラクルは実装と別の出所から作り、判定される変更の中で黙って変えない](../../process/README.md#テストオラクルは実装と別の出所から作り判定される変更の中で黙って変えない) が、UI の受入の観測は [process/ui](../../process/ui.md) が定める。

| 問い | 何で答えるか |
|---|---|
| 仕様は目的を表しているか | 目的から挙げた成功と拒否の例で、不足と過剰を探す（[specification-quality](../requirements/specification-quality.md)） |
| 実装は仕様に適合するか | 性質ごとに判定できる最も内側の手段（型、静的検査、実行テスト、計測）と、公開の振る舞いを単位にしたテスト |
| 検査は意味のある誤りを見分けるか | 実装と別の出所から実装の前に決めた期待値と、テストオラクルが小さな誤実装で落ち、仕様が許す振る舞いでは落ちないことの確認 |
| 実行は成立したか | 受け入れる内容に対して、出所を示さずに変更で書き換えられていないテストオラクルを使い、選んだ検査が判定まで至ったことと、結果が不安定でないことの確認 |

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [セーフティネットの無い既存のコードは、変える場所の近くの継ぎ目でテストに入れ、現行の振る舞いを観測して固定してから変える](./characterize-before-change.md) | 既定 | 有効なセーフティネットの無い範囲を変える変更。 |
| [検証の技法は、確かめる性質と入力の領域から選ぶ](./choose-technique-by-property.md) | 既定 | 型か実行テストで確かめる性質の技法を選ぶときに適用される。 |
| [カバレッジとミューテーションの結果はテストオラクルの弱さを探す手掛かりにし、ゲートや目標にせず、未検出は原因を確かめてから閉じる](./coverage-and-mutation-as-leads.md) | 既定 | カバレッジの計測かミューテーションの分析を使うシステム。 |
| [テストは実行の順序と環境から独立して同じ結果を返すようにし、フレーキーなテストは期限と担当者を付けて隔離し、原因を取り除いてから戻す](./deterministic-tests.md) | 既定 | 自動テスト。 |
| [要件が存在を定める要素は、正本から導いた一覧と実在を突き合わせ、一覧が空なら失敗させる](./enumerate-required-elements.md) | 既定 | 要件が要素の存在を定め、その一覧の正本（契約、画面の定義、承認した見本、実行可能な仕様、要件の一覧）がある場合。 |
| [実行環境で結果が変わるベースラインは作成した環境のフィンガープリントと組でバージョン管理し、フィンガープリントが一致する環境でだけ比べる](./environment-bound-baselines.md) | 既定 | 実行環境で結果が変わるベースラインと比べる検査（画面の画像の比較など）を継続して実行するシステム。 |
| [業務の受入条件は、拒否と境界値を含めて、テストの前に期待結果を決めた実行可能な例に書き、修正では同じ例を更新する](./executable-specification.md) | 既定 | `利用者: 特定の人 / 不特定多数` で、業務の利害関係者と受入条件を合意するシステム。 |
| [自動の検証で見つけられない欠陥は目的を定めた探索で探し、見つけた欠陥と反例は、破られた性質を判定し、直していないバージョンで失敗する検査として固定する](./exploratory-testing.md) | 既定 | 探索は、利用者が操作する UI を追加または変更する変更と、自動の検証で確かめていない組み合わせが多い変更に適用される。 |
| [形式手法のモデルは、破れる条件を言える要求から、有限で環境を閉じた最小の抽象で書き、安全性と活性を分け、置いた仮定とモデルと実装の対応を別に示す](./formal-model-scope.md) | 既定 | 形式手法、記号実行、決定的シミュレーションを選んだ検証。 |
| [生成する入力は経路が運べる表現から領域を定め、有効な入力は制約を満たすように組み立て、拒否する入力は別の領域として生成する](./generate-input-domains.md) | 既定 | 外部入力を受けるエントリポイントの検査と、プロパティベーステスト。 |
| [期待値は、検証対象と別の方法で求める](./independent-oracle.md) | 既定 | すべての期待値に適用される。 |
| [頼るテストオラクルは、守る性質の違反で落ち、仕様が許す振る舞いでは落ちないことを確かめてから頼る](./judges-fail-on-violation.md) | 既定 | セーフティネットとして頼るテストオラクル（リファクタリング、テストを減らす判断、移行の前）と、新しく足すか大きく変えたテストオラクル。 |
| [繰り返し破られた制約と破れると守るものが壊れる制約は、判定できる最も内側の機械検査に固定し、迂回できない入口で強制する](./machine-enforced-constraints.md) | 既定 | 検査を足すか外すかを決める場面。 |
| [状態を持つ対象は、実装と独立した参照モデルに対する操作列で、契約が保証する観測点ごとに比べて確かめる](./model-based-state-testing.md) | 既定 | 状態遷移、非同期の処理、ワークフローの検証。 |
| [検証の重さは、守る性質の影響、変更の取り返し、システムの利用者と寿命に合わせ、変更ごとに待つ検証はその変更が触れる性質に限る](./proportional-verification.md) | 既定 | 検証の技法と段階を選び、変更ごとの受入の深さを決める場面。 |
| [テストは公開のエントリポイントから外部で観測できる結果を単位にし、一つのテストで一つの結果を確かめる](./public-behavior-tests.md) | 既定 | 自動テストを置く場面。 |
| [テストは結果を左右する入力を本文に明示し、失敗したときに期待、実際、入力を出力する](./self-explaining-tests.md) | 既定 | 自動テストと、プロジェクトが自ら書く検査。 |
| [テストダブルは自分の語彙で定義した外部の境界に限って置き、振る舞いを持つ代替の上で得た結果は代替の忠実さに依存する主張として扱う](./test-doubles-at-external-edges.md) | 既定 | テストダブルか振る舞いを持つ代替を使うテスト。 |
| [テストが含む範囲は、確かめる性質を壊しうる原因をすべて含む最も小さい範囲にする](./test-scope-by-failure-causes.md) | 既定 | 自動テストを置く場面。 |
| [振る舞いを足すか変えるときは、確かめる場合の一覧を先に作り、一件ずつ使う側から落ちるテストを書いて通し、実装の判断は通った後の整理に分ける](./tests-before-implementation.md) | 既定 | 振る舞いを足すか変える変更。 |

### 手段

- [coverage-and-mutation-as-leads](./coverage-and-mutation-as-leads.md)
  - [未実行のリージョンを、検証を見直す手掛かりとして読み、`--fail-under` をゲートにしない](../../languages/rust/inspection.md#未実行のリージョンを検証を見直す手掛かりとして読み--fail-under-をゲートにしない)（languages/rust/inspection.md）
  - [レポートの結果の種類を分けて読み、未検出の件数をゲートにしない](../../languages/rust/inspection.md#レポートの結果の種類を分けて読み未検出の件数をゲートにしない)（languages/rust/inspection.md）
  - [カバレッジは分岐まで数え、未実行の箇所を探すために読む](../../languages/typescript/inspection.md#カバレッジは分岐まで数え未実行の箇所を探すために読む)（languages/typescript/inspection.md）
  - [ミューテーションテストのレポートは、原因を確かめてから未検出として扱う](../../languages/typescript/inspection.md#ミューテーションテストのレポートは原因を確かめてから未検出として扱う)（languages/typescript/inspection.md）
- [deterministic-tests](./deterministic-tests.md)
  - [継続して行うブラウザの検査は Playwright Test に直接書き、結果は web-first assertion で待つ](../../languages/typescript/inspection.md#継続して行うブラウザの検査は-playwright-test-に直接書き結果は-web-first-assertion-で待つ)（languages/typescript/inspection.md）
  - [サイズはテストが実際に使うリソースで決め、同じテストを複数のサイズに置かない](../../structure/tests/layout.md#サイズはテストが実際に使うリソースで決め同じテストを複数のサイズに置かない)（structure/tests/layout.md）
- [enumerate-required-elements](./enumerate-required-elements.md)
  - [TypeScript が所有する公開 API の仕様は Cucumber.js で一度だけ実行し、ステップバインディングを突き合わせる](../../languages/typescript/inspection.md#typescript-が所有する公開-api-の仕様は-cucumberjs-で一度だけ実行しステップバインディングを突き合わせる)（languages/typescript/inspection.md）
- [environment-bound-baselines](./environment-bound-baselines.md)
  - [ビジュアルテストのベースライン画像は実行環境のフィンガープリントと組でバージョン管理し、フィンガープリントが違えば比較しない](../../languages/typescript/inspection.md#ビジュアルテストのベースライン画像は実行環境のフィンガープリントと組でバージョン管理しフィンガープリントが違えば比較しない)（languages/typescript/inspection.md）
- [executable-specification](./executable-specification.md)
  - [TypeScript が所有する公開 API の仕様は Cucumber.js で一度だけ実行し、ステップバインディングを突き合わせる](../../languages/typescript/inspection.md#typescript-が所有する公開-api-の仕様は-cucumberjs-で一度だけ実行しステップバインディングを突き合わせる)（languages/typescript/inspection.md）
  - [業務の受入の例は conformance に置き、公開エントリポイント越しに実行する](../../structure/tests/layout.md#業務の受入の例は-conformance-に置き公開エントリポイント越しに実行する)（structure/tests/layout.md）
- [independent-oracle](./independent-oracle.md)
  - [テストの置き場の外にあるテストオラクルは、ルートの `.gitattributes` に `judge` 属性で宣言する](../../structure/tests/layout.md#テストの置き場の外にあるテストオラクルはルートの-gitattributes-に-judge-属性で宣言する)（structure/tests/layout.md）
- [machine-enforced-constraints](./machine-enforced-constraints.md)
  - [Nullable を有効にし、コンパイラとアナライザーの警告を検証のコマンドでエラーにする](../../languages/csharp/inspection.md#nullable-を有効にしコンパイラとアナライザーの警告を検証のコマンドでエラーにする)（languages/csharp/inspection.md）
  - [共有のアナライザーは Directory.Build.props から一度だけ取り込み、出荷する構成ごとにソリューションをビルドして確かめる](../../languages/csharp/inspection.md#共有のアナライザーは-directorybuildprops-から一度だけ取り込み出荷する構成ごとにソリューションをビルドして確かめる)（languages/csharp/inspection.md）
  - [自作のアナライザーとジェネレーターは netstandard2.0 の別プロジェクトにし、Analyzer として参照する](../../languages/csharp/inspection.md#自作のアナライザーとジェネレーターは-netstandard20-の別プロジェクトにしanalyzer-として参照する)（languages/csharp/inspection.md）
  - [依存の向きと境界は ArchUnitNET の規則として検証のコマンドで実行する](../../languages/csharp/inspection.md#依存の向きと境界は-archunitnet-の規則として検証のコマンドで実行する)（languages/csharp/inspection.md）
  - [依存の向きはワークスペースのクレート依存で強制し、クレートに乗らない規則は syn で検査する](../../languages/rust/inspection.md#依存の向きはワークスペースのクレート依存で強制しクレートに乗らない規則は-syn-で検査する)（languages/rust/inspection.md）
  - [ワークスペースの lint をすべてのメンバーに継承させ、警告が出たら検証のコマンドを失敗にする](../../languages/rust/inspection.md#ワークスペースの-lint-をすべてのメンバーに継承させ警告が出たら検証のコマンドを失敗にする)（languages/rust/inspection.md）
  - [型検査は TypeScript の `tsc` で行い、型検査と lint の警告を検証のコマンドでエラーにする](../../languages/typescript/inspection.md#型検査は-typescript-の-tsc-で行い型検査と-lint-の警告を検証のコマンドでエラーにする)（languages/typescript/inspection.md）
  - [機構は公開 domain と application だけを外へ見せ、業務と core を参照せず、機構のあいだを循環させない](../../structure/libs/layout.md#機構は公開-domain-と-application-だけを外へ見せ業務と-core-を参照せず機構のあいだを循環させない)（structure/libs/layout.md）
  - [コンパイル時の検査と生成のツールは libs の機構に置き、使う側のビルド設定の共通のエントリポイントで一度だけ取り込む](../../structure/libs/layout.md#コンパイル時の検査と生成のツールは-libs-の機構に置き使う側のビルド設定の共通のエントリポイントで一度だけ取り込む)（structure/libs/layout.md）
  - [検証は同じタスク名で、リポジトリの一つのコマンドから実行する](../../structure/skeleton.md#検証は同じタスク名でリポジトリの一つのコマンドから実行する)（structure/skeleton.md）
  - [ルートの単位をまたぐ依存の表を、ルートの tests のアーキテクチャテストで検査する](../../structure/skeleton.md#ルートの単位をまたぐ依存の表をルートの-tests-のアーキテクチャテストで検査する)（structure/skeleton.md）
  - [性能の計測と構造の静的検査は、機能の合否を判定するテストと別の区分に置く](../../structure/tests/layout.md#性能の計測と構造の静的検査は機能の合否を判定するテストと別の区分に置く)（structure/tests/layout.md）
- [proportional-verification](./proportional-verification.md)
  - [製品が読むモデルを同じリポジトリで学習するなら、学習の工程をルートの training に置き、製品との境界をバージョンの付いたパッケージだけにする](../../structure/skeleton.md#製品が読むモデルを同じリポジトリで学習するなら学習の工程をルートの-training-に置き製品との境界をバージョンの付いたパッケージだけにする)（structure/skeleton.md）
  - [受入のコマンドは `nx affected` にし、タスクが読む入力を `inputs` に宣言して、選択とキャッシュキーの両方に使う](../../tools/build/nx.md#受入のコマンドは-nx-affected-にしタスクが読む入力を-inputs-に宣言して選択とキャッシュキーの両方に使う)（tools/build/nx.md）
  - [検査は依存を変えたとき、リリースの前、定期の三つの時点で実行する](../../tools/build/osv-scanner.md#検査は依存を変えたときリリースの前定期の三つの時点で実行する)（tools/build/osv-scanner.md）
- [public-behavior-tests](./public-behavior-tests.md)
  - [CLI の振る舞いは、呼び出しごとに標準出力、標準エラー出力、終了ステータス、状態の変化を分けて確かめる](../../structure/surfaces/console/layout.md#cli-の振る舞いは呼び出しごとに標準出力標準エラー出力終了ステータス状態の変化を分けて確かめる)（structure/surfaces/console/layout.md）
  - [ルートの tests は検証する対象の公開 API だけを参照し、ルートの他の単位と製品のコードはテストを参照しない](../../structure/tests/layout.md#ルートの-tests-は検証する対象の公開-api-だけを参照しルートの他の単位と製品のコードはテストを参照しない)（structure/tests/layout.md）
- [self-explaining-tests](./self-explaining-tests.md)
  - [一つの対象に閉じるテストダブルとフィクスチャはそのテストの近くに置き、共有するものはルートの tests に置く](../../structure/tests/layout.md#一つの対象に閉じるテストダブルとフィクスチャはそのテストの近くに置き共有するものはルートの-tests-に置く)（structure/tests/layout.md）
- [test-doubles-at-external-edges](./test-doubles-at-external-edges.md)
  - [一つの対象に閉じるテストダブルとフィクスチャはそのテストの近くに置き、共有するものはルートの tests に置く](../../structure/tests/layout.md#一つの対象に閉じるテストダブルとフィクスチャはそのテストの近くに置き共有するものはルートの-tests-に置く)（structure/tests/layout.md）
- [test-scope-by-failure-causes](./test-scope-by-failure-causes.md)
  - [配布するなら、シェル、ネイティブライブラリ、その依存ライブラリを一つの成果物にし、開発環境の無い端末で確かめる](../../structure/runtimes/mobile/layout.md#配布するならシェルネイティブライブラリその依存ライブラリを一つの成果物にし開発環境の無い端末で確かめる)（structure/runtimes/mobile/layout.md）
  - [サイズはテストが実際に使うリソースで決め、同じテストを複数のサイズに置かない](../../structure/tests/layout.md#サイズはテストが実際に使うリソースで決め同じテストを複数のサイズに置かない)（structure/tests/layout.md）
  - [テストの置き場は、確かめる性質を壊しうる原因の範囲で選ぶ](../../structure/tests/layout.md#テストの置き場は確かめる性質を壊しうる原因の範囲で選ぶ)（structure/tests/layout.md）
  - [性能の計測と構造の静的検査は、機能の合否を判定するテストと別の区分に置く](../../structure/tests/layout.md#性能の計測と構造の静的検査は機能の合否を判定するテストと別の区分に置く)（structure/tests/layout.md）

<!-- generated:end -->
