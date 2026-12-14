# connection

Rust で副作用、依存、失敗、データベースのトランザクション、FFI を扱う手段を置く。
効果をどこで実行し、何を型に出すかは [norms/effects](../../norms/effects/README.md) が決める。Rust では効果のライブラリを重ねず、言語が持つ `Future`、`Result`、環境への trait bound を効果の型として使い、型に現れない効果を検査で補って [effect-system](../../norms/effects/effect-system.md) を満たす。並行と取り消しの手段は [coordination](./coordination.md) にある。

## 効果は Future、Result、環境への trait bound で表し、自前の効果の型を重ねない

非同期の効果は `async fn` が返す `Future` で表す。`Future` は poll されるまで本体を実行しないので、組んで渡しても効果は起きず、runtime が実行境界で poll して初めて起きる。想定内の失敗は `Result` で、計算が要求する依存は環境の型引数への trait bound で型に出す。自前の効果モナドや、tokio の他に実行を駆動する runtime を重ねない。
`async fn` でない関数が `Future` を返すときは、戻り型を `impl Future` か `Pin<Box<dyn Future>>` にし、本体を async block の式（`Box::pin` で包んだものを含む）だけにする。async block より前の文は呼んだ時点で実行され、遅延が崩れる。`Future` を手で実装した型は設定に列挙したものに限り、その構築では効果を起こさない。
これらの型は、同期の関数の中の時刻、乱数、入出力、panic による欠陥、future の drop による取り消しを表さない。欠陥と取り消しは次の節と [coordination](./coordination.md) で、同期の効果は disallowed_methods の節の検査で補う。

- 実現する: [effect-system](../../norms/effects/effect-system.md)
- 判定:
  - `async fn` でない関数が `Future` を返し、async block より前の文で効果を起こしている。
  - 設定に列挙していない型に `impl Future for` がある。
  - 効果の記述のために、自前のモナドか独自の実行器を作っている。

### 例

前者は呼んだ時点でファイルを読む。後者は poll されるまで読まない。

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

## 想定内の失敗は operation ごとの enum で返し、取り消しは外側の Result の Canceled で返し、欠陥は panic にする

想定内の失敗は、operation ごとに [thiserror](./thiserror.md) の enum を宣言して `Result<T, E>` で返し、`?` で伝える。
協調的な取り消しを観測して終えた処理は、取り消しを失敗の enum の variant にせず、外側の `Result` の `Err(Canceled)` で返す（`Result<Result<T, E>, Canceled>`）。外側の `?` が取り消しをそのまま上へ伝え、各層は内側の `Result` だけを扱う。future の drop による取り消しは値を返さないので、この形の外にある。
不変条件の違反は panic にし、要求の経路で `unwrap`・`expect` を使わない。domain と application は `Box<dyn Error>` や `anyhow::Error` のような型消去したエラーを返さず、型消去は binary の最上位の報告にだけ使う。

- 実現する: [typed-expected-failures](../../norms/failures/typed-expected-failures.md)、[failure-defect-cancellation](../../norms/failures/failure-defect-cancellation.md)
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

## 型で表せない前提は assert! と unreachable! で確かめ、debug_assert! は計測した費用のあるものに限る

型で表せない前提は、依る地点で `assert!` で確かめ、到達しないはずの分岐は `unreachable!` で止める。message には破れた条件と実際の値を書式で入れる。secret を持ちうる値は、封じた型（[sealed-secret-type](../../norms/secrets/sealed-secret-type.md)）のまま書式に入れ、中身を取り出して入れない。`Option` や `Result` の値に依る前提は、前の節のとおり `unwrap`・`expect` を使わず、`let ... else` か `match` で値を取り出し、外れた枝を `unreachable!` にする。
`assert!` は最適化した build でも動き、`debug_assert!` は `-C debug-assertions` を渡さない最適化した build では動かない。`debug_assert!` は、計測で費用が問題になった確かめにだけ使う。panic しうる公開の関数の `# Panics` は [conventions](./conventions.md) にある。

- 実現する: [runtime-invariant-checks](../../norms/failures/runtime-invariant-checks.md)
- 判定:
  - 製品のコードの前提の確かめが `debug_assert!` だけで、計測の根拠が無い。
  - 到達しないはずの枝が、既定の値を返すか何もせずに続けている。
  - `assert!` か `unreachable!` の message に、実際の値が無い。
  - message に、封じた型から取り出した secret の値を入れている。

## core の domain と application が呼ぶ原始効果を clippy の disallowed_methods で位置ごとに拒む

型に現れない効果（同期関数の中の時刻、乱数、ID の生成、入出力、外部通信）は、clippy.toml の `disallowed-methods` に関数ごとに列挙して検出する。
workspace の lint では `disallowed_methods = "allow"` にし、検証入口だけで `--force-warn clippy::disallowed_methods` を付けてすべての呼び出しを診断させ、診断のファイルと関数の組を位置の規則（core の domain と application では拒否、効果の殻では許可）と照合する。`--force-warn` は属性と lint level に優先するので、効果の殻で `#[allow]` を書かずに済み、core での抑止も効かない。
検査の対象は、production としてビルドする feature の組ごとの `cargo clippy --workspace --lib --bins --no-deps` が compile する item で、テストのコードは含まない。列挙に無い関数による迂回は検出できないので、レビューで補う。

