# coordination

Rust で非同期、並行、取り消し、期限、資源の解放を扱う手段を置く。
寿命、合流、取り消し、期限、終了、資源の解放の意味は [norms/concurrency](../../norms/concurrency/README.md) が決める。ここには Tokio と tokio-util での形と、規範が破れる兆候だけを書く。

## 非同期の runtime は Tokio 一つにする

workspace の非同期の runtime を [Tokio](./tokio.md) に固定する。runtime が混在すると、別の runtime の上で poll された future が panic するか進まない。

- 実現する: [delegate-to-language-async](../../norms/concurrency/delegate-to-language-async.md)
- 判定: Cargo の依存の木に、Tokio 以外の executor（async-std、smol など）がある。

## spawn した子は所有者の JoinSet に入れ、join_next で回収し切る

spawn する子は所有者の `JoinSet` に登録し、`join_next` が `None` を返すまで回収する。失敗、取り消し、`JoinError` のどの経路でも、所有者の `CancellationToken` で兄弟へ取り消しを伝えてから回収を続け、業務の結果、取り消し、panic（`JoinError::is_panic`）を分けて持ち、組の終了を [single-termination](../../norms/concurrency/single-termination.md) の順で決める。
同じ task の中の固定数の分岐は、失敗を共有の token へ通知して `join!` ですべての終了を待つ。所有者自身の future も、host の停止経路で完了まで await する。
`JoinSet::spawn` と `tokio::spawn` に渡す future は `Send + 'static` を要する。子は所有者の stack より長く生きうるうえ、multi-thread の runtime では await のたびに別のスレッドへ移りうるからである。そこで子へは借用でなく所有した値か `Arc` を move し、`!Send` な値（`Rc`、`RefCell` の借用、`std::sync::MutexGuard` など）を await の向こうへ持ち越さない。所有者の中で直接 await するか `join!` で待つ future にはこの制約が無いので、借用で済む処理を spawn に変えるときにだけ所有と `Send` の形へ直す。`!Send` を避けられない処理を並行にするなら、`LocalSet` の上で `JoinSet::spawn_local` を使う。

- 実現する: [structured-concurrency](../../norms/concurrency/structured-concurrency.md)、[single-termination](../../norms/concurrency/single-termination.md)
- 判定:
  - `tokio::spawn` の `JoinHandle` を捨てているか、要求か host の長寿命の所有者の `JoinSet` に入れていない。
  - すべての子の結果か非同期の後始末を待つべき終了経路で、`JoinSet::shutdown`、`abort_all` の後の drop、`try_join!` を使っている。
  - 所有者の future を、timeout、`select!`、abort で drop している。
  - spawn に渡す future の `'static` を、`Box::leak` などで値を leak して満たしている。

## 取り消しの token と期限は、入口より内側のすべての async API へ引数で渡す

入口より内側の async API は、`CancellationToken`（[tokio-util](./tokio-util.md)）と期限を個別の引数で受け、下流へ渡す。同期の純粋な domain の関数は受けない。
期限と token は、認証主体や業務入力と一つの context の型にまとめない。まとめると、domain へ実行の metadata が入る。
呼び出しごとの上限（[dependency-call-control](../../norms/resilience/dependency-call-control.md)）は、受け取った token と同時に待ち、受け取った期限より延ばさない。

- 実現する: [cooperative-cancellation](../../norms/concurrency/cooperative-cancellation.md)
- 判定:
  - 入口より内側の async API が token か期限を受けず、下流へ渡していない。
  - 下流の hop が、受け取った期限より遅い timeout を作っている。
  - `token.is_cancelled()` の後か `cancelled()` の分岐の中で、再試行か新しい I/O を始めている。

## コミット、送信、後始末の future は、取り消しの select! や timeout で drop せずに完了まで待つ

`tokio::time::timeout(d, fut)`、`select!` の他の分岐、`CancellationToken::run_until_cancelled` は、負けた future を drop する。コミット、外部への送信、補償、後始末の future はこれらに渡さない。
取り消しを伝える必要がある処理は、future を `pin!` して `&mut` だけを `timeout` か `select!` に渡し、期限か取り消しの成立後に子の token を cancel して、同じ future を完了まで await する。
合図を観測しない同期の処理は `spawn_blocking` に出し、所有者が `JoinHandle` を完了まで await する。開始した blocking task は abort でも `Runtime::shutdown_timeout` でも止まらない。

- 実現する: [non-abandonable-effects](../../norms/concurrency/non-abandonable-effects.md)
- 判定:
  - `commit()`、送信、補償の future を、`timeout`、`select!`、`run_until_cancelled` に所有権ごと渡している。
  - `spawn_blocking` の `JoinHandle` を捨てるか、取り消しの後に await せずに終了を返している。
  - 非同期の後始末を `Drop` の中の spawn か、所有者の無い task に置いている。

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

## 期限は入口で一度作る絶対時刻で渡し、超過は timeout を作った所有者だけが判定する

