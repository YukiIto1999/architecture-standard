# test-code

test-code は、自動テストのコードを、どの範囲と単位で、どの順に書き、実行の順序と環境からどう独立させるかを決める規範のグループである。
テストは公開のエントリポイントから外部で観測できる結果を単位にし、含む範囲は確かめる性質を壊しうる原因をすべて含む最も小さい範囲にする。テストダブルは自分の語彙で定義した外部の境界に限って置く。
振る舞いを足すか変えるときは落ちるテストを先に書き、セーフティネットの無い既存のコードは現行の振る舞いを観測して固定してから変える。
テストは結果を左右する入力を本文に明示し、実行の順序と環境から独立して同じ結果を返すようにし、実行環境で結果が変わるベースラインは作成した環境と組で比べる。

性質ごとにどの技法とどの期待値で確かめるか、何を受入の判定に使うかは [verification](../verification/README.md)、テストの置き場は [means/skeleton/tests](../../means/skeleton/tests/layout.md) が扱う。

- 対象: 自動テストのコードの範囲、単位、順序、実行の独立

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [セーフティネットの無い既存のコードは、変える場所の近くの継ぎ目でテストに入れ、現行の振る舞いを観測して固定してから変える](./characterize-before-change.md) | 既定 | 有効なセーフティネットの無い範囲を変える変更。 |
| [テストは実行の順序と環境から独立して同じ結果を返すようにし、フレーキーなテストは期限と担当者を付けて隔離し、原因を取り除いてから戻す](./deterministic-tests.md) | 既定 | 自動テスト。 |
| [実行環境で結果が変わるベースラインは作成した環境のフィンガープリントと組でバージョン管理し、フィンガープリントが一致する環境でだけ比べる](./environment-bound-baselines.md) | 既定 | 実行環境で結果が変わるベースラインと比べる検査（画面の画像の比較など）を継続して実行するシステム。 |
| [テストは公開のエントリポイントから外部で観測できる結果を単位にし、一つのテストで一つの結果を確かめる](./public-behavior-tests.md) | 既定 | 自動テストを置く場面。 |
| [テストは結果を左右する入力を本文に明示し、失敗したときに期待、実際、入力を出力する](./self-explaining-tests.md) | 既定 | 自動テストと、プロジェクトが自ら書く検査。 |
| [テストダブルは自分の語彙で定義した外部の境界に限って置き、振る舞いを持つ代替の上で得た結果は代替の忠実さに依存する主張として扱う](./test-doubles-at-external-edges.md) | 既定 | テストダブルか振る舞いを持つ代替を使うテスト。 |
| [テストが含む範囲は、確かめる性質を壊しうる原因をすべて含む最も小さい範囲にする](./test-scope-by-failure-causes.md) | 既定 | 自動テストを置く場面。 |
| [振る舞いを足すか変えるときは、確かめる場合の一覧を先に作り、一件ずつ使う側から落ちるテストを書いて通し、実装の判断は通った後の整理に分ける](./tests-before-implementation.md) | 既定 | 振る舞いを足すか変える変更。 |

### 手段

- [deterministic-tests](./deterministic-tests.md)
  - [サイズはテストが実際に使うリソースで決め、同じテストを複数のサイズに置かない](../../means/skeleton/tests/layout.md#サイズはテストが実際に使うリソースで決め同じテストを複数のサイズに置かない)（means/skeleton/tests/layout.md）
  - [継続して行うブラウザの検査は Playwright Test に直接書き、結果は web-first assertion で待つ](../../means/typescript/inspection.md#継続して行うブラウザの検査は-playwright-test-に直接書き結果は-web-first-assertion-で待つ)（means/typescript/inspection.md）
- [environment-bound-baselines](./environment-bound-baselines.md)
  - [ビジュアルテストのベースライン画像は実行環境のフィンガープリントと組でバージョン管理し、フィンガープリントが違えば比較しない](../../means/typescript/inspection.md#ビジュアルテストのベースライン画像は実行環境のフィンガープリントと組でバージョン管理しフィンガープリントが違えば比較しない)（means/typescript/inspection.md）
- [public-behavior-tests](./public-behavior-tests.md)
  - [CLI の振る舞いは、呼び出しごとに標準出力、標準エラー出力、終了ステータス、状態の変化を分けて確かめる](../../means/skeleton/surfaces/console/layout.md#cli-の振る舞いは呼び出しごとに標準出力標準エラー出力終了ステータス状態の変化を分けて確かめる)（means/skeleton/surfaces/console/layout.md）
  - [ルートの tests は検証する対象の公開 API だけを参照し、ルートの他の単位と製品のコードはテストを参照しない](../../means/skeleton/tests/layout.md#ルートの-tests-は検証する対象の公開-api-だけを参照しルートの他の単位と製品のコードはテストを参照しない)（means/skeleton/tests/layout.md）
- [self-explaining-tests](./self-explaining-tests.md)
  - [一つの対象に閉じるテストダブルとフィクスチャはそのテストの近くに置き、共有するものはルートの tests に置く](../../means/skeleton/tests/layout.md#一つの対象に閉じるテストダブルとフィクスチャはそのテストの近くに置き共有するものはルートの-tests-に置く)（means/skeleton/tests/layout.md）
- [test-doubles-at-external-edges](./test-doubles-at-external-edges.md)
  - [一つの対象に閉じるテストダブルとフィクスチャはそのテストの近くに置き、共有するものはルートの tests に置く](../../means/skeleton/tests/layout.md#一つの対象に閉じるテストダブルとフィクスチャはそのテストの近くに置き共有するものはルートの-tests-に置く)（means/skeleton/tests/layout.md）
- [test-scope-by-failure-causes](./test-scope-by-failure-causes.md)
  - [同梱した埋め込みの surface は composition が起動から終了後の後始末までを受け持ち、readiness が整う前と停止の後は要求を渡さない](../../means/skeleton/runtimes/README.md#同梱した埋め込みの-surface-は-composition-が起動から終了後の後始末までを受け持ちreadiness-が整う前と停止の後は要求を渡さない)（means/skeleton/runtimes/README.md）
  - [配布するなら、シェル、ネイティブライブラリ、その依存ライブラリを一つの成果物にし、開発環境の無い端末で確かめる](../../means/skeleton/runtimes/mobile/layout.md#配布するならシェルネイティブライブラリその依存ライブラリを一つの成果物にし開発環境の無い端末で確かめる)（means/skeleton/runtimes/mobile/layout.md）
  - [サイズはテストが実際に使うリソースで決め、同じテストを複数のサイズに置かない](../../means/skeleton/tests/layout.md#サイズはテストが実際に使うリソースで決め同じテストを複数のサイズに置かない)（means/skeleton/tests/layout.md）
  - [テストの置き場は、確かめる性質を壊しうる原因の範囲で選ぶ](../../means/skeleton/tests/layout.md#テストの置き場は確かめる性質を壊しうる原因の範囲で選ぶ)（means/skeleton/tests/layout.md）
  - [性能の計測と構造の静的検査は、機能の合否を判定するテストと別の区分に置く](../../means/skeleton/tests/layout.md#性能の計測と構造の静的検査は機能の合否を判定するテストと別の区分に置く)（means/skeleton/tests/layout.md）

<!-- generated:end -->