- 実現する: [transitive-effect-classification](../../norms/effects/transitive-effect-classification.md)、[effects-at-boundaries](../../norms/effects/effects-at-boundaries.md)
- 判定:
  - 検証入口の `--force-warn` の診断が、core の domain か application のファイルに出ている。
  - domain の関数が `Future` を返している。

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

- 実現する: [effect-system](../../norms/effects/effect-system.md)、[composition-root](../../norms/modularity/composition-root.md)、[purpose-driven-ports](../../norms/modularity/purpose-driven-ports.md)、[stable-abstract-dependencies](../../norms/modularity/stable-abstract-dependencies.md)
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

- 実現する: [composition-root](../../norms/modularity/composition-root.md)
- 判定:
  - syn の構造検査で、runtime の構築か `block_on` か `#[tokio::main]` が組立点のファイルの外に見つかる。
  - 同じ検査で、設定の一覧に無い `static`、thread-local、task-local の宣言が見つかる。
  - 一覧にある宣言が依存（接続、クライアント、port の実装）を保持している。

## sqlx の Transaction はスコープの port の実装に閉じ、一つの業務動作を同じ Transaction に書く

application が宣言するスコープの port を、infrastructure が sqlx の `Transaction` を内側に持つ型で実装する。`sqlx::Error` と `Transaction` は実装の内側に閉じる。
port の `commit` と `abort` は、sqlx の `commit(self)`・`rollback(self)` と同じく `self` を消費させ、コミットの後にスコープを使えなくする。
業務の書き込みと、伴う記録（業務の事実、outbox の要求、冪等の記録）は、同じスコープの `Transaction` に書く。
`Connection::transaction` などの closure を受ける API は、closure の `Ok` か `Err` でコミットかロールバックかを決めるので、use-case の本体を渡さない。

- 実現する: [application-owned-transactions](../../norms/consistency/application-owned-transactions.md)、[state-event-atomicity](../../norms/consistency/state-event-atomicity.md)、[transactional-outbox](../../norms/messaging/transactional-outbox.md)
- 判定:
  - application、domain、composition の型かシグネチャに sqlx の型が出ている。
  - store が begin、commit、rollback のどれかを呼んでいる。
  - 業務の書き込みと、伴う記録か outbox の要求を、別の `Transaction` か `&PgPool` で書いている。
  - use-case の本体が `Connection::transaction` などの closure の API に渡されている。

## sqlx の commit の失敗と制約違反を、エラーの種類だけでコミットの結果や競合に写さない

- `commit` の `Err` は、`sqlx::Error::Database` であることだけでは未コミットと言えない。未コミットと確かめられる場合だけ未コミットへ、それ以外は結果不明へ写す。
- 競合は、条件付きの更新の `rows_affected()` が 0 か、`DatabaseError::is_unique_violation()` かつ `DatabaseError::constraint()` が競合の検出のために名付けた制約であることで識別する。制約名を見ない一意違反は、冪等の鍵や業務上の一意の値の違反も競合にしてしまう。
- commit も rollback もされずに drop された `Transaction` は sqlx がロールバックするが、drop は完了を await できない。取り消しで中止するときは、`abort` を取り消しの外で await する。

- 実現する: [commit-outcome](../../norms/consistency/commit-outcome.md)、[single-write-path](../../norms/consistency/single-write-path.md)、[non-abandonable-effects](../../norms/concurrency/non-abandonable-effects.md)
- 前提: sqlx でコミットと条件付きの更新を行う経路。DB 製品の機構（advisory lock、時刻の関数）は [postgresql](../../tools/platforms/postgresql.md) にある。
- 判定:
  - `commit().await` の `Err` を、`sqlx::Error` の種類だけで未コミットの失敗に写している。
  - 条件付きの `UPDATE` の結果の `rows_affected()` を見ずに成功を返している。
  - `is_unique_violation()` だけで競合と判定し、`constraint()` の名前を見ていない。
  - 取り消しの経路で、`Transaction` を drop するだけで中止を済ませている。

## apalis の handler は、業務の結果と処理済みの記録を同じ Transaction に書き、鍵は job の識別子でなく意図の識別子にする

handler は、意図の識別子（event の識別子と消費の契約の範囲、業務の同一性）を鍵にした処理済みの記録を、業務の結果と同じ sqlx の `Transaction` に挿入する。push で指定しない task の識別子は push ごとに振られ、上流が同じ意図を再び push すると別の値になるので鍵にしない。
業務の事実から導く予約と push には、意図の識別子を `idempotency_key` に付ける。
実行をまたぐ再実行の回数は retry の層と job の表が数え、port の層の再試行の回数はその内訳として数える。

