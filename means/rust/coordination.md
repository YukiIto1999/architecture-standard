# coordination

Rust で非同期、並行、キャンセル、期限、リソースの解放を扱う手段を置く。
寿命、待ち合わせ（join）、キャンセル、期限、終了、リソースの解放の意味は [concerns/concurrency](../../concerns/concurrency/README.md) が決める。ここには Tokio と tokio-util での書き方と、規範が破られている兆候だけを書く。

## 非同期のランタイムは Tokio 一つにする

ワークスペースの非同期のランタイムを [Tokio](./tokio.md) に固定する。ランタイムが混在すると、別のランタイムの上でポーリングされた `Future` がパニックするか、進まなくなる。

- 実現する: [delegate-to-language-async](../../concerns/concurrency/delegate-to-language-async.md)
- 判定: Cargo の依存関係ツリーに、Tokio 以外のエグゼキューター（async-std、smol など）がある。

## `spawn` した子は所有者の JoinSet に入れ、`join_next` ですべて待ち合わせる

`spawn` する子は所有者の `JoinSet` に登録し、`join_next` が `None` を返すまで待ち合わせる。失敗、キャンセル、`JoinError` のどの経路でも、所有者の `CancellationToken` で兄弟へキャンセルを伝えてから待ち合わせを続ける。業務の結果、キャンセル、パニック（`JoinError::is_panic`）は区別して保持し、タスクグループの終了を [single-termination](../../concerns/concurrency/single-termination.md) の順で決める。
同じタスクの中で固定数に分岐する処理は、失敗を共有のトークンへ通知し、`join!` ですべての終了を待つ。所有者自身の `Future` も、host の停止経路で完了まで `await` する。
`JoinSet::spawn` と `tokio::spawn` に渡す `Future` には `Send + 'static` が必要である。子は所有者のスタックより長く生きることがあり、マルチスレッドのランタイムでは `await` のたびに別のスレッドへ移ることもあるからである。そこで子へは借用ではなく、所有した値か `Arc` をムーブし、`!Send` な値（`Rc`、`RefCell` の借用、`std::sync::MutexGuard` など）を `await` をまたいで保持しない。所有者の中で直接 `await` する `Future` や `join!` で待つ `Future` にはこの制約が無い。借用で済む処理を `spawn` に変えるときにだけ、所有と `Send` を満たす形へ直す。`!Send` を避けられない処理を並行にするなら、`LocalSet` の上で `JoinSet::spawn_local` を使う。

- 実現する: [structured-concurrency](../../concerns/concurrency/structured-concurrency.md)、[single-termination](../../concerns/concurrency/single-termination.md)
- 判定:
  - `tokio::spawn` の `JoinHandle` を捨てているか、要求または host の長寿命の所有者が持つ `JoinSet` に入れていない。
  - すべての子の結果か非同期の後始末を待つべき終了経路で、`JoinSet::shutdown`、`abort_all` の後のドロップ、`try_join!` を使っている。
  - 所有者の `Future` を、タイムアウト、`select!`、`abort` でドロップしている。
  - `spawn` に渡す `Future` の `'static` を、`Box::leak` などで値をリークして満たしている。

## キャンセルのトークンと期限は、エントリポイントより内側のすべての非同期の API へ引数で渡す

エントリポイントより内側の非同期の API は、`CancellationToken`（[tokio-util](./tokio-util.md)）と期限を個別の引数で受け取り、下流へ渡す。同期の純粋な domain の関数は受け取らない。
期限とトークンは、認証主体や業務入力と一緒に一つのコンテキスト型へまとめない。まとめると、domain に実行のメタデータが入り込む。
呼び出しごとの上限（[dependency-call-control](../../concerns/resilience/dependency-call-control.md)）は、受け取ったトークンと同時に待ち、受け取った期限より延ばさない。

- 実現する: [cooperative-cancellation](../../concerns/concurrency/cooperative-cancellation.md)
- 判定:
  - エントリポイントより内側の非同期の API がトークンか期限を受け取らず、下流へ渡していない。
  - 下流のホップが、受け取った期限より遅いタイムアウトを作っている。
  - `token.is_cancelled()` の後、または `cancelled()` の分岐の中で、再試行や新しい I/O を始めている。

