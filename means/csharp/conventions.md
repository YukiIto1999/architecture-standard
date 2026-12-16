# conventions

C# のコードに一様に適用する命名、ファイル、整形、ドキュメントコメントの規約を置く。命名とコメントの規範は [naming](../../principles/naming/README.md) と [code](../../principles/code/README.md) が持ち、ここには C# での綴りと検査だけを書く。

## 識別子は .NET の命名規約、ファイル名は主たる型の名前、整形は CSharpier の既定に揃える

型とメンバーは PascalCase、引数と局所変数は camelCase にし、SonarAnalyzer.CSharp の命名規則をエラーにする。ファイル名は、そのファイルの主たる型の名前にする。整形は [CSharpier](./csharpier.md) の既定に任せる。

- 実現する: [consistent-patterns](../../principles/code/consistent-patterns.md)
- 前提: 手で書く C# のコード。生成したコードには適用しない。
- 判定:
  - 本番のコードで SonarAnalyzer.CSharp の命名規則がエラーになっていない。
  - ファイル名が主たる型の名前と違う、またはケバブケースなどの別の表記である。
  - CSharpier の `check` が検証のコマンドで失敗する、または設定で既定を変えている。

## テストメソッドだけを、検証する仕様を表す英語のスネークケースの文にする

テストのヘルパーは本番のコードと同じ .NET の命名規約にする。

- 実現する: [test-names-as-specs](../../principles/naming/test-names-as-specs.md)
- 判定:
  - テスト属性を付けたテストメソッドの名前が、仕様の文でなく対象のメソッド名だけになっている。
  - テストのプロジェクトで Sonar のメソッド命名規則をテストメソッド以外にも抑制している、またはテストメソッド以外のメソッドがスネークケースになっている。

## 汎用的な名前は拒否リストのアナライザーかレビューで止める

アナライザーを持たないプロジェクトは、レビューで見る。

- 実現する: [restrict-generic-names](../../principles/naming/restrict-generic-names.md)
- 判定: restrict-generic-names が挙げる汎用的な名前が、型、メンバー、局所変数の名前に残っている。

## 表現の型の接尾辞を C# の綴りで付ける

永続化の行は `OrderRecord`、列に保存する構造は `PlacedPayload`、binding 固有のエンベロープは `CreateOrderRequest` と `OrderResponse`、メッセージの部分は `InitializeParams` と `InitializeResult`、変換は静的クラスの `OrderMapper` にする。

- 実現する: [representation-suffixes](../../principles/naming/representation-suffixes.md)
- 判定:
  - 接尾辞が役割と合わない、または接尾辞だけを変えた同義の型やエイリアスがある。
  - 生成した DTO に、接尾辞を付けた型を重ねて定義している。

## ドキュメントコメントの要否はレビューで決め、存在を一律に強制せず、書いたコメントの形をアナライザーで検査する

CS1591 は `public` のすべての型とメンバーにコメントを求め、名前と型で契約が尽きる宣言にも定型文を書かせるので、エラーにしない。書いたコメントの構文、タグと宣言の対応、最初の一行の形は [roslyn-documentation-comment-analyzer](./roslyn-documentation-comment-analyzer.md) で検査する。`<param>`、`<typeparam>`、`<returns>`、`<value>` は型と名前が表さない前提か役割がある場合に書き、想定内の失敗は戻り値の `Result` の型に現し、`<exception>` は宣言の契約になる欠陥だけに書く。マークアップは節のタグ、`<c>` と `<code>`、`<see>`、`<list>` に限る。

- 実現する: [declaration-contracts](../../principles/code/declaration-contracts.md)、[sentence-endings](../../principles/documentation/sentence-endings.md)
- 判定:
  - CS1591 をエラーにするか、すべての宣言にコメントの存在をアナライザーで強制している。
  - 公開 API の宣言に、名前と型から読めない事前条件、副作用、失敗があるのに、コメントが無い。
  - 書いたコメントが、[roslyn-documentation-comment-analyzer](./roslyn-documentation-comment-analyzer.md) の検査に違反している。
  - 想定内の失敗を `<exception>` に書いている。

### 例

```csharp
/// <summary>在庫引当を伴う検証済みカートの注文確定</summary>
/// <returns>在庫不足を失敗とする確定済みの注文</returns>
/// <exception cref="InvalidOperationException">保存済みの注文の不変条件違反</exception>
public Result<Order, OrderError> Place(ValidCart cart) { /* ... */ }
```

`cart` は型が役割を表すので `<param>` を書かない。