- 実現する: [durable-inbox](../../norms/idempotency/durable-inbox.md)、[idempotent-operations](../../norms/idempotency/idempotent-operations.md)、[retry-budget](../../norms/resilience/retry-budget.md)
- 判定:
  - 処理済みの記録の鍵が、push ごとに振られる apalis の task の識別子になっている。
  - 同じ業務の事実から導く予約を、`idempotency_key` を付けずに push している。
  - 処理済みの記録を、業務の結果と別の `Transaction` か、結果の後に書いている。
  - retry の層と port の層の再試行が、全体の上限の外でそれぞれ独立に数えている。
## 重複の判定は、一意制約への INSERT ... ON CONFLICT DO NOTHING の rows_affected で行う

適用済みの記録は、`INSERT ... ON CONFLICT DO NOTHING` を業務の書き込みと同じ `Transaction` で実行し、`rows_affected()` が 0 なら重複として初回の結果を返す。

- 実現する: [idempotent-operations](../../norms/idempotency/idempotent-operations.md)
- 判定:
  - `SELECT` で記録の有無を確かめてから `INSERT` する、二つの文で重複を判定している。
  - 重複を一意違反の `Err` として呼び出し側へ失敗で返している。

## tenant は repository の引数で受け、すべての query! の条件に含める

repository の関数は、検証した資格情報から作った tenant の型を引数に取り、`query!`・`query_as!` の `WHERE` と一意制約に含める。tenant を省ける関数を作らない。

- 実現する: [tenant-isolation](../../norms/tenancy/tenant-isolation.md)
- 判定:
  - tenant を持つ表への `query!` に、tenant の条件が無い。
  - repository の関数が tenant を引数に取らず、内側で別の値から決めている。
## 同じ DB に適用する migration の集合ごとに、適用履歴の表を分ける

アプリの集合と、[apalis](./apalis.md) などの依存が公開する集合を同じ DB に適用するときは、集合ごとに適用履歴の表を分ける。sqlx の migrator は、自分の source に無い適用済みの版（`VersionMissing`）と、同じ版で checksum の違う SQL を拒否するので、集合を一つの表に混ぜると片方の適用が止まる。
同じ集合に CLI とライブラリ（`migrate!`）の両方を使うときは、source、履歴の表、設定を揃える。適用は配備の task から行い、source と設定も配備の成果物として届ける。

- 実現する: [migration-applier](../../norms/migration/migration-applier.md)
- 判定:
  - 依存の公開する集合とアプリの集合が、同じ `_sqlx_migrations` の表に記録されている。
  - 衝突を消すために、`ignore_missing` を有効にしているか、依存の migration を改番して自分の集合へ混ぜているか、適用済みの版か checksum を書き換えている。
  - 履歴を移すために、空の履歴の表へ切り替えている（適用済みの SQL が再実行される）。

## unsafe と FFI は専用のモジュールの safe な wrapper に閉じ、各 unsafe block に // SAFETY: で前提を書く

`unsafe` と C ABI の呼び出しは、FFI を接続する専用のモジュールに閉じ、公開面には safe な型と `Result` だけを出す。FFI が返す null、エラーコード、番兵はそのモジュールで `Result` に写す。
各 unsafe block には、成り立つ前提（境界、寿命、整列、別名、スレッド）を `// SAFETY:` で書く。workspace の lint は `unsafe_code = "deny"` にし、`#[allow(unsafe_code)]` を FFI のモジュールの中の最小の item にだけ付ける。clippy の `undocumented_unsafe_blocks` と `multiple_unsafe_ops_per_block`、rustc の `unsafe_op_in_unsafe_fn` で、注記の欠落と広すぎる unsafe block を止める。
Rust から C ABI へ出る関数とコールバックは、本体を `std::panic::catch_unwind` で包み、panic をエラーの符号に変えて返す。`extern "C"` を越える panic は process を abort させ、同じ process の host ごと止める。`extern "C-unwind"` は、呼び出し側が Rust の unwind を受けられる場合にだけ使う。

- 実現する: [memory-safety-boundary](../../norms/security/memory-safety-boundary.md)
- 前提: `unsafe` か FFI を自分のコードで使う crate。
- 判定:
  - `#[allow(unsafe_code)]` が、FFI のモジュールの外か、unsafe を含む最小の item より広い範囲（モジュール、crate root）に付いている。
  - `// SAFETY:` の無い unsafe block があるか、`undocumented_unsafe_blocks` を `#[allow]` で抑えている。
  - 公開面に raw pointer か C の型が出ているか、`pub` の safe な関数がある入力で未定義の動作になる（前提を呼び出し側に守らせている）。
  - C ABI へ出る関数かコールバックの本体が `catch_unwind` で包まれていないか、C や C# から呼ばれる関数を `extern "C-unwind"` にしている。

## FFI が渡す資源（handle、C 文字列、buffer）は Drop を実装した wrapper で解放する

- 実現する: [resource-release](../../norms/concurrency/resource-release.md)
- 前提: FFI が解放の要る資源を渡す crate。
- 判定: FFI の資源の解放を、呼び出し側の手続きか生のハンドルのまま持ち回る形に任せている。
