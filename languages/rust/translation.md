# translation

Rust で外部の表現と内側の型を相互に写す手段を置く。
生成物の置き場と写像の所有は [structure/contracts/generated](../../structure/contracts/generated.md) と [structure/contracts/adapters](../../structure/contracts/adapters.md) にある。

## 公開契約の型、codec、接続は contract-generator が生成した crate を使い、手書きで補わない

公開契約（HTTP、protocol、queue の payload）の型、codec、提供側の接続、利用側のクライアントは、[typespec](../../tools/build/typespec.md) から contract-generator で生成した crate を使う。型と codec の crate は、通信の crate（reqwest、Tokio）に依存させない。

- 実現する: [single-contract-source](../../norms/contracts/single-contract-source.md)
- 前提: contract-generator が対象とする公開契約を持つ。
- 判定:
  - surface か adapter に、生成 DTO とフィールドが重なる手書きの型があるか、生成物の不足を手書きの codec で補っている。
  - 利用側の mapper が、生成したクライアントが分けた結果を使わず、生の応答を decode し直している。
  - 型と codec の crate の依存の木に、reqwest か通信の runtime がある。

## core は生成した crate を参照せず、生成 DTO と application の入出力を contracts/adapters の mapper で写す

- 実現する: [contract-model-separation](../../norms/contracts/contract-model-separation.md)
- 判定:
  - core の crate（組立点を含む）の依存の木に、生成した crate がある。
  - 生成 DTO と application の入出力の写像が、contracts/adapters の外にある。

## 入力は生成 DTO か検証付きの構築を通して受け、serde の設定で必須、null、重複、文字の検査を緩めない

外から受ける JSON は、生成 DTO へ decode してから contracts/adapters の mapper が検証付きの構築へ渡す。ドメイン型に `#[derive(Deserialize)]` を付けない。検証付きの `Deserialize` を手で実装しても同じ保証になる。
durable な queue から取り出す job の payload も、worker が取り出す経路で同じ decode を通す。
生成 DTO と application の入力がともに別の crate の型なら、orphan rule で `TryFrom` を実装できないので、contracts/adapters に `Result` を返す mapper 関数を置き、そのために domain を公開しない。

- 実現する: [parse-at-boundary](../../norms/types/parse-at-boundary.md)
- 判定:
  - 必須の項目に `#[serde(default)]` を付けるか、旧版との互換のためだけに `Option` へ読み替えている。
  - 契約の object を `serde_json::Value`、`HashMap`、`#[serde(flatten)]` の残りで受け、重複した項目名を検査せずに通している。
  - 入力の前処理で BOM を剥がすか、`String::from_utf8_lossy` で不正な UTF-8 を置換してから decode している。
  - 文字列であるべき項目を `serde_bytes` や `Vec<u8>` で受け、孤立した surrogate を通している。
  - domain の型に、検証を経ない `Deserialize` の derive がある。

### 例

```rust
#[derive(Deserialize)]
pub struct Email { address: String }
```

```rust
fn create_user_mapper(input: generated::CreateUserCommand) -> Result<users::CreateUserCommand, users::CreateUserError> {
    users::CreateUserCommand::try_new(input.into_email())
}
```

## 契約に無い項目は deny_unknown_fields で拒まず、受けて記録する

生成 DTO にも手書きの互換の型にも `#[serde(deny_unknown_fields)]` を付けず、未知の項目は位置とキーを捕捉して入口で記録する。未知の項目を拒むと契約に書いた入口の型だけは、`deny_unknown_fields` を付けてよい。event と durable な queue の job の payload の型は、契約に書いてもこの例外に入れない。新旧の送り手が混ざる間に、古い consumer が項目を足しただけの event か job を拒むからである（[event-contract-versioning](../../norms/compatibility/event-contract-versioning.md)）。旧版の構造は入口の互換の型に閉じ、内側へは現在の型だけを渡す。

- 実現する: [unknown-fields-ignored-and-recorded](../../norms/compatibility/unknown-fields-ignored-and-recorded.md)、[event-contract-versioning](../../norms/compatibility/event-contract-versioning.md)、[keep-contracts-for-real-consumers](../../norms/compatibility/keep-contracts-for-real-consumers.md)
- 判定:
  - 未知の項目を拒むと契約に書いていない入口の契約の型か、event か durable な queue の job の payload の型に、`#[serde(deny_unknown_fields)]` が付いている。
  - 旧版の互換の型が、入口の外の内側の関数の引数に現れている。

## 契約の HTTP 表現は生成した提供側の接続に任せ、surface 固有の表現だけを surface の型への From で写す

公開契約の status、ヘッダー、body と、宣言した失敗の problem+json への写像は、生成した提供側の接続が持つ。
surface が自分で写すのは、契約が持たない surface 固有の表現（console の終了コード、未処理の panic の応答など）だけで、その写しは surface の crate が所有する型への `From` で、公開された失敗の enum を `_` なしで網羅して書く。

- 実現する: [single-contract-source](../../norms/contracts/single-contract-source.md)、[illegal-states-unrepresentable](../../norms/types/illegal-states-unrepresentable.md)
- 前提: server、console、protocol の surface。
- 判定:
  - handler か surface に、契約が宣言した失敗を status と body へ写す手書きの `impl IntoResponse` がある。
  - 失敗を写す `From` が、公開された失敗の enum を `_` で受けている。

## 信頼境界の外へ出す表現は、エラーの Display、source の連鎖、Debug の出力から作らない

`#[error(transparent)]` と `#[from]` は下位のエラーの `Display` と `source` を素通しするので、文字列化すると下位の crate の文言（接続先、SQL など）が外へ届く。
console の `main` は `Result` でなく、`Termination` を実装した自前の型を返す。

- 実現する: [public-error-shape](../../norms/apis/public-error-shape.md)
- 判定:
  - 信頼境界の外へ出す表現を作るコードが、エラーに `to_string()`、`format!("{}")`、`{:?}` を使っている。
  - console の `main` が `Result` を返し、`Err` の `Debug` の出力が利用者の端末に出る。

### 例

```rust
fn main() -> Result<(), ImportError> { run() }
```

```rust
pub struct ImportOutcome(ExitCode);

impl From<ImportError> for ImportOutcome {
    fn from(error: ImportError) -> Self {
        Self(match error {
            ImportError::NotFound => ExitCode::from(NOT_FOUND_CODE),
            ImportError::Invalid => ExitCode::from(INVALID_CODE),
        })
    }
}

impl Termination for ImportOutcome {
    fn report(self) -> ExitCode { self.0 }
}

fn main() -> ImportOutcome {
    run().map_or_else(ImportOutcome::from, |()| ImportOutcome(ExitCode::SUCCESS))
}
```
