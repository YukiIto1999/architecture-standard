# translation

外界の表現とドメイン型の変換を C# の機構で実現する。公開契約の型と codec は [typespec](../../tools/build/typespec.md) の生成経路（contract-generator）が作り、その内部の仕様は生成器のリポジトリが持つ。契約の置き場と生成物の扱いは [structure/contracts](../../structure/contracts/layout.md) が持つ。ここには利用側の形と System.Text.Json での破れ方だけを書く。

## 信頼境界の入力は生成した codec で decode し、Mapper から公開入力の Create へ写してから内側へ渡す

HTTP の入力、worker が durable な queue から受ける payload、IPC の入力は、契約から生成した型と codec で decode し、生成した DTO から [contracts/adapters](../../structure/contracts/adapters.md) の Mapper がコンテキストの公開入力の構築（`Create`）へ写して、検証の失敗を `Result` で返す。

- 実現する: [parse-at-boundary](../../principles/modeling/parse-at-boundary.md)
- 判定:
  - `JsonSerializer.Deserialize` で外部の入力をドメイン型や手書きの DTO へ直接 decode している。
  - 必須項目の欠落、契約が許さない null、判別子の不一致の入力が、補われて業務処理に届く経路がある。handler を直接呼ぶテストはこの経路を通らないので、endpoint や [wolverine](./wolverine.md) の実際の受信経路で確かめる。

### 例

```csharp
var user = JsonSerializer.Deserialize<User>(json);
```

```csharp
internal static class CreateUserMapper
{
    internal static Result<Users.CreateUserCommand, Users.CreateUserError> Map(
        Generated.CreateUserCommand input) =>
        Users.CreateUserCommand.Create(input.Email);
}
```

前者は未検証の値をドメインの型に入れる。後者は生成 DTO を公開入力の構築へ渡し、検証をコンテキストに任せる。

## 生成器を通らない JSON の入口は、AllowDuplicateProperties を false にした設定で受ける

`JsonSerializerOptions.Strict` を基にした設定でもよい。

- 実現する: [parse-at-boundary](../../principles/modeling/parse-at-boundary.md)
- 前提: 生成した codec を通らない JSON の受理（他の system の webhook、設定ファイルなど）。
- 判定: 信頼境界を越える JSON を、`AllowDuplicateProperties` が既定の `true` のままの設定で decode している。

## 生成した契約の型と通信処理を手書きの型で補わず、そのまま使う

生成した提供側の interface は contracts の手書き adapter が実装して application の公開 interface へ接続し、core は composition を含めて生成物を参照しない。生成したクライアントの結果の区別は、利用側で解釈し直さずに失敗の分類へ写す。System.Text.Json の serializer と接続する箇所は、source generation と生成した converter を使う。

- 実現する: [single-contract-source](../../principles/modeling/single-contract-source.md)、[contract-model-separation](../../principles/modeling/contract-model-separation.md)、[failure-defect-cancellation](../../concerns/effect/failure-defect-cancellation.md)、[purpose-driven-ports](../../principles/separation/purpose-driven-ports.md)
- 前提: [typespec](../../tools/build/typespec.md) の経路で公開契約を生成する実装単位。
- 判定:
  - 生成 DTO と同じ項目を持つ手書きの DTO がある。
  - core のプロジェクトが生成したプロジェクトを参照している、または application の型が生成した interface を実装している。
  - 利用側の adapter が、生成したクライアントの応答の status や body を自分で解釈し直している、または通信の例外を一括で捕まえて取り消しや欠陥まで失敗に変えている。
  - 型と codec だけを使うプロジェクトが、生成した通信のプロジェクト（`HttpClient` と実行の機構）にまで依存している。
