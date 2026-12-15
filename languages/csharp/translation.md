# translation

外界の表現とドメイン型の変換を C# の機構で実現する。公開契約の型と codec は [typespec](../../tools/build/typespec.md) の生成経路（contract-generator）が作り、その内部の仕様はジェネレーターのリポジトリが持つ。契約の置き場と生成物の扱いは [structure/contracts](../../structure/contracts/layout.md) が定める。ここには利用する側の形と、System.Text.Json で検証が抜ける箇所だけを書く。

## 信頼境界の入力は生成した codec でデコードし、Mapper で公開する入力の型の Create へマッピングしてから内側へ渡す

HTTP の入力、worker が永続化したキューから受けるペイロード、IPC の入力は、契約から生成した型と codec でデコードする。生成した DTO は [contracts/adapters](../../structure/contracts/adapters.md) の Mapper がコンテキストが公開する入力の型の構築（`Create`）へマッピングし、検証の失敗を `Result` で返す。

- 実現する: [parse-at-boundary](../../norms/types/parse-at-boundary.md)
- 判定:
  - `JsonSerializer.Deserialize` で外部の入力をドメイン型や手書きの DTO へ直接デコードしている。
  - 必須項目の欠落、契約が許さない `null`、判別子の不一致がある入力が、値を補われて業務処理に届く経路がある。ハンドラーを直接呼ぶテストはこの経路を通らないので、エンドポイントや [wolverine](./wolverine.md) の実際の受信経路で確かめる。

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

前者は未検証の値をドメインの型に入れる。後者は生成 DTO を公開する入力の型の構築へ渡し、検証をコンテキストに任せる。

## ジェネレーターを通らない JSON のエントリポイントは、AllowDuplicateProperties を `false` にした設定で受ける

`JsonSerializerOptions.Strict` を基にした設定でもよい。

- 実現する: [parse-at-boundary](../../norms/types/parse-at-boundary.md)
- 前提: 生成した codec を通らない JSON を受け付ける（他のシステムの Webhook、設定ファイルなど）。
- 判定: 信頼境界を越える JSON を、`AllowDuplicateProperties` が既定の `true` のままの設定でデコードしている。

## 生成した契約の型と通信処理を手書きの型で補わず、そのまま使う

生成した提供側のインターフェースは contracts の手書きの adapter が実装して application の公開インターフェースへ接続し、core は composition を含めて生成物を参照しない。生成したクライアントが返す結果の区別は、呼び出し側で解釈し直さずに失敗の分類へマッピングする。System.Text.Json のシリアライザーと接続する箇所は、ソース生成と生成したコンバーターを使う。

- 実現する: [single-contract-source](../../norms/contracts/single-contract-source.md)、[contract-model-separation](../../norms/contracts/contract-model-separation.md)、[failure-defect-cancellation](../../norms/failures/failure-defect-cancellation.md)、[purpose-driven-ports](../../norms/modularity/purpose-driven-ports.md)
- 前提: [typespec](../../tools/build/typespec.md) の経路で公開契約を生成する実装単位。
- 判定:
  - 生成 DTO と同じ項目を持つ手書きの DTO がある。
  - core のプロジェクトが生成したプロジェクトを参照している、または application の型が生成したインターフェースを実装している。
  - 呼び出し側の adapter が、生成したクライアントの応答のステータスコードやボディを自分で解釈し直している、または通信の例外を一括で捕まえてキャンセルや欠陥まで失敗に変えている。
  - 型と codec だけを使うプロジェクトが、生成した通信のプロジェクト（`HttpClient` と実行の機構）にまで依存している。
