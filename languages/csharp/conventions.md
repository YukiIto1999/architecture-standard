# conventions

C# のコードに一様に適用する命名、ファイル、整形、ドキュメントコメントの約束を置く。命名とコメントの規範は [naming](../../principles/naming/README.md) と [comment](../../principles/comment/README.md) が持ち、ここには C# での綴りと検査だけを書く。

## 識別子は .NET の命名規約、ファイル名は主たる型の名前、整形は CSharpier の既定に揃える

型とメンバは PascalCase、引数と局所変数は camelCase にし、SonarAnalyzer.CSharp の命名規則をエラーにする。ファイル名は、そのファイルが変更単位とする型の名前にする。整形は [CSharpier](./csharpier.md) の既定に任せる。

- 実現する: [consistent-patterns](../../principles/construction/consistent-patterns.md)
- 前提: 手で書く C# のコード。生成したコードには効かない。
- 判定:
  - production で SonarAnalyzer.CSharp の命名規則がエラーになっていない。
  - ファイル名が主たる型の名前と違う、または kebab-case などの別の表記である。
  - CSharpier の check が検証の入口で失敗する、または設定で既定を変えている。

## テストの entry method だけを、検証する仕様を表す英語の snake_case の文にする

テストの helper は production と同じ .NET の命名規約にする。

- 実現する: [test-names-as-specs](../../principles/naming/test-names-as-specs.md)
- 判定:
  - テスト attribute を付けた entry method の名前が、仕様の文でなく対象の method 名だけになっている。
  - テストのプロジェクトで Sonar の method 命名規則を entry 以外にも抑止している、または entry 以外の method が snake_case になっている。

## 汎用名は denylist の analyzer かレビューで止める

analyzer を持たないプロジェクトは、レビューで見る。

- 実現する: [restrict-generic-names](../../principles/naming/restrict-generic-names.md)
- 判定: restrict-generic-names が挙げる汎用名が、型、メンバ、局所変数の名前に残っている。

## 表現の型の接尾辞を C# の綴りで付ける

永続化の行は `OrderRecord`、列に保存する構造は `PlacedPayload`、binding 固有の封筒は `CreateOrderRequest` と `OrderResponse`、メッセージの部分は `InitializeParams` と `InitializeResult`、変換は static class の `OrderMapper` にする。

- 実現する: [representation-suffixes](../../principles/naming/representation-suffixes.md)
- 判定:
  - 接尾辞が役割と合わない、または接尾辞だけを変えた同義の型や alias がある。
  - 生成した DTO に、接尾辞を付けた型を重ねて定義している。

## ドキュメントコメントの要否はレビューで決め、存在を一律に強制せず、書いたコメントの形を analyzer で検査する

CS1591 は `public` のすべての型とメンバにコメントを求め、名前と型で契約が尽きる宣言にも定型文を書かせるので、エラーにしない。書いたコメントの構文、tag と宣言の対応、最初の一行の形は [roslyn-documentation-comment-analyzer](./roslyn-documentation-comment-analyzer.md) で検査する。`<param>`、`<typeparam>`、`<returns>`、`<value>` は型と名前が表さない前提か役割がある場合に書き、想定内の失敗は戻り値の `Result` の型に現し、`<exception>` は宣言の契約になる欠陥だけに書く。markup は節の tag、`<c>` と `<code>`、`<see>`、`<list>` に限る。

- 実現する: [declaration-contracts](../../principles/comment/declaration-contracts.md)、[sentence-endings](../../principles/documentation/sentence-endings.md)
- 判定:
  - CS1591 をエラーにするか、すべての宣言にコメントの存在を analyzer で強制している。
  - 公開面の宣言に、名前と型から読めない事前条件、副作用、失敗があるのに、コメントが無い。
  - 書いたコメントが、roslyn-documentation-comment-analyzer の検査に違反している。
  - 想定内の失敗を `<exception>` に書いている。

### 例

```csharp
/// <summary>在庫引当を伴う検証済みカートの注文確定</summary>
/// <returns>在庫不足を失敗とする確定済みの注文</returns>
/// <exception cref="InvalidOperationException">保存済みの注文の不変条件違反</exception>
public Result<Order, OrderError> Place(ValidCart cart) { /* ... */ }
```

`cart` は型が役割を表すので `<param>` を書かない。