## コミット、送信、後始末の `Future` は、キャンセルのための `select!` やタイムアウトでドロップせず、完了まで待つ

`tokio::time::timeout(d, fut)`、`select!` の他の分岐、`CancellationToken::run_until_cancelled` は、負けた `Future` をドロップする。コミット、外部への送信、補償、後始末の `Future` はこれらに渡さない。
キャンセルを伝える必要がある処理では、`Future` を `pin!` して `&mut` だけを `timeout` か `select!` に渡す。期限切れかキャンセルが成立したら子のトークンをキャンセルし、同じ `Future` を完了まで `await` する。
シグナルを観測しない同期の処理は `spawn_blocking` で実行し、所有者が `JoinHandle` を完了まで `await` する。開始したブロッキングタスクは、`abort` でも `Runtime::shutdown_timeout` でも止まらない。

- 実現する: [non-abandonable-effects](../../concerns/concurrency/non-abandonable-effects.md)
- 判定:
  - `commit()`、送信、補償の `Future` を、`timeout`、`select!`、`run_until_cancelled` に所有権ごと渡している。
  - `spawn_blocking` の `JoinHandle` を捨てているか、キャンセルの後に `await` せずに終了を返している。
  - 非同期の後始末を `Drop` の中の `spawn` か、所有者の無いタスクに置いている。

### 例

```rust
tokio::select! {
    _ = token.cancelled() => return Err(Canceled),
    result = scope.commit() => result,
}
```

```rust
let mut work = pin!(handle(child.clone(), deadline));
let exit = match timeout(deadline.remaining(clock.now()), &mut work).await {
    Ok(exit) => exit,
    Err(_) => {
        child.cancel();
        work.await
    }
};
```

## 期限はエントリポイントで一度作る絶対時刻で渡し、超過はタイムアウトを作った所有者だけが判定する

期限はリクエスト、メッセージ、ジョブを受け取るエントリポイントで一度だけ絶対時刻（`Deadline` など）として作り、Tokio の `timeout` を作るのはその所有者だけにする。
`CancellationToken` はキャンセルの原因を保持しない。そのため中断の原因は、上限を設けた側が自身の状態（親のトークンの `is_cancelled()` と、自身のタイムアウトが成立したか）で判定する。完了とキャンセルの順序が意味を持つ `select!` には `biased;` を書く。
reqwest や OS のタイムアウトが返す `Err` は通信の失敗であり、自身の時間上限の超過として扱わない。

- 実現する: [deadline-propagation](../../concerns/concurrency/deadline-propagation.md)、[single-termination](../../concerns/concurrency/single-termination.md)
- 判定:
  - エントリポイントの所有者以外が期限から `tokio::time::timeout` を作っているか、内側のホップが相対のタイムアウトを作り直している。
  - トークンがキャンセルされたことだけを根拠に、期限の超過と報告している。
  - 完了とキャンセルを `biased;` の無い `select!` で競わせており、完了した結果がキャンセルに書き換えられうる。

## `spawn_blocking` はパーミットを取る共通ラッパーからだけ呼ぶ

`spawn_blocking` は、`Semaphore` のパーミットを取ってから起動する一つの共通ラッパーからだけ呼ぶ。パーミット待ちはキャンセルを先頭に置いた `biased` の `select!` で競わせ、パーミットを取った後にもトークンを確かめてから起動する。長い処理は、キャンセルを確かめる短いチャンクに分けるか、別のプロセスに分ける。
非同期のタスクの中で同期の入出力を直接呼ばない。

- 実現する: [isolate-blocking-work](../../concerns/concurrency/isolate-blocking-work.md)、[bounded-concurrency-backpressure](../../concerns/resilience/bounded-concurrency-backpressure.md)
- 前提: 同期の入出力か CPU を占める処理を、非同期のコードから呼ぶ。
- 判定:
  - [connection](./connection.md) の `--force-warn` の照合で、共通ラッパーのファイルの外に `spawn_blocking` の呼び出しが見つかる。
  - 共通ラッパーの同時実行数がパーミット数を超える。