期限は request、メッセージ、job を受ける入口で一度だけ絶対時刻（`Deadline` など）として作り、Tokio の `timeout` を作るのはその所有者だけにする。
`CancellationToken` は取り消しの原因を持たないので、中断の原因は、上限を設けた側が自身の状態（親の token の `is_cancelled()` と、自身の timeout が成立したか）で判定する。完了と取り消しの順序が意味を持つ `select!` には `biased;` を書く。
reqwest や OS の timeout が返す `Err` は通信の失敗であり、自身の時間上限の超過として扱わない。

- 実現する: [deadline-propagation](../../norms/concurrency/deadline-propagation.md)、[single-termination](../../norms/concurrency/single-termination.md)
- 判定:
  - 入口の所有者の外で、期限から `tokio::time::timeout` を作っているか、内側の hop が相対の timeout を引き直している。
  - token が取り消されたことだけを根拠に、期限の超過と報告している。
  - 完了と取り消しを `biased;` の無い `select!` で競わせ、完了した結果を取り消しに書き換えうる。

## spawn_blocking は permit を取る共通 wrapper からだけ呼ぶ

`spawn_blocking` は、`Semaphore` の permit を取ってから起動する一つの共通 wrapper からだけ呼ぶ。permit 待ちは取り消しを先頭に置いた `biased` の `select!` で競わせ、permit を取った後にも token を確かめてから起動する。長い処理は取り消しを確かめる短い chunk か、別の process に分ける。
非同期の task の中で同期の入出力を直接呼ばない。

- 実現する: [isolate-blocking-work](../../norms/concurrency/isolate-blocking-work.md)、[bounded-concurrency-backpressure](../../norms/resilience/bounded-concurrency-backpressure.md)
- 前提: 同期の入出力か CPU を占める処理を、非同期のコードから呼ぶ。
- 判定:
  - [connection](./connection.md) の `--force-warn` の照合で、共通 wrapper のファイルの外に `spawn_blocking` の呼び出しが見つかる。
  - 共通 wrapper の同時実行数が permit 数を超える。

## 需要を並行して処理する task は、起動の前に Semaphore の permit を取る

permit は `tokio::sync::Semaphore` で取り、permit 待ちは token の取り消しと `biased` の `select!` で競わせ、取り消しを先に選ぶ。共有状態を単一で所有する owner task は需要を処理しないので、permit の対象にしない。

- 実現する: [bounded-concurrency-backpressure](../../norms/resilience/bounded-concurrency-backpressure.md)
- 前提: 外部の需要に応じて task を起動する。apalis の worker の handler は次の節による。
- 判定: 需要ごとに spawn する経路が、permit を取らずに task を起動している。

## apalis の worker は、並行度を concurrency の層で、停止を Monitor で所有させる

[apalis](./apalis.md) の worker は handler の future を自身で保持して poll するので、handler の寿命と合流は worker と `Monitor` が担い、handler ごとにプロジェクトの `JoinSet` へ登録しない。上限のための `JoinSet` と `Semaphore` を handler の外側に重ねない。
並行度は worker の `concurrency` の層で上限を置き、backend が一度に取り出す件数をその上限以下にする。handler の本体の panic は、再試行しない終了（行き止まり）へ送る。
`Monitor` の run future は host の長寿命の所有者が持ち、停止経路で shutdown を要求してから完了まで await する。handler が自身の中で始める子は、handler を所有者として前の節による。

- 実現する: [structured-concurrency](../../norms/concurrency/structured-concurrency.md)、[bounded-concurrency-backpressure](../../norms/resilience/bounded-concurrency-backpressure.md)、[dead-letter-exit](../../norms/messaging/dead-letter-exit.md)
- 判定:
  - worker に `concurrency` の層が無く、handler の同時実行数に上限が無い。
  - panic した job が再試行されるか、実行中の印のまま残る。
  - `Monitor` の `shutdown_timeout` の成立を、停止の完了として扱っている。

## 可変の共有状態は bounded な mpsc を受ける単一の task に閉じる

状態を一つの owner task に所有させ、更新を bounded な `tokio::sync::mpsc` で受ける。読み出しだけの共有は `Arc` の不変な値でよい。

- 実現する: [no-shared-mutable-state](../../norms/concurrency/no-shared-mutable-state.md)
- 前提: 複数の task から更新される状態。
- 判定:
  - 同じ状態を、channel と lock の両方の経路から更新している。
  - 状態の更新に `unbounded_channel` を使っている。

## 同期に解放できる資源は Drop に結び付け、await が要る後始末は所有者の終了処理で await する

同期に解放できる資源は `Drop` に結び付ける。`Drop` は await できず、子の task の終了も待たないので、非同期の close、flush、protocol の終了は、資源の寿命を持つ所有者の明示的な終了処理で await する。子の panic で future が破棄されても後始末を実行できるよう、資源と終了処理の責任を子より長く生きる所有者に残す。
process の強制終了と `panic = "abort"` では destructor が走らないので、回復は [crash-tolerance](../../norms/lifecycle/crash-tolerance.md) による。

- 実現する: [resource-release](../../norms/concurrency/resource-release.md)
- 判定:
  - 外部資源の生ハンドルを、`Drop` を実装しない型のまま持ち回っている。
  - 子の合流より前に、子が使う資源を drop している。
  - 取り消しか子の panic の後に、所有者の非同期の後始末が完了しないまま終了が返るか、元の終了と後始末の失敗の片方が失われる。
