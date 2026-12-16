# IEEE 754

## 金額と比率は binary64 の数値型で持たず、十進の型か最小の単位の整数で計算する

金額、税率、按分の比率のように十進の桁で意味が決まる値は、binary64 の数値型（C# と Rust の `double` と `f64`、TypeScript の `number`）で保持も計算もしない。
言語の十進の型（C# の `decimal`、Rust と TypeScript では採用した十進のライブラリの型）か、通貨の最小の単位の整数（`i64`、`long`、TypeScript では `bigint`）で持ち、丸めはその型の操作として一度だけ行う。
binary64 で計算してから最後に丸めても、途中の和や積の誤差が丸めの境界を越えると、十進で計算した結果と一円ずれる。
画面の表示や外部の形式で数値として受け渡すときも、受け手が binary64 で読む形式なら、文字列か最小の単位の整数で渡す。

- 実現する: [unambiguous-values](../principles/types/unambiguous-values.md)、[rounding-points](../concerns/ledgers/rounding-points.md)
- 判定:
  - 金額か比率を、binary64 の数値型の変数、項目、列に持っている。
  - 金額の丸めを、binary64 で計算した値に対して行っている。
  - 金額を、受け手が binary64 で読む形式の数値として渡している。
