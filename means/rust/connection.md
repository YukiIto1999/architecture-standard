# connection

## 副作用は Future、Result、型引数のトレイト境界で表し、自前の Effect 型を重ねない

非同期の副作用は `async fn` が返す `Future` で表す。`Future` はポーリングされるまで本体を実行しないので、組み立てて渡しても副作用は起きず、ランタイムがエントリポイントでポーリングして初めて起きる。想定内の失敗は `Result` で、計算が要求する依存は、依存を受け取る型引数のトレイト境界で型に出す。自前の Effect 型や、Tokio 以外に実行を駆動するランタイムを重ねない。
`async fn` でない関数が `Future` を返すときは、戻り型を `impl Future` か `Pin<Box<dyn Future>>` にし、本体を `async` ブロックの式（`Box::pin` で包んだものを含む）だけにする。`async` ブロックより前の文は呼んだ時点で実行され、遅延が崩れる。`Future` を手で実装した型は設定に列挙したものに限り、その構築では副作用を起こさない。
これらの型は、同期関数の中の時刻、乱数、入出力、パニックによる欠陥、`Future` のドロップによるキャンセルを表さない。欠陥はパニックで、キャンセルは外側の `Result` の `Canceled` で返し、同期の副作用は Clippy の `disallowed_methods` で拒む。

- 実現する: [effect-system](../../principles/effects/effect-system.md)
- 判定:
  - `async fn` でない関数が `Future` を返し、`async` ブロックより前の文で副作用を起こしている。
  - 設定に列挙していない型に `impl Future for` がある。
  - 副作用を記述するために、自前のモナドか独自のランタイムを作っている。

### 例

前者は呼んだ時点でファイルを読む。後者はポーリングされるまで読まない。

```rust
fn load(path: PathBuf) -> impl Future<Output = io::Result<String>> {
    let text = std::fs::read_to_string(&path);
    async move { text }
}
```

```rust
fn load(path: PathBuf) -> impl Future<Output = io::Result<String>> {
    async move { tokio::fs::read_to_string(path).await }
}
```

## 想定内の失敗は操作ごとの `enum` で返し、キャンセルは外側の `Result` の `Canceled` で返し、欠陥はパニックにする

想定内の失敗は、操作ごとに [thiserror](./thiserror.md) の `enum` を宣言して `Result<T, E>` で返し、`?` で伝える。
協調的なキャンセルを観測して終えた処理は、キャンセルを失敗の `enum` のバリアントにせず、外側の `Result` の `Err(Canceled)` で返す（`Result<Result<T, E>, Canceled>`）。外側の `?` がキャンセルをそのまま上へ伝え、各層は内側の `Result` だけを扱う。`Future` のドロップによるキャンセルは値を返さないので、この形の対象外である。
不変条件の違反はパニックにし、要求の経路で `unwrap`・`expect` を使わない。domain と application は `Box<dyn Error>` や `anyhow::Error` のような型消去したエラーを返さず、型消去はバイナリの最上位の報告にだけ使う。

- 実現する: [typed-expected-failures](../../principles/failures/typed-expected-failures.md)、[failure-defect-cancellation](../../principles/failures/failure-defect-cancellation.md)
- 判定:
  - 失敗の `enum` に、内側で受けたキャンセルを表すバリアント（`Canceled` など）がある。自分が設けた期限か上限の超過を表すバリアント（`DeadlineExceeded` など）は想定内の失敗で、これに当たらない。
  - キャンセルの観測を、失敗の `enum` の値か成功の既定値に変換している。
  - 本番のコードに `unwrap`・`expect` があり、`[workspace.lints.clippy]` の `unwrap_used`・`expect_used` の `deny` で止まらない。
  - domain か application の公開関数が、型消去したエラーを返している。

### 例

```rust
enum SubscribeError { NotFound, Canceled }
async fn subscribe(token: &CancellationToken, deadline: Deadline, input: SubscribeInput) -> Result<Subscribed, SubscribeError>
```

```rust
pub struct Canceled;
async fn subscribe(token: &CancellationToken, deadline: Deadline, input: SubscribeInput) -> Result<Result<Subscribed, SubscribeError>, Canceled>
```

