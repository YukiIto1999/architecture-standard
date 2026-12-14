# naming

naming は、識別子をどう名付けるかを決める規範の群である。
名前は業務の概念か要素が果たす役割を表し、一つのコンテキストの中で同じ語で揃える。

名前が副作用を偽らないことは [code-as-documentation](../code/code-as-documentation.md) が、casing と綴りは各言語の conventions が持つ。

## 規範

- [識別子は英語で書き、英訳の定まらない業務の固有名だけをローマ字の一つの表記で書く](./english-identifiers.md) — 既定
- [外の利用側に出る名前は出す前に決め、それ以外の名前は理解が深まるたびに直す](./rename-cost-by-scope.md) — 既定
- [同じ概念の別の表現の型は、概念の名前に表現の役割の接尾辞を付けて区別する](./representation-suffixes.md) — 既定
- [汎用語や番号で名付けず、値の意味と単位を表し、実体と違う型を示さない名前にする](./restrict-generic-names.md) — 既定
- [型は業務の概念の名詞で、振る舞いを担う要素は果たす役割で名付ける](./role-and-concreteness.md) — 既定
- [テスト名には、検証する対象、条件、期待する結果を書く](./test-names-as-specs.md) — 既定
- [一つのコンテキストでは一つの概念に一つの語を使い、別の意味に読める語には修飾を付ける](./unified-vocabulary.md) — 既定