## 外部からの要求を並行して処理するタスクは、起動の前に Semaphore のパーミットを取る

パーミットは `tokio::sync::Semaphore` で取る。パーミット待ちはトークンのキャンセルと `biased` の `select!` で競わせ、キャンセルを先に選ぶ。共有状態を単独で所有するタスクは外部からの要求を処理しないので、パーミットの対象にしない。

- 実現する: [bounded-concurrency-backpressure](../../concerns/resilience/bounded-concurrency-backpressure.md)
- 前提: 外部からの要求に応じてタスクを起動する。apalis の worker のハンドラーは次の節に従う。
- 判定: 要求ごとに `spawn` する経路が、パーミットを取らずにタスクを起動している。

## apalis の worker では、並行度を `concurrency` のレイヤーに、停止を `Monitor` に所有させる

[apalis](./apalis.md) の worker はハンドラーの `Future` を自身で保持してポーリングする。そのため、ハンドラーの寿命と待ち合わせは worker と `Monitor` が担い、ハンドラーごとにプロジェクトの `JoinSet` へ登録しない。上限のための `JoinSet` と `Semaphore` をハンドラーの外側に重ねない。
並行度の上限は worker の `concurrency` のレイヤーで設け、バックエンドが一度に取り出す件数をその上限以下にする。ハンドラーの本体でパニックが起きたら、再試行しない終了（デッドレターキュー）へ送る。
`Monitor::run` が返す `Future` は host の長寿命の所有者が保持し、停止経路でシャットダウンを要求してから完了まで `await` する。ハンドラーが自身の中で始める子については、ハンドラーを所有者として前の節に従う。

- 実現する: [structured-concurrency](../../concerns/concurrency/structured-concurrency.md)、[bounded-concurrency-backpressure](../../concerns/resilience/bounded-concurrency-backpressure.md)、[dead-letter-exit](../../concerns/messaging/dead-letter-exit.md)
- 判定:
  - worker に `concurrency` のレイヤーが無く、ハンドラーの同時実行数に上限が無い。
  - パニックしたジョブが再試行されるか、実行中のフラグが立ったまま残る。
  - `Monitor` の `shutdown_timeout` の成立を、停止の完了として扱っている。

## 可変の共有状態は、容量に上限のある `mpsc` で更新を受ける単一のタスクに閉じ込める

状態を一つのタスクに所有させ、更新を容量に上限のある `tokio::sync::mpsc` で受け取る。読み出しだけの共有なら `Arc` で包んだ不変な値でよい。

- 実現する: [no-shared-mutable-state](../../concerns/concurrency/no-shared-mutable-state.md)
- 前提: 複数のタスクから更新される状態。
- 判定:
  - 同じ状態を、チャネルとロックの両方の経路から更新している。
  - 状態の更新に `unbounded_channel` を使っている。

## 同期的に解放できるリソースは Drop に結び付け、`await` が必要な後始末は所有者の終了処理で `await` する

同期的に解放できるリソースは `Drop` に結び付ける。`Drop` は `await` できず、子のタスクの終了も待たない。そのため非同期のクローズ、フラッシュ、プロトコルの終了は、リソースの寿命を管理する所有者の明示的な終了処理で `await` する。子のパニックで `Future` が破棄されても後始末を実行できるよう、リソースと終了処理の責任は子より長く生きる所有者に残す。
プロセスの強制終了と `panic = "abort"` ではデストラクターが実行されないので、回復は [crash-tolerance](../../concerns/lifecycle/crash-tolerance.md) に従う。

- 実現する: [resource-release](../../concerns/concurrency/resource-release.md)
- 判定:
  - 外部リソースの生ハンドルを、`Drop` を実装しない型のまま受け渡している。
  - 子を待ち合わせる前に、子が使うリソースをドロップしている。
  - キャンセルか子のパニックの後に、所有者の非同期の後始末が完了しないまま終了が返るか、元の終了と後始末の失敗のどちらかが失われる。