## 型で表せない前提は `assert!` と `unreachable!` で確かめ、`debug_assert!` はコストを計測したものに限る

型で表せない前提は、その前提に依存する箇所で `assert!` で確かめ、到達しないはずの分岐は `unreachable!` で止める。メッセージには破られた条件と実際の値を書式で入れる。シークレットを含みうる値は、封じた型（[sealed-secret-type](../../concerns/secrets/sealed-secret-type.md)）のまま書式に入れ、中身を取り出して入れない。`Option` や `Result` の値に依存する前提は、前の節のとおり `unwrap`・`expect` を使わず、`let ... else` か `match` で値を取り出し、外れた分岐を `unreachable!` にする。
`assert!` は最適化したビルドでも動き、`debug_assert!` は `-C debug-assertions` を渡さない最適化したビルドでは動かない。`debug_assert!` は、計測でコストが問題になった確認にだけ使う。

- 実現する: [runtime-invariant-checks](../../principles/failures/runtime-invariant-checks.md)
- 判定:
  - 製品コードの前提の確認が `debug_assert!` だけで、計測の根拠が無い。
  - 到達しないはずの `match` の枝か `let ... else` の `else` が、`unreachable!` でなく既定の値を返すか何もしない。
  - `assert!` か `unreachable!` のメッセージに、実際の値が無い。
  - メッセージに、封じた型から取り出したシークレットの値を入れている。

## core の domain と application が呼ぶ、副作用を直接起こす API を Clippy の `disallowed_methods` で位置ごとに拒む

