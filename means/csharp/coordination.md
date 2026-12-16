# coordination

非同期、並行、キャンセル、期限、リソースの解放を C# の機構で実現する。キャンセル、期限、待ち合わせ（join）、終了の意味は [concurrency](../../concerns/concurrency/README.md) の規範が定め、ここには Task、CancellationToken、[EffectSystem](./effectsystem.md) の `Deadline` での実現の形と、そこで規範が破れる兆候だけを書く。

## domain は同期の関数に保ち、host が公開する非同期 API は Task を返す

`ValueTask` は一度だけ `await` される内部の経路（EffectSystem の内部と、その API が要求するデリゲート）に限る。

- 実現する: [effects-at-boundaries](../../principles/effects/effects-at-boundaries.md)、[delegate-to-language-async](../../concerns/concurrency/delegate-to-language-async.md)、[consistent-patterns](../../principles/code/consistent-patterns.md)
- 判定:
  - domain の関数が `Task` を返す。
  - `async void` がある（フレームワークが要求するイベントハンドラーを除く）。
  - 公開 API が `ValueTask` を返している。

## キャンセルは CancellationToken を末尾の引数で受けて下流へ渡し、外部への副作用の前に確かめる

要求のエントリポイント（リクエスト、メッセージ、ジョブを受ける境界）より内側の非同期 API が対象で、引数は省略できないものにする。同期の純粋な関数はトークンを受けない。`Deadline` とトークンは、認証主体や業務入力と一つのコンテキストの型にまとめず、個別の引数で渡す（[unified-request-context](../../concerns/observability/unified-request-context.md)）。

- 実現する: [cooperative-cancellation](../../concerns/concurrency/cooperative-cancellation.md)
- 判定:
  - トークンを受ける API にトークンを渡していない（CA2016 が検出する）。`CancellationToken cancellationToken = default` の省略可能な引数がある。
  - キャンセルを確かめずに、新しい I/O か書き込みを始める経路がある。
  - `OperationCanceledException` を捕まえて再試行している（再試行のレイヤーの設定でキャンセルを除いていない場合を含む）。

## 期限はエントリポイントで一度だけ Deadline として作り、内側でタイムアウトを作らない

リクエスト、メッセージ、ジョブのエントリポイントで、明示した `TimeProvider` から `Deadline.FromBudget` で一度だけ作り、同じ値を下流へ渡す。Effect を実行するエントリポイントでは `EffectRuntime.Run` が期限の通知と原因の判定を所有するので、host は `Deadline` を渡すだけで、期限用の `CancellationTokenSource` を作らない。Effect を使わないエントリポイントでは、エントリポイントが期限用の `CancellationTokenSource` を一つだけ所有して親のトークンと連結し、どちらが発火したかを自分で記録する。

- 実現する: [deadline-propagation](../../concerns/concurrency/deadline-propagation.md)、[single-termination](../../concerns/concurrency/single-termination.md)
- 前提: 期限が設定されたリクエスト、メッセージ、ジョブのエントリポイントと、その内側の非同期 API。
- 判定:
  - 内側で `Deadline.Remaining` や `At` から `CancelAfter`、`WaitAsync`、`Task.Delay`、タイマーの遅延を作っている、または受け取った `Deadline` を作り直している（EFFSYS014 と EFFSYS015 が検出する）。
  - 連結したトークンがキャンセルされたことだけから、原因を期限の超過と判定している。
  - 処理が値を返した後に観測したキャンセルや期限の超過で、その結果を書き換えている。.NET の協調的キャンセルでは、シグナルの後も処理が正常に完了して値を返すことがある。

## 呼び出しごとの上限は adapter が設け、呼び出し側のキャンセル、自分の上限、それ以外の順に原因を決める

依存先の呼び出しの上限は、adapter が `Deadline` から導かない自分の `CancellationTokenSource` で設け、受け取ったトークンと連結するか、`HttpClient.Timeout` を使う。`OperationCanceledException` を受けたら、受け取ったトークンがキャンセルされていればキャンセルのまま通す。そうでなく自分の上限が発火していれば上限超過の失敗に、どちらでもなければ通信の不成立の失敗にする（どちらにも帰属しない中断の扱いは [single-termination](../../concerns/concurrency/single-termination.md) による）。`HttpClient.Timeout` の発火は、`TaskCanceledException` の `InnerException` が `TimeoutException` であることで見分ける。

- 実現する: [dependency-call-control](../../concerns/resilience/dependency-call-control.md)、[deadline-propagation](../../concerns/concurrency/deadline-propagation.md)
- 前提: 外部の依存先を呼ぶ adapter が、要求の期限より短い上限を設ける場合。
- 判定:
  - 呼び出し側のトークンがキャンセルされていないことだけから、上限超過と推測している。
  - `HttpClient.Timeout` の発火を、呼び出し側のキャンセルとして返している。

### 例

```csharp
catch (OperationCanceledException exception) when (!cancellationToken.IsCancellationRequested)
{
    return Result.Failed<SendFailure>(
        limitExpired()
            ? new SendFailure.TimeLimitExceeded(CallLimit)
            : new SendFailure.CommunicationFailed(exception));
}
```

`limitExpired` は、adapter の上限の通知を所有する側が記録した発火の状態を返す。

## 開始した Task を所有者が保持し、Task.WhenAll ですべてを待ち合わせてからリソースを解放する

