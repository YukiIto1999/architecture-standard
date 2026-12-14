# naming

naming は、識別子をどう名付けるかを決める規範の群である。
名前は業務の概念か要素が果たす役割を表し、一つのコンテキストの中で同じ語で揃える。

casing と綴りは各言語の conventions が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [識別子は英語で書き、英訳の定まらない業務の固有名だけをローマ字の一つの表記で書く](./english-identifiers.md) | 既定 | プロジェクトが名付ける識別子に効く。 |
| [値を返す問い合わせの名前の関数に状態を変えさせず、状態を変える関数は命令の名前にする](./names-reveal-effects.md) | 既定 | 業務の状態か外界を変える関数と、値を返す関数が同じ系にある。 |
| [外の利用側に出る名前は出す前に決め、それ以外の名前は理解が深まるたびに直す](./rename-cost-by-scope.md) | 既定 | 前段は `外の利用側: いる` の名前に、後段はそれ以外の名前に効く。 |
| [同じ概念の別の表現の型は、概念の名前に表現の役割の接尾辞を付けて区別する](./representation-suffixes.md) | 既定 | プロジェクトが定義する表現の型に効く。 |
| [汎用語や番号で名付けず、値の意味と単位を表し、実体と違う型を示さない名前にする](./restrict-generic-names.md) | 既定 | 宣言と使用が数行に収まる名前（ループの添字、ラムダの引数）と、分野で定着した略語（`id`、`url`、`http`）には効かない。 |
| [型は業務の概念の名詞で、振る舞いを担う要素は果たす役割で名付ける](./role-and-concreteness.md) | 既定 | 業務の概念を持つ型と、振る舞いを担う要素に効く。 |
| [テスト名には、検証する対象、条件、期待する結果を書く](./test-names-as-specs.md) | 既定 | 対象がテストのまとまり（describe やモジュール）の名前から読めるなら、個々の名前では対象を省いてよい。 |
| [一つのコンテキストでは一つの概念に一つの語を使い、別の意味に読める語には修飾を付ける](./unified-vocabulary.md) | 既定 | 一つのコンテキストの中に効く。 |

### 手段

- [names-reveal-effects](./names-reveal-effects.md)
  - [操作、型、エラーの名前は、契約が表す意味の語彙で付ける](../../structure/contracts/canonical.md#操作型エラーの名前は契約が表す意味の語彙で付ける)（structure/contracts/canonical.md）
  - [操作は資源のパスと標準の method で表し、method の安全と冪等の意味を効果と一致させる](../../structure/contracts/http.md#操作は資源のパスと標準の-method-で表しmethod-の安全と冪等の意味を効果と一致させる)（structure/contracts/http.md）
- [representation-suffixes](./representation-suffixes.md)
  - [表現の型の接尾辞を C# の綴りで付ける](../../languages/csharp/conventions.md#表現の型の接尾辞を-c-の綴りで付ける)（languages/csharp/conventions.md）
  - [表現の役割の接尾辞は、型名を UpperCamelCase で、変換の関数とモジュールを snake_case で綴る](../../languages/rust/conventions.md#表現の役割の接尾辞は型名を-uppercamelcase-で変換の関数とモジュールを-snake_case-で綴る)（languages/rust/conventions.md）
  - [保存と通信の表現の型名には、PascalCase の型名の末尾に役割の接尾辞を付ける](../../languages/typescript/conventions.md#保存と通信の表現の型名にはpascalcase-の型名の末尾に役割の接尾辞を付ける)（languages/typescript/conventions.md）
- [restrict-generic-names](./restrict-generic-names.md)
  - [汎用名は denylist の analyzer かレビューで止める](../../languages/csharp/conventions.md#汎用名は-denylist-の-analyzer-かレビューで止める)（languages/csharp/conventions.md）
  - [汎用名を clippy の disallowed-names で拒む](../../languages/rust/inspection.md#汎用名を-clippy-の-disallowed-names-で拒む)（languages/rust/inspection.md）
  - [汎用名を oxlint の id-denylist で拒む](../../languages/typescript/inspection.md#汎用名を-oxlint-の-id-denylist-で拒む)（languages/typescript/inspection.md）
- [test-names-as-specs](./test-names-as-specs.md)
  - [テストの entry method だけを、検証する仕様を表す英語の snake_case の文にする](../../languages/csharp/conventions.md#テストの-entry-method-だけを検証する仕様を表す英語の-snake_case-の文にする)（languages/csharp/conventions.md）
- [unified-vocabulary](./unified-vocabulary.md)
  - [操作、型、エラーの名前は、契約が表す意味の語彙で付ける](../../structure/contracts/canonical.md#操作型エラーの名前は契約が表す意味の語彙で付ける)（structure/contracts/canonical.md）

<!-- generated:end -->
