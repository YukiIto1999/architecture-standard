# test-code

test-code が守るのは、自動テストが、振る舞いを保ったままの構造の変更では壊れず、振る舞いが壊れたときだけ、同じ結果を繰り返し返して原因の分かる形で落ちることである。これが壊れると、リファクタリングのたびにテストを直す手間が変更を止め、実行ごとに変わる結果が本物の失敗を隠し、落ちたテストから原因へ進めなくなる。
最適化するのは、テストを書いて保守し、失敗を読む手間の少なさである。テストの失敗が役に立つのは、落ちたことから、振る舞いのどの結果が壊れたかと、それを再現する入力と環境が分かるときである。テストが観測する結果が実装の内部の形に近いほど、振る舞いを保った構造の変更でも落ちる。テストの結果が本文に明示していない入力（時刻、順序、共有の状態、外部のサービス）に左右されるほど、同じ失敗を再現できない。含む範囲を広げるほど、性質を壊しうる原因を多く捉えるが、失敗から原因へ進む距離が延び、結果を左右する入力も増える。テストのコードの形は、観測する結果、捉える原因、再現の条件の三つの釣り合いで決まる。

- 対象: 自動テストのコードの単位、含む範囲、現行の振る舞いの固定、テストダブル、名前、失敗の出力、実行の順序と環境からの独立（性質ごとの技法と期待値の出所は verification）
- 前提: 常に

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 現行の振る舞いを固定するテストの期待値を何から書き、固定した振る舞いをどう区別するか。 | [現行の振る舞いを固定するテストは、観測した出力を期待値にし、確認済みの契約、既知の欠陥、疑わしい挙動を分けて置く](./characterization-tests.md) | 既定 | 常に |
| テストを実行の順序と環境から独立させ、結果の変わるテストをどう扱うか。 | [テストは実行の順序と環境から独立して同じ結果を返すようにし、フレーキーなテストは期限と担当者を付けて隔離し、原因を取り除いてから戻す](./deterministic-tests.md) | 既定 | 常に |
| 実行環境で結果が変わるベースラインを、どう保ち、いつ比べるか。 | [実行環境で結果が変わるベースラインは作成した環境のフィンガープリントと組でバージョン管理し、フィンガープリントが一致する環境でだけ比べる](./environment-bound-baselines.md) | 既定 | 常に |
| テストの単位を何にし、一つのテストで何を確かめるか。 | [テストは公開のエントリポイントから外部で観測できる結果を単位にし、一つのテストで一つの結果を確かめる](./public-behavior-tests.md) | 既定 | 常に |
| テストの入力をどう書き、失敗したときに何を出力するか。 | [テストは結果を左右する入力を本文に明示し、失敗したときに期待、実際、入力を出力する](./self-explaining-tests.md) | 既定 | 常に |
| テストダブルをどこに置き、振る舞いを持つ代替を何と組にするか。 | [テストダブルは自分の語彙で定義した外部の境界に限って置き、振る舞いを持つ代替は実物との差を確かめる検査と組にする](./test-doubles-at-external-edges.md) | 既定 | 常に |
| テストの名前に、何を書くか。 | [テスト名には、検証する対象、条件、期待する結果を書く](./test-names-as-specs.md) | 既定 | 常に |
| 一つのテストに、どこまでの範囲（本物の依存、構成）を含めるか。 | [テストが含む範囲は、確かめる性質を壊しうる原因をすべて含む最も小さい範囲にする](./test-scope-by-failure-causes.md) | 既定 | 常に |

### 手段

