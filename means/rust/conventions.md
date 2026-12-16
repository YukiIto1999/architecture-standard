# conventions

Rust の整形、命名、ドキュメントコメントの規約を置く。

## 整形は rustfmt の既定に、命名は rustc の命名規約に揃える

整形は [rustfmt](./rustfmt.md) の既定の設定で決め、手で揃えない。生成したコードはジェネレーターの出力のまま置く。
命名は rustc の命名規約（型は UpperCamelCase、関数と変数とモジュールとファイルは snake_case）に従い、ファイルとモジュールの名前を一致させる。

- 実現する: [consistent-patterns](../../principles/code/consistent-patterns.md)
- 判定:
  - 検証のコマンドで実行する `cargo fmt --check` が失敗する。
  - rustc の `non_snake_case`・`non_camel_case_types` の警告が出る。

## /// の契約は rustdoc の節で書き、Panics と Safety の節の欠落だけを lint で止める

パニックしうる公開の関数に `# Panics`、`unsafe fn` に `# Safety` を書き、Clippy の `missing_panics_doc`・`missing_safety_doc` で欠落を止める。どちらの契約も型に現れない。
想定内の失敗は操作ごとのエラーの `enum` が型で表すので（[connection](./connection.md)）、`# Errors` は、バリアントがどの条件で返るかをバリアントの名前とドキュメントから読み取れないときだけ書き、`missing_errors_doc` で全件に強制しない。強制すると、バリアントの名前を言い換えただけのコメントが並ぶ。同じ理由で、名前と型だけで契約を表しきれる宣言にまで、`missing_docs` と `missing_docs_in_private_items` でコメントを強制しない。
rustdoc には引数と戻り値を書く記法が無いので、型と名前で表せない前提がある引数と戻り値だけを、本文で名前を挙げて説明する。本文で使うマークアップは、節の見出し、コード、リンク、空行、列挙に限る。

- 実現する: [declaration-contracts](../../principles/code/declaration-contracts.md)
- 判定:
  - Clippy の `missing_panics_doc`・`missing_safety_doc` の警告が出る。
  - バリアントの名前から返る条件が読めないエラーの `enum` を返す公開の関数に、`# Errors` もバリアントのドキュメントも無い。
  - `missing_errors_doc`、`missing_docs`、`missing_docs_in_private_items` を `deny` にし、名前の言い換えだけのコメントが並んでいる。

### 例

```rust
/// 在庫引当を伴う注文の受付
///
/// # Errors
/// 引当の途中で他の注文が同じ在庫を取ったときも `OrderError::OutOfStock` を返し、引当は残さない。
pub fn place(cart: ValidCart) -> Result<Order, OrderError> { /* ... */ }
```

## 表現の役割の接尾辞は、型名を UpperCamelCase で、変換の関数とモジュールを snake_case で綴る

型名は `OrderRecord`、`PlacedPayload`、`CreateOrderRequest`、`InitializeParams`、`InitializeResult`、変換の関数とモジュールは `order_mapper` と綴る。`From`・`TryFrom` の実装で足りる変換には、マッパーの関数を別に置かない。

- 実現する: [representation-suffixes](../../principles/naming/representation-suffixes.md)、[consistent-patterns](../../principles/code/consistent-patterns.md)
- 判定:
  - 専用の変換の関数かモジュールに、`<対象>_mapper` でない名前（`convert`、`OrderTransformer` など）が付いている。
  - 生成した DTO に、接尾辞を付け直した型かエイリアスを足している。
