# translation

Rust で外部の表現と内側の型を相互に変換する手段を置く。
生成物の置き場とマッピングの所有は [means/skeleton/contracts/generated](../skeleton/contracts/generated.md) と [means/skeleton/contracts/adapters](../skeleton/contracts/adapters.md) にある。

## 公開契約の型、codec、接続は contract-generator が生成したクレートを使い、手書きで補わない

公開契約（HTTP、protocol、キューのペイロード）の型、codec、提供側の接続、呼び出し側のクライアントは、[typespec](../typespec.md) から contract-generator で生成したクレートを使う。型と codec のクレートは、通信のクレート（reqwest、Tokio）に依存させない。

- 実現する: [single-contract-source](../../concerns/contracts/single-contract-source.md)
- 前提: contract-generator が対象とする公開契約がある。
- 判定:
  - surface か adapter に、生成 DTO とフィールドが重なる手書きの型があるか、生成物の不足を手書きの codec で補っている。
  - 呼び出し側のマッパーが、生成したクライアントが分けた結果を使わず、生の応答をデコードし直している。
  - 型と codec のクレートの依存関係ツリーに、reqwest か通信のランタイムがある。

## core は生成したクレートを参照せず、生成 DTO と application の入出力を contracts/adapters のマッパーで変換する

- 実現する: [contract-model-separation](../../concerns/contracts/contract-model-separation.md)
- 判定:
  - core のクレート（コンポジションルートを含む）の依存関係ツリーに、生成したクレートがある。
  - 生成 DTO と application の入出力を変換するコードが、contracts/adapters の外にある。

## 入力は生成 DTO か検証付きの構築を通して受け、Serde の設定で必須、`null`、重複、文字の検査を緩めない

外から受ける JSON は、生成 DTO へデコードしてから contracts/adapters のマッパーが検証付きの構築へ渡す。ドメイン型に `#[derive(Deserialize)]` を付けない。検証付きの `Deserialize` を手で実装しても同じ保証になる。
永続化したキューから取り出すジョブのペイロードも、worker が取り出す経路で同じデコードを通す。
生成 DTO と application の入力がともに別のクレートの型なら、孤児ルールで `TryFrom` を実装できないので、contracts/adapters に `Result` を返すマッパー関数を置き、そのために domain を公開しない。

- 実現する: [parse-at-boundary](../../principles/types/parse-at-boundary.md)
- 判定:
  - 必須の項目に `#[serde(default)]` を付けるか、旧バージョンとの互換のためだけに `Option` へ読み替えている。
  - 契約のオブジェクトを `serde_json::Value`、`HashMap`、`#[serde(flatten)]` の残りで受け、重複した項目名を検査せずに通している。
  - 入力の前処理で BOM を剥がすか、`String::from_utf8_lossy` で不正な UTF-8 を置換してからデコードしている。
  - 文字列であるべき項目を `serde_bytes` や `Vec<u8>` で受け、孤立したサロゲートを通している。
  - domain の型に、検証を経ない `Deserialize` の `derive` がある。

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

## 契約に無い項目は `deny_unknown_fields` で拒まず、受けて記録する

生成 DTO にも手書きの互換の型にも `#[serde(deny_unknown_fields)]` を付けず、未知の項目は位置とキーを捕捉してエントリポイントで記録する。契約に未知の項目を拒むと書いたエントリポイントの型だけは、`deny_unknown_fields` を付けてよい。イベントと永続化したキューのジョブのペイロードの型は、契約に書いてもこの例外に入れない。新旧の送り手が混ざる間に、古いコンシューマーが、項目を足しただけのイベントやジョブを拒むからである（[event-contract-versioning](../../concerns/compatibility/event-contract-versioning.md)）。旧バージョンの構造はエントリポイントの互換の型に閉じ、内側へは現在の型だけを渡す。

- 実現する: [unknown-fields-ignored-and-recorded](../../concerns/compatibility/unknown-fields-ignored-and-recorded.md)、[event-contract-versioning](../../concerns/compatibility/event-contract-versioning.md)、[keep-contracts-for-real-consumers](../../concerns/compatibility/keep-contracts-for-real-consumers.md)
- 判定:
  - 契約に未知の項目を拒むと書いていないエントリポイントの型か、イベントか永続化したキューのジョブのペイロードの型に、`#[serde(deny_unknown_fields)]` が付いている。
  - 旧バージョンの互換の型が、エントリポイントより内側の関数の引数に現れている。

## 契約の HTTP 表現は生成した提供側の接続に任せ、surface 固有の表現だけを surface の型への From で変換する

公開契約のステータスコード、ヘッダー、ボディと、宣言した失敗の problem+json へのマッピングは、生成した提供側の接続が担う。
surface が自分で変換するのは、契約が定めない surface 固有の表現（console の終了コード、未処理のパニックの応答など）だけである。その変換は surface のクレートが所有する型への `From` で書き、公開された失敗の `enum` を `_` なしで網羅する。

- 実現する: [single-contract-source](../../concerns/contracts/single-contract-source.md)、[illegal-states-unrepresentable](../../principles/types/illegal-states-unrepresentable.md)
- 前提: サーバー、console、protocol の surface。
- 判定:
  - ハンドラーか surface に、契約が宣言した失敗をステータスコードとボディへ変換する手書きの `impl IntoResponse` がある。
  - 失敗を変換する `From` が、公開された失敗の `enum` を `_` で受けている。

## 信頼境界の外へ出す表現は、エラーの Display、ソースの連鎖、Debug の出力から作らない

`#[error(transparent)]` と `#[from]` は下位のエラーの `Display` と `source` を素通しするので、文字列化すると下位のクレートの文言（接続先、SQL など）が外へ届く。
console の `main` は `Result` でなく、`Termination` を実装した自前の型を返す。

- 実現する: [public-error-shape](../../concerns/apis/public-error-shape.md)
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