- [deterministic-tests](./deterministic-tests.md)
  - [サイズはテストが実際に使う実行環境の範囲で決め、同じテストを複数のサイズに置かない](../../means/skeleton/tests/layout.md#サイズはテストが実際に使う実行環境の範囲で決め同じテストを複数のサイズに置かない)（means/skeleton/tests/layout.md）
  - [結合テストのコンテナへは、起動時に割り当てられたホストとポートで接続し、コンテナをテストの終わりに破棄する](../../means/testcontainers.md#結合テストのコンテナへは起動時に割り当てられたホストとポートで接続しコンテナをテストの終わりに破棄する)（means/testcontainers.md）
  - [継続して行うブラウザの検査は Playwright Test に直接書き、結果は web-first assertion で待つ](../../means/typescript/inspection.md#継続して行うブラウザの検査は-playwright-test-に直接書き結果は-web-first-assertion-で待つ)（means/typescript/inspection.md）
- [environment-bound-baselines](./environment-bound-baselines.md)
  - [ビジュアルテストのベースライン画像は実行環境のフィンガープリントと組でバージョン管理し、フィンガープリントが違えば比較しない](../../means/typescript/inspection.md#ビジュアルテストのベースライン画像は実行環境のフィンガープリントと組でバージョン管理しフィンガープリントが違えば比較しない)（means/typescript/inspection.md）
- [public-behavior-tests](./public-behavior-tests.md)
  - [CLI の振る舞いは、呼び出しごとに標準出力、標準エラー出力、終了ステータス、状態の変化を分けて確かめる](../../means/cli.md#cli-の振る舞いは呼び出しごとに標準出力標準エラー出力終了ステータス状態の変化を分けて確かめる)（means/cli.md）
  - [ルートの tests は検証する対象の公開 API だけを参照し、ルートの他の単位と製品のコードはテストを参照しない](../../means/skeleton/tests/layout.md#ルートの-tests-は検証する対象の公開-api-だけを参照しルートの他の単位と製品のコードはテストを参照しない)（means/skeleton/tests/layout.md）
- [self-explaining-tests](./self-explaining-tests.md)
  - [一つの対象に閉じるテストダブルとフィクスチャはそのテストの近くに置き、共有するものはルートの tests に置く](../../means/skeleton/tests/layout.md#一つの対象に閉じるテストダブルとフィクスチャはそのテストの近くに置き共有するものはルートの-tests-に置く)（means/skeleton/tests/layout.md）
- [test-doubles-at-external-edges](./test-doubles-at-external-edges.md)
  - [一つの対象に閉じるテストダブルとフィクスチャはそのテストの近くに置き、共有するものはルートの tests に置く](../../means/skeleton/tests/layout.md#一つの対象に閉じるテストダブルとフィクスチャはそのテストの近くに置き共有するものはルートの-tests-に置く)（means/skeleton/tests/layout.md）
- [test-names-as-specs](./test-names-as-specs.md)
  - [テストメソッドだけを、検証する仕様を表す英語のスネークケースの文にする](../../means/csharp/conventions.md#テストメソッドだけを検証する仕様を表す英語のスネークケースの文にする)（means/csharp/conventions.md）
- [test-scope-by-failure-causes](./test-scope-by-failure-causes.md)
  - [同梱した埋め込みの surface は composition が起動から終了後の後始末までを受け持ち、readiness が整う前と停止の後は要求を渡さない](../../means/skeleton/runtimes/README.md#同梱した埋め込みの-surface-は-composition-が起動から終了後の後始末までを受け持ちreadiness-が整う前と停止の後は要求を渡さない)（means/skeleton/runtimes/README.md）
  - [配布するなら、シェル、ネイティブライブラリ、その依存ライブラリを一つの成果物にし、開発環境の無い端末での検査を持つ](../../means/skeleton/runtimes/mobile/layout.md#配布するならシェルネイティブライブラリその依存ライブラリを一つの成果物にし開発環境の無い端末での検査を持つ)（means/skeleton/runtimes/mobile/layout.md）
  - [サイズはテストが実際に使う実行環境の範囲で決め、同じテストを複数のサイズに置かない](../../means/skeleton/tests/layout.md#サイズはテストが実際に使う実行環境の範囲で決め同じテストを複数のサイズに置かない)（means/skeleton/tests/layout.md）
  - [テストの置き場は、確かめる性質を壊しうる原因の範囲で選ぶ](../../means/skeleton/tests/layout.md#テストの置き場は確かめる性質を壊しうる原因の範囲で選ぶ)（means/skeleton/tests/layout.md）
  - [性能の計測と構造の静的検査は、機能の合否を判定するテストと別の区分に置く](../../means/skeleton/tests/layout.md#性能の計測と構造の静的検査は機能の合否を判定するテストと別の区分に置く)（means/skeleton/tests/layout.md）

<!-- generated:end -->
