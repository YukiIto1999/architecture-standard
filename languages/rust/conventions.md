# conventions

Rust の整形、命名、ドキュメントコメントの約束を置く。

## 整形は rustfmt の既定に、命名は rustc の命名規約に揃える

整形は [rustfmt](./rustfmt.md) の既定の設定で決め、手で揃えない。生成したコードは生成器の出力のまま置く。
命名は rustc の命名規約（型は UpperCamelCase、関数と変数とモジュールとファイルは snake_case）に従い、ファイルとモジュールの名前を一致させる。

- 実現する: [consistent-patterns](../../norms/code/consistent-patterns.md)
- 判定:
  - 検証入口の `cargo fmt --check` が失敗する。
  - rustc の `non_snake_case`・`non_camel_case_types` の警告が出る。

## /// の契約は rustdoc の節で書き、Panics と Safety の節の欠落だけを lint で止める

panic しうる公開の関数に `# Panics`、`unsafe fn` に `# Safety` を書き、clippy の `missing_panics_doc`・`missing_safety_doc` で欠落を止める。どちらの契約も型に現れない。
想定内の失敗は operation ごとのエラーの enum が型で表すので（[connection](./connection.md)）、`# Errors` は、variant がどの条件で返るかが variant の名前と doc から読めないときだけ書き、`missing_errors_doc` で全件に強制しない。強制すると variant の名前の言い換えが並ぶ。同じ理由で、`missing_docs` と `missing_docs_in_private_items` で、名前と型で契約が尽きる宣言にまで存在を強制しない。
rustdoc は引数と戻り値の記法を持たないので、型と名前が表さない前提がある引数と戻り値だけを、本文で名前を挙げて述べる。本文の markup は、節の見出し、コード、リンク、空行、列挙に限る。

- 実現する: [declaration-contracts](../../norms/code/declaration-contracts.md)
- 判定:
  - clippy の `missing_panics_doc`・`missing_safety_doc` の警告が出る。
  - variant の名前から返る条件が読めないエラーの enum を返す公開の関数に、`# Errors` も variant の doc も無い。
  - `missing_errors_doc`、`missing_docs`、`missing_docs_in_private_items` を deny にし、名前の言い換えだけのコメントが並んでいる。

### 例

```rust
/// 在庫引当を伴う注文の受付
///
/// # Errors
/// 引当の途中で他の注文が同じ在庫を取ったときも `OrderError::OutOfStock` を返し、引当は残さない。
pub fn place(cart: ValidCart) -> Result<Order, OrderError> { /* ... */ }
```

## 表現の役割の接尾辞は、型名を UpperCamelCase で、変換の関数とモジュールを snake_case で綴る

型名は `OrderRecord`、`PlacedPayload`、`CreateOrderRequest`、`InitializeParams`、`InitializeResult`、変換の関数とモジュールは `order_mapper` と綴る。`From`・`TryFrom` の実装で足りる変換には、mapper の関数を別に置かない。

- 実現する: [representation-suffixes](../../norms/naming/representation-suffixes.md)、[consistent-patterns](../../norms/code/consistent-patterns.md)
- 判定:
  - 専用の変換の関数かモジュールが、`<対象>_mapper` でない名前（`convert`、`OrderTransformer` など）を持つ。
  - 生成した DTO に、接尾辞を付け直した型か alias を足している。