タスクグループの所有者が開始したすべての `Task` を保持する。失敗を `Task.WhenAny` で順に検知したら兄弟のタスクをキャンセルし、`finally` で `Task.WhenAll` を `await` してすべてを待ち合わせてから、子が使う `CancellationTokenSource` とリソースを解放する。待ち合わせた各 `Task` の結果と `Exception.InnerExceptions` から、タスクグループの終了を決める。常駐する処理は host の長寿命の所有者が保持し、停止時に同じ待ち合わせを行う。

- 実現する: [structured-concurrency](../../concerns/concurrency/structured-concurrency.md)、[single-termination](../../concerns/concurrency/single-termination.md)
- 前提: 複数の `Task` を並行に開始する処理と、host と同じ寿命で常駐する処理。
- 判定:
  - 開始した `Task` を誰も保持していない（`_ = DoAsync()` などで捨てている）。
  - 失敗の早期検知を `Task.WhenAll` に頼っている、または `Task<T>` が返した業務の失敗を見ずに例外だけを見ている。
  - `await Task.WhenAll(...)` がスローした一つの例外だけを扱い、他の失敗を捨てている。
  - `CancellationTokenSource.Cancel()` の例外で待ち合わせを飛ばしている。
  - 子の完了を待たずに `CancellationTokenSource.Dispose` を呼んでいる、または外部のトークンへの登録を `CancellationTokenRegistration.Dispose` で外す前に解放している。

## 並行の数に上限を置き、パーミットを取ってからジョブを開始する

一括の処理は `Parallel.ForEachAsync` の `MaxDegreeOfParallelism` で、個別のジョブは `SemaphoreSlim` で制限し、パーミットは `finally` で解放する。

- 実現する: [bounded-concurrency-backpressure](../../concerns/resilience/bounded-concurrency-backpressure.md)
- 判定: パーミットの取得より先にジョブの `Task` を作っている。

## 非同期の経路は `await` でつなぎ、同期的に待たない

`.Result`、`.Wait()`、`GetAwaiter().GetResult()` を [banned-api-analyzers](./banned-api-analyzers.md) で禁止する。

- 実現する: [delegate-to-language-async](../../concerns/concurrency/delegate-to-language-async.md)、[isolate-blocking-work](../../concerns/concurrency/isolate-blocking-work.md)
- 判定: 非同期の経路に、禁止した待機の呼び出しがある。

## コミット、送信、補償、後始末は CancellationToken.None で完了させ、シグナルを観測しない処理は終わるまで所有する

`CommitAsync`、外部への送信、補償、後始末は、要求のトークンでなく `CancellationToken.None` で呼んで完了させ、結果を観測してから終了を決める。`AcquireRelease` の解放と `DisposeAsync` もトークンを受けない。シグナルを観測しない同期の処理（`Task.Run` に出したブロッキングの I/O など）は、トークンを渡しても止まったとはみなさない。所有者が完了を待つか、停止を管理できるプロセスへ隔離する。

- 実現する: [non-abandonable-effects](../../concerns/concurrency/non-abandonable-effects.md)
- 判定:
  - `CommitAsync` や送信、補償、後始末に要求の `CancellationToken` を渡し、途中で中断させうる。
  - `Task.Run` に渡したトークンや `WaitAsync` のタイムアウトで、開始済みの同期の処理が止まったとみなしている。
  - 待ちを打ち切った送信やコミットを、キャンセルか失敗として返している。

## 共有する可変状態は、プロデューサーとコンシューマーの関係では容量に上限のある Channel の一つのコンシューマーに閉じ込める

プロデューサーとコンシューマーの関係がある場合の既定は、容量に上限のある `System.Threading.Channels` で両者を結び、可変の状態をチャネルを読む一つのコンシューマーに閉じ込めることである。単一の値の更新は `Interlocked`、読み取りの多い設定は不変のスナップショットの差し替え、短いクリティカルセクションは `lock` で足りる。

- 実現する: [no-shared-mutable-state](../../concerns/concurrency/no-shared-mutable-state.md)
- 判定: 複数の実行が同期なしで同じ可変のフィールドやコレクションに書き込んでいる。

## SynchronizationContext を持つ host から呼ばれるライブラリの `await` には `ConfigureAwait(false)` を付ける

UI のコンテキストを要するコードには付けない。

- 実現する: [delegate-to-language-async](../../concerns/concurrency/delegate-to-language-async.md)
- 前提: ライブラリが `SynchronizationContext` を持つ host から呼ばれうる場合。ASP.NET Core、console、worker の host の中だけで使うコードには適用されない。
- 判定: 前提に当たるライブラリの `await` に `ConfigureAwait(false)` がない（CA2007 で検出できる）。

## リソースは `using` と `await using` で確保し、子の待ち合わせの後に解放する

`IDisposable` は `using` で、`IAsyncDisposable` は `await using` で確保する。Effect の中で取得するリソースは EffectSystem の `AcquireRelease` に任せ、別の機構を重ねない。子が使うリソースの範囲は、子の待ち合わせより外側に置く。

- 実現する: [resource-release](../../concerns/concurrency/resource-release.md)
- 前提: DI コンテナが寿命を管理するリソース（シングルトンやスコープ付きの登録）には適用されない。
- 判定:
  - リソースを `using` なしで持ち回り、例外の経路で解放が漏れる。
  - 開始した子の `Task` を待ち合わせる前に、`using` の範囲を抜けている。
  - 処理と解放の両方が失敗したときに、どちらかの失敗を捨てている。
