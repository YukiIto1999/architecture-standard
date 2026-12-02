# connection

Rust で副作用、依存、失敗、データベースのトランザクション、FFI を扱う手段を置く。
効果をどこで実行し、何を型に出すかは [concerns/effect](../../concerns/effect/README.md) と [effects-at-boundaries](../../principles/separation/effects-at-boundaries.md) が決める。Rust は効果のライブラリを採用しないので、[effect-system](../../concerns/effect/effect-system.md) は非適用である。並行と取り消しの手段は [coordination](./coordination.md) にある。

## 想定内の失敗は operation ごとの enum で返し、取り消しは外側の Result の Canceled で返し、欠陥は panic にする

想定内の失敗は、operation ごとに [thiserror](./thiserror.md) の enum を宣言して `Result<T, E>` で返し、`?` で伝える。
協調的な取り消しを観測して終えた処理は、取り消しを失敗の enum の variant にせず、外側の `Result` の `Err(Canceled)` で返す（`Result<Result<T, E>, Canceled>`）。外側の `?` が取り消しをそのまま上へ伝え、各層は内側の `Result` だけを扱う。future の drop による取り消しは値を返さないので、この形の外にある。
不変条件の違反は panic にし、要求の経路で `unwrap`・`expect` を使わない。domain と application は `Box<dyn Error>` や `anyhow::Error` のような型消去したエラーを返さず、型消去は binary の最上位の報告にだけ使う。

- 実現する: [typed-expected-failures](../../concerns/effect/typed-expected-failures.md)、[failure-defect-cancellation](../../concerns/effect/failure-defect-cancellation.md)
- 判定:
  - 失敗の enum に、内側で受けた取り消しを表す variant（`Canceled` など）がある。自分が設けた期限か上限の超過を表す variant（`DeadlineExceeded` など）は想定内の失敗で、これに当たらない。
  - 取り消しの観測を、失敗の enum の値か成功の既定値に写している。
  - production のコードに `unwrap`・`expect` があり、`[workspace.lints.clippy]` の `unwrap_used`・`expect_used` の deny で止まらない。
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

## core の domain と application が呼ぶ原始効果を clippy の disallowed_methods で位置ごとに拒む

型に現れない効果（同期関数の中の時刻、乱数、ID の生成、入出力、外部通信）は、clippy.toml の `disallowed-methods` に関数ごとに列挙して検出する。
workspace の lint では `disallowed_methods = "allow"` にし、検証入口だけで `--force-warn clippy::disallowed_methods` を付けてすべての呼び出しを診断させ、診断のファイルと関数の組を位置の規則（core の domain と application では拒否、効果の殻では許可）と照合する。`--force-warn` は属性と lint level に優先するので、効果の殻で `#[allow]` を書かずに済み、core での抑止も効かない。
検査の対象は、production としてビルドする feature の組ごとの `cargo clippy --workspace --lib --bins --no-deps` が compile する item で、テストのコードは含まない。列挙に無い関数による迂回は検出できないので、レビューで補う。

- 実現する: [transitive-effect-classification](../../concerns/effect/transitive-effect-classification.md)、[effects-at-boundaries](../../principles/separation/effects-at-boundaries.md)
- 判定:
  - 検証入口の `--force-warn` の診断が、core の domain か application のファイルに出ている。
  - domain の関数が `Future` を返している。
  - `async fn` でない関数が `Future` を返し、async block より前の文で効果を起こしている（呼んだ時点で実行され、await の前に効果が起きる）。

### 例

```toml
disallowed-methods = [
  { path = "std::time::SystemTime::now", reason = "時刻は環境の HasClock から受ける" },
  { path = "std::fs::read_to_string", reason = "入出力は効果の殻で行う" },
]
```

```text
cargo clippy --workspace --lib --bins --no-deps <production と同じ feature の選択> --message-format json -- --force-warn clippy::disallowed_methods
```

## use-case は依存を環境への trait bound か、port を持つ struct への構成子で受け取る

use-case と workflow が依存を受け取る形は、二つのどちらでもよい。

- 環境の型引数に、その計算が使う能力だけを trait bound で課す関数。時刻や乱数の差し替えが型に出るが、型引数が増える。
- port をフィールドに持つ struct へ構成子で注入する形。読みやすいが、要求が struct の宣言に分かれる。

port は trait で宣言し、単一の実装で静的に決まる所は generics で、実行時に差し替える所は `Arc<dyn Port>` で渡す。dyn で差し替える非同期の port は [async-trait](./async-trait.md) で書く。

- 実現する: [composition-root](../../principles/separation/composition-root.md)、[purpose-driven-ports](../../principles/separation/purpose-driven-ports.md)、[stable-abstract-dependencies](../../principles/separation/stable-abstract-dependencies.md)
- 判定:
  - 依存を global な `static`、`thread_local!`、`lazy_static!`、`tokio::task_local!` から引いている。task-local を入口で `scope` に入れて核で `with` で引く形もこれに当たる。
  - 全部入りの一つの環境の trait を、すべての計算に要求している。
  - core の型か関数が、port の trait でなく具象の adapter の型を、フィールド、引数、型引数の bound に持っている。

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

## runtime の構築と executor の起動を組立点のファイルに限る

runtime の構築（`Runtime::new`、`Builder`、`block_on`、`#[tokio::main]`）は組立点のファイルにだけ置く。port と adapter を結ぶのは各コンテキストの構築 API の内側で、組立点（と [structure/core/composition](../../structure/core/composition.md) の `build_core`）はその構築 API だけを呼ぶ。
production の item の `static`・`thread_local!`・`lazy_static!`・`tokio::task_local!` は設定に列挙したものに限り、列挙したものは依存を保持しない。テストのコードは `#[tokio::test]` で executor を起動してよい。