型に現れない副作用（同期関数の中の時刻、乱数、ID の生成、入出力、外部通信）は、`clippy.toml` の `disallowed-methods` に関数ごとに列挙して検出する。
ワークスペースの lint では `disallowed_methods = "allow"` にし、検証のコマンドだけで `--force-warn clippy::disallowed_methods` を付けてすべての呼び出しを診断させる。診断されたファイルと関数の組を、位置の規則（core の domain と application では拒否、副作用を扱うシェルでは許可）と照合する。この診断は照合の入力で、許可する位置の診断も警告として出るので、このコマンドは `CARGO_BUILD_WARNINGS=warn` で実行し、[警告で失敗させる検証](./inspection.md#ワークスペースの-lint-をすべてのメンバーに継承させ警告が出たら検証のコマンドを失敗にする) と分ける。`--force-warn` は属性と lint レベルより優先されるので、シェルで `#[allow]` を書かずに済み、core での抑制も適用されない。
検査の対象は、本番用にビルドするフィーチャーの組ごとの `cargo clippy --workspace --lib --bins --no-deps` がコンパイルするアイテムで、テストのコードは含まない。列挙に無い関数による迂回は検出できないので、レビューで補う。

- 実現する: [transitive-effect-classification](../../principles/effects/transitive-effect-classification.md)、[effects-at-boundaries](../../principles/effects/effects-at-boundaries.md)
- 判定:
  - 検証のコマンドの `--force-warn` の診断が、core の domain か application のファイルに出ている。
  - domain の関数が `Future` を返している。

### 例

```toml
disallowed-methods = [
  { path = "std::time::SystemTime::now", reason = "時刻は環境の HasClock から受け取る" },
  { path = "std::fs::read_to_string", reason = "入出力は副作用を扱うシェルで行う" },
]
```

```text
CARGO_BUILD_WARNINGS=warn cargo clippy --workspace --lib --bins --no-deps <production と同じ feature の選択> --message-format json -- --force-warn clippy::disallowed_methods
```

## use-case は依存を、型引数のトレイト境界か、port を持つ構造体のコンストラクターで受け取る

use-case とワークフローが依存を受け取る形は、次の二つのどちらでもよい。

- 依存を受け取る型引数に、その計算が使う能力だけをトレイト境界で課す関数。時刻や乱数の差し替えが型に出るが、型引数が増える。
- port をフィールドに持つ構造体へコンストラクターで注入する形。読みやすいが、要求が構造体の宣言に分かれる。

port はトレイトで宣言する。単一の実装で静的に決まる箇所はジェネリクスで、実行時に差し替える箇所は `Arc<dyn Port>` で渡す。`dyn` で差し替える非同期の port は [async-trait](./async-trait.md) で書く。

- 実現する: [effect-system](../../principles/effects/effect-system.md)、[composition-root](../../principles/modularity/composition-root.md)、[purpose-driven-ports](../../principles/modularity/purpose-driven-ports.md)、[stable-abstract-dependencies](../../principles/modularity/stable-abstract-dependencies.md)
- 判定:
  - 依存をグローバルな `static`、`thread_local!`、`lazy_static!`、`tokio::task_local!` から取得している。タスクローカルをエントリポイントで `scope` に入れ、core で `with` で取得する形もこれに当たる。
  - 全部入りの一つの環境のトレイトを、すべての計算に要求している。
  - core の型か関数が、port のトレイトでなく具象の adapter の型を、フィールド、引数、型引数の境界に持っている。

### 例

```rust
pub trait HasClock { fn now(&self) -> SystemTime; }
pub trait HasOrders { fn orders(&self) -> &dyn OrderRepository; }

pub async fn place_order<Env>(env: &Env, command: PlaceOrderCommand) -> Result<OrderId, PlaceOrderError>
where Env: HasClock + HasOrders { /* ... */ }
```

```rust
pub struct PlaceOrder<C: Clock, R: OrderRepository> { clock: C, orders: R }
```

## ランタイムの構築とエグゼキューターの起動をコンポジションルートのファイルに限る

ランタイムの構築（`Runtime::new`、`Builder`、`block_on`、`#[tokio::main]`）はコンポジションルートのファイルにだけ置く。port と adapter を結ぶのは各コンテキストの構築 API の内側で、コンポジションルート（と [means/skeleton/core/composition](../skeleton/core/composition.md) の `build_core`）はその構築 API だけを呼ぶ。
本番のコードのアイテムの `static`・`thread_local!`・`lazy_static!`・`tokio::task_local!` は設定に列挙したものに限り、列挙したものは依存を保持しない。テストのコードは `#[tokio::test]` でエグゼキューターを起動してよい。

- 実現する: [composition-root](../../principles/modularity/composition-root.md)
- 判定:
  - syn による構造検査で、ランタイムの構築か `block_on` か `#[tokio::main]` がコンポジションルートのファイルの外に見つかる。
  - 同じ検査で、設定の一覧に無い `static`、スレッドローカル、タスクローカルの宣言が見つかる。
  - 一覧にある宣言が依存（接続、クライアント、port の実装）を保持している。

## SQLx の Transaction はスコープの port の実装に閉じ込め、一つの業務操作を同じ Transaction に書く

application が宣言するスコープの port を、infrastructure が SQLx の `Transaction` を内側に持つ型で実装する。`sqlx::Error` と `Transaction` は実装の内側に閉じる。
port の `commit` と `abort` は、SQLx の `commit(self)`・`rollback(self)` と同じく `self` を消費させ、コミットの後にスコープを使えなくする。
業務の書き込みと、それに伴う記録（業務事実、アウトボックスの要求、冪等性の記録）は、同じスコープの `Transaction` に書く。
`Connection::transaction` などのクロージャを受ける API は、クロージャの `Ok` か `Err` でコミットかロールバックかを決めるので、use-case の本体を渡さない。

- 実現する: [application-owned-transactions](../../concerns/consistency/application-owned-transactions.md)、[state-event-atomicity](../../concerns/consistency/state-event-atomicity.md)、[transactional-outbox](../../concerns/messaging/transactional-outbox.md)
- 判定:
  - application、domain、composition の型かシグネチャに SQLx の型が出ている。
  - ストアの実装が `begin`、`commit`、`rollback` のどれかを呼んでいる。
  - 業務の書き込みと、それに伴う記録かアウトボックスの要求を、別の `Transaction` か `&PgPool` で書いている。
  - use-case の本体が `Connection::transaction` などのクロージャの API に渡されている。

## SQLx のコミットの失敗と制約違反を、エラーの種類だけでコミットの結果や競合に変換しない

- `commit` の `Err` は、`sqlx::Error::Database` であることだけでは未コミットと言えない。未コミットと確かめられる場合だけ未コミットへ、それ以外は結果不明へ変換する。
- 競合は、条件付きの更新の `rows_affected()` が 0 であるか、`DatabaseError::is_unique_violation()` が真で、かつ `DatabaseError::constraint()` が競合の検出のために名付けた制約であることで識別する。
- コミットもロールバックもされずにドロップされた `Transaction` は SQLx がロールバックするが、ドロップでは完了を `await` できない。キャンセルで中止するときは、`abort` をキャンセルの外で `await` する。

- 実現する: [commit-outcome](../../concerns/consistency/commit-outcome.md)、[concurrent-write-conflicts](../../concerns/consistency/concurrent-write-conflicts.md)、[non-abandonable-effects](../../concerns/concurrency/non-abandonable-effects.md)
- 前提: SQLx でコミットと条件付きの更新を行う経路。
- 判定:
  - `commit().await` の `Err` を、`sqlx::Error` の種類だけで未コミットの失敗に変換している。
  - 条件付きの `UPDATE` の結果の `rows_affected()` を見ずに成功を返している。
  - `is_unique_violation()` だけで競合と判定し、`constraint()` の名前を見ていない。
  - キャンセルの経路で、`Transaction` をドロップするだけで中止を済ませている。

## apalis のハンドラーは、業務の結果と処理済みの記録を同じ Transaction に書き、キーはジョブの識別子でなく意図の識別子にする

ハンドラーは、意図の識別子（イベントの識別子と消費の契約の範囲、業務の同一性）をキーにした処理済みの記録を、業務の結果と同じ SQLx の `Transaction` に挿入する。プッシュで指定しないタスクの識別子はプッシュごとに振られ、上流が同じ意図を再びプッシュすると別の値になるので、キーにしない。
業務事実から導く予約とプッシュには、意図の識別子を `idempotency_key` に付ける。
実行をまたぐ再実行の回数は apalis の再試行のレイヤーとジョブのテーブルで数え、port の中の再試行の回数をその上限に数え入れる。

- 実現する: [durable-inbox](../../concerns/idempotency/durable-inbox.md)、[idempotent-operations](../../concerns/idempotency/idempotent-operations.md)、[retry-budget](../../concerns/resilience/retry-budget.md)
- 判定:
  - 処理済みの記録のキーが、プッシュごとに振られる apalis のタスクの識別子になっている。
  - 同じ業務事実から導く予約を、`idempotency_key` を付けずにプッシュしている。
  - 処理済みの記録を、業務の結果と別の `Transaction` か、結果の後に書いている。
  - apalis の再試行のレイヤーの回数と port の中の再試行の回数を、それぞれ独立の上限で数えている。
## 重複の判定は、一意制約への INSERT ... ON CONFLICT DO NOTHING の `rows_affected` で行う

適用済みの記録の `INSERT ... ON CONFLICT DO NOTHING`（[postgresql](../postgresql.md)）は、業務の書き込みと同じ SQLx の `Transaction` で `execute` し、`rows_affected()` が 0 なら重複として初回の結果を返す。

- 実現する: [idempotent-operations](../../concerns/idempotency/idempotent-operations.md)
- 判定:
  - `SELECT` で記録の有無を確かめてから `INSERT` するという、二つの文で重複を判定している。
  - 重複を一意違反の `Err` として、呼び出し側へ失敗として返している。

## テナントはリポジトリの引数で受け、すべての `query!` の条件に含める

リポジトリの関数は、検証した資格情報から作ったテナントの型を引数に取り、`query!`・`query_as!` の `WHERE` と一意制約に含める。テナントを省ける関数を作らない。

- 実現する: [tenant-isolation](../../concerns/tenancy/tenant-isolation.md)
- 判定:
  - テナントを持つテーブルへの `query!` に、テナントの条件が無い。
  - リポジトリの関数のシグネチャにテナントの型が無い。

## SQL の値を SQLx のバインドのパラメーターで渡す

値は `query!`・`query_as!` の引数か `bind` で渡し、SQL の文字列に連結しない。

- 実現する: [structured-interpreter-input](../../concerns/untrusted-input/structured-interpreter-input.md)
- 前提: SQLx で値を含む SQL を実行する箇所。
- 判定: `sqlx::query` などに渡す SQL の文字列に、`format!` か文字列の連結で値が入っている。

## 同じ DB に適用するマイグレーションの集合ごとに、適用履歴のテーブルを分ける

アプリの集合と、[apalis](./apalis.md) などの依存が公開する集合を同じ DB に適用するときは、集合ごとに適用履歴のテーブルを分ける。SQLx のマイグレーターは、自分のソースに無い適用済みのバージョン（`VersionMissing`）と、同じバージョンでチェックサムの違う SQL を拒否する。そのため、集合を一つのテーブルに混ぜると片方の適用が止まる。
同じ集合に CLI とライブラリ（`migrate!`）の両方を使うときは、ソース、履歴のテーブル、設定を揃える。CLI で適用するときは、マイグレーションのソースと `sqlx.toml` をデプロイの成果物に含める。

- 実現する: [migration-applier](../../concerns/migration/migration-applier.md)、[process/data-and-contracts](../../process/data-and-contracts.md#スキーマの移行は適用者が適用し適用履歴を移すときはバージョンとチェックサムを先に引き継ぐ)
- 判定:
  - 依存が公開する集合とアプリの集合が、同じ `_sqlx_migrations` のテーブルに記録されている。
  - 衝突を消すために、`ignore_missing` を有効にしているか、依存のマイグレーションを改番して自分の集合へ混ぜているか、適用済みのバージョンかチェックサムを書き換えている。
  - 履歴を移すために、空の履歴テーブルへ切り替えている（適用済みの SQL が再実行される）。

## `unsafe` と FFI は専用モジュールの安全なラッパーに閉じ込め、各 `unsafe` ブロックに `// SAFETY:` で前提を書く

`unsafe` と C ABI の呼び出しは、FFI を接続する専用のモジュールに閉じ込め、公開 API には安全な型と `Result` だけを出す。FFI が返す `null`、エラーコード、番兵の値はそのモジュールで `Result` に変換する。
各 `unsafe` ブロックには、成り立つ前提（境界、ライフタイム、アラインメント、エイリアス、スレッド）を `// SAFETY:` で書く。ワークスペースの lint は `unsafe_code = "deny"` にし、`#[allow(unsafe_code)]` は FFI モジュールの中の最小のアイテムにだけ付ける。Clippy の `undocumented_unsafe_blocks` と `multiple_unsafe_ops_per_block`、rustc の `unsafe_op_in_unsafe_fn` で、注記の欠落と広すぎる `unsafe` ブロックを検出して止める。`unsafe` を含むモジュールのテストは Miri でも実行し、未定義動作を検出する。
Rust から C ABI へ公開する関数とコールバックは、本体を `std::panic::catch_unwind` で包み、パニックをエラーコードに変えて返す。`extern "C"` を越えるパニックはプロセスをアボートさせ、同じプロセスの host ごと止める。`extern "C-unwind"` は、呼び出し側が Rust のパニックの巻き戻し（unwind）を受けられる場合にだけ使う。

- 実現する: [memory-safety-boundary](../../principles/modularity/memory-safety-boundary.md)
- 前提: `unsafe` か FFI を自分のコードで使うクレート。
- 判定:
  - `#[allow(unsafe_code)]` が、FFI モジュールの外か、`unsafe` を含む最小のアイテムより広い範囲（モジュール、クレートルート）に付いている。
  - `// SAFETY:` の無い `unsafe` ブロックがあるか、`undocumented_unsafe_blocks` を `#[allow]` で抑えている。
  - 公開 API に生ポインターか C の型が出ているか、`pub` の安全な関数が特定の入力で未定義動作になる（前提を呼び出し側に守らせている）。
  - C ABI へ公開する関数かコールバックの本体が `catch_unwind` で包まれていないか、C や C# から呼ばれる関数を `extern "C-unwind"` にしている。

## FFI が渡すリソース（ハンドル、C 文字列、バッファ）は Drop を実装したラッパーで解放する

- 実現する: [resource-release](../../concerns/concurrency/resource-release.md)
- 前提: FFI が解放の必要なリソースを渡すクレート。
- 判定: FFI から受け取ったリソースの解放を、呼び出し側の手続きに任せているか、生のハンドルのまま持ち回している。
