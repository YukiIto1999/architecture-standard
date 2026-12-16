# naming

naming が守るのは、名前から値と要素の意味と働きを取り違えずに読めることである。これが壊れると、読み手は状態を変える関数を問い合わせと読んで呼ぶ回数と順序を誤るか、同じ語で呼ばれた別の概念を一つに扱う。
最適化するのは、一つのコンテキストの中で同じ概念を同じ語で呼び、名前を探し当てて意味を読み取る手間を減らすことである。

- 対象: 識別子の名付け方（名前以外のコードの書き方と注釈は code）

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 識別子を、どの言語で書くか。 | [識別子は英語で書き、英訳の定まらない業務の固有名だけをローマ字の一つの表記で書く](./english-identifiers.md) | 既定 | 常に |
| 状態を変える関数と値を返す関数を、どう名付け分けるか。 | [値を返す問い合わせの名前の関数に状態を変えさせず、状態を変える関数は命令の名前にする](./names-reveal-effects.md) | 既定 | 常に |
| 名前を、いつ決め、いつ直すか。 | [外部の利用者に出る名前は出す前に決め、それ以外の名前は理解が深まるたびに直す](./rename-cost-by-scope.md) | 既定 | 常に |
| 同じ概念の別の表現の型を、どう名付け分けるか。 | [同じ概念の別の表現の型は、概念の名前に表現の役割の接尾辞を付けて区別する](./representation-suffixes.md) | 既定 | 常に |
| 値の名前に、何を表すか。 | [汎用語や番号で名付けず、値の意味と単位を表し、実体と違う型を示さない名前にする](./restrict-generic-names.md) | 既定 | 常に |
| 型と振る舞いを担う要素を、何で名付けるか。 | [型は業務の概念の名詞で、振る舞いを担う要素は果たす役割で名付ける](./role-and-concreteness.md) | 既定 | 常に |
| 一つのコンテキストの中で、概念と語をどう対応させるか。 | [一つのコンテキストでは一つの概念に一つの語を使い、別の意味に読める語には修飾を付ける](./unified-vocabulary.md) | 既定 | 常に |

### 手段

- [names-reveal-effects](./names-reveal-effects.md)
  - [操作はリソースのパスと標準のメソッドで表し、メソッドの安全と冪等の意味を副作用と一致させる](../../means/http.md#操作はリソースのパスと標準のメソッドで表しメソッドの安全と冪等の意味を副作用と一致させる)（means/http.md）
  - [操作、型、エラーの名前は、契約が表す意味の語彙で付ける](../../means/skeleton/contracts/canonical.md#操作型エラーの名前は契約が表す意味の語彙で付ける)（means/skeleton/contracts/canonical.md）
- [representation-suffixes](./representation-suffixes.md)
  - [表現の型の接尾辞を C# の綴りで付ける](../../means/csharp/conventions.md#表現の型の接尾辞を-c-の綴りで付ける)（means/csharp/conventions.md）
  - [表現の役割の接尾辞は、型名を UpperCamelCase で、変換の関数とモジュールを snake_case で綴る](../../means/rust/conventions.md#表現の役割の接尾辞は型名を-uppercamelcase-で変換の関数とモジュールを-snake_case-で綴る)（means/rust/conventions.md）
  - [保存と通信で使う表現の型名には、PascalCase の型名の末尾に役割の接尾辞を付ける](../../means/typescript/conventions.md#保存と通信で使う表現の型名にはpascalcase-の型名の末尾に役割の接尾辞を付ける)（means/typescript/conventions.md）
- [restrict-generic-names](./restrict-generic-names.md)
  - [汎用的な名前は拒否リストのアナライザーで止める](../../means/csharp/conventions.md#汎用的な名前は拒否リストのアナライザーで止める)（means/csharp/conventions.md）
  - [汎用的な名前を Clippy の `disallowed-names` で拒む](../../means/rust/inspection.md#汎用的な名前を-clippy-の-disallowed-names-で拒む)（means/rust/inspection.md）
  - [汎用的な名前を Oxlint の `id-denylist` で拒む](../../means/typescript/inspection.md#汎用的な名前を-oxlint-の-id-denylist-で拒む)（means/typescript/inspection.md）
- [unified-vocabulary](./unified-vocabulary.md)
  - [操作、型、エラーの名前は、契約が表す意味の語彙で付ける](../../means/skeleton/contracts/canonical.md#操作型エラーの名前は契約が表す意味の語彙で付ける)（means/skeleton/contracts/canonical.md）

<!-- generated:end -->