- 実現する: [composition-root](../../principles/separation/composition-root.md)
- 判定:
  - syn の構造検査で、runtime の構築か `block_on` か `#[tokio::main]` が組立点のファイルの外に見つかる。
  - 同じ検査で、設定の一覧に無い `static`、thread-local、task-local の宣言が見つかる。
  - 一覧にある宣言が依存（接続、クライアント、port の実装）を保持している。

## sqlx の Transaction はスコープの port の実装に閉じ、一つの業務動作を同じ Transaction に書く

application が宣言するスコープの port を、infrastructure が sqlx の `Transaction` を内側に持つ型で実装する。`sqlx::Error` と `Transaction` は実装の内側に閉じる。
port の `commit` と `abort` は、sqlx の `commit(self)`・`rollback(self)` と同じく `self` を消費させ、コミットの後にスコープを使えなくする。
業務の書き込みと、伴う記録（業務の事実、outbox の要求、冪等の記録）は、同じスコープの `Transaction` に書く。
`Connection::transaction` などの closure を受ける API は、closure の `Ok` か `Err` でコミットかロールバックかを決めるので、use-case の本体を渡さない。

- 実現する: [application-owned-transactions](../../concerns/transaction/application-owned-transactions.md)、[state-event-atomicity](../../concerns/transaction/state-event-atomicity.md)、[transactional-outbox](../../concerns/resilience/transactional-outbox.md)
- 判定:
  - application、domain、composition の型かシグネチャに sqlx の型が出ている。
  - store が begin、commit、rollback のどれかを呼んでいる。
  - 業務の書き込みと、伴う記録か outbox の要求を、別の `Transaction` か `&PgPool` で書いている。
  - use-case の本体が `Connection::transaction` などの closure の API に渡されている。

## sqlx の commit の失敗と制約違反を、エラーの種類だけでコミットの結果や競合に写さない

- `commit` の `Err` は、`sqlx::Error::Database` であることだけでは未コミットと言えない。未コミットと確かめられる場合だけ未コミットへ、それ以外は結果不明へ写す。
- 競合は、条件付きの更新の `rows_affected()` が 0 か、`DatabaseError::is_unique_violation()` かつ `DatabaseError::constraint()` が競合の検出のために名付けた制約であることで識別する。制約名を見ない一意違反は、冪等の鍵や業務上の一意の値の違反も競合にしてしまう。
- commit も rollback もされずに drop された `Transaction` は sqlx がロールバックするが、drop は完了を await できない。取り消しで中止するときは、`abort` を取り消しの外で await する。

- 実現する: [commit-outcome](../../concerns/transaction/commit-outcome.md)、[single-write-path](../../concerns/transaction/single-write-path.md)、[non-abandonable-effects](../../concerns/concurrency/non-abandonable-effects.md)
- 前提: sqlx でコミットと条件付きの更新を行う経路。DB 製品の機構（advisory lock、時刻の関数）は [postgresql](../../tools/platforms/postgresql.md) にある。
- 判定:
  - `commit().await` の `Err` を、`sqlx::Error` の種類だけで未コミットの失敗に写している。
  - 条件付きの `UPDATE` の結果の `rows_affected()` を見ずに成功を返している。
  - `is_unique_violation()` だけで競合と判定し、`constraint()` の名前を見ていない。
  - 取り消しの経路で、`Transaction` を drop するだけで中止を済ませている。

## unsafe と FFI は専用のモジュールの safe な wrapper に閉じ、各 unsafe block に // SAFETY: で前提を書く

`unsafe` と C ABI の呼び出しは、FFI を接続する専用のモジュールに閉じ、公開面には safe な型と `Result` だけを出す。FFI が返す null、エラーコード、番兵はそのモジュールで `Result` に写す。
各 unsafe block には、成り立つ前提（境界、寿命、整列、別名、スレッド）を `// SAFETY:` で書く。workspace の lint は `unsafe_code = "deny"` にし、`#[allow(unsafe_code)]` を FFI のモジュールの中の最小の item にだけ付ける。clippy の `undocumented_unsafe_blocks` と `multiple_unsafe_ops_per_block`、rustc の `unsafe_op_in_unsafe_fn` で、注記の欠落と広すぎる unsafe block を止める。
Rust から C ABI へ出る関数とコールバックは、本体を `std::panic::catch_unwind` で包み、panic をエラーの符号に変えて返す。`extern "C"` を越える panic は process を abort させ、同じ process の host ごと止める。`extern "C-unwind"` は、呼び出し側が Rust の unwind を受けられる場合にだけ使う。

- 実現する: [memory-safety-boundary](../../concerns/security/memory-safety-boundary.md)
- 前提: `unsafe` か FFI を自分のコードで使う crate。
- 判定:
  - `#[allow(unsafe_code)]` が、FFI のモジュールの外か、unsafe を含む最小の item より広い範囲（モジュール、crate root）に付いている。
  - `// SAFETY:` の無い unsafe block があるか、`undocumented_unsafe_blocks` を `#[allow]` で抑えている。
  - 公開面に raw pointer か C の型が出ているか、`pub` の safe な関数がある入力で未定義の動作になる（前提を呼び出し側に守らせている）。
  - C ABI へ出る関数かコールバックの本体が `catch_unwind` で包まれていないか、C や C# から呼ばれる関数を `extern "C-unwind"` にしている。

## FFI が渡す資源（handle、C 文字列、buffer）は Drop を実装した wrapper で解放する

- 実現する: [resource-release](../../concerns/concurrency/resource-release.md)
- 前提: FFI が解放の要る資源を渡す crate。
- 判定: FFI の資源の解放を、呼び出し側の手続きか生のハンドルのまま持ち回る形に任せている。
