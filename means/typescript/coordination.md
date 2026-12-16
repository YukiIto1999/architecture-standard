# coordination

TypeScript でキャンセル、期限、並行、後始末を実現する手段を置く。

## キャンセルは `AbortSignal` で行い、下流の全ての I/O と待機へ渡す

Promise は作成した時点で実行が始まり、Promise 自体は止められない。止める手段は `AbortSignal` を渡すことだけである。`Effect` の内側は、受け取ったシグナルと `deadlineAt` を、`fetch` を含む外部 I/O、待機、下流の `Effect` へ渡す。外部 I/O と待機のシンボルを構造検査の設定に列挙し、それらの呼び出しと下流の `Effect` の呼び出しについて、`Effect` の内側と期限のラッパーの実装の内側に限って、渡し忘れを機械で見つける。

- 実現する: [cooperative-cancellation](../../concerns/concurrency/cooperative-cancellation.md)
- 判定:
  - `Effect` の内側が、受け取ったシグナルと `deadlineAt` を、外部 I/O、待機、下流の `Effect` へ渡していない。
  - 中止済みのシグナルを受けた後に、新しい I/O や書き込みを始める経路か、再試行のループを続ける経路がある。
  - 列挙したシンボルか下流の `Effect` の呼び出しが、`Effect` の内側と期限のラッパーの実装の外にある。

## 中断できない書き込みと送信は、中止と競わせず、結果を待って観測する

中止しても、実行の始まった Promise と、その先の通信やコミットは止まらない。結果を捨ててキャンセルを返すと、その副作用が起きたかどうかを誰も観測しない。コミットや外部への送信を始める呼び出しには要求のシグナルを渡さず（始める前の確認には使う）、その Promise を最後まで待って結果を観測する。送信の途中でシグナルを渡してしまい中止で終えた要求は、キャンセルでなく結果不明として返す。シグナルを受け取らないライブラリの非同期処理も、中止の後にその Promise を待つ。

- 実現する: [non-abandonable-effects](../../concerns/concurrency/non-abandonable-effects.md)
- 判定:
  - `Promise.race` などで中止とコミットや送信の Promise を競わせ、負けた側の Promise を待たずにキャンセルを返している。
  - 状態を変える `fetch` に要求のシグナルを渡し、送信の後の中止による拒否をキャンセルとして返している。
  - 後始末や補償の呼び出しに、中止済みか中止され得るシグナルを渡している。

## 期限はエントリポイントのラッパーで一度だけ作り、絶対時刻のまま下流へ渡す

期限はエポックミリ秒の `deadlineAt` と、ラッパーが合成するシグナルで渡す。`withDeadlineEffect` は親のシグナル、残り時間の `AbortSignal.timeout`、期限用の `AbortController` を `AbortSignal.any` で合成し、合成したシグナルと `deadlineAt` を `Effect` へ渡す。`Effect` の内側は、期限による中止をキャンセルによる拒否として終える。
`AbortSignal.timeout` は文書がアクティブな間しか時間を数えない。そのためラッパーは、開始の直前と host の再開の通知（ブラウザは `pageshow` と表示の再開を示す `visibilitychange`、extension と IDE は host の通知）で `deadlineAt` を確かめ直し、超えていれば開始せず、実行中なら期限用のコントローラーで中止する。再開の通知は注入したインターフェースで受ける。adapter が依存先の呼び出しに設ける上限は期限ではない。受け取ったシグナルと `AbortSignal.any` で合成し、短い方を採る。

- 実現する: [deadline-propagation](../../concerns/concurrency/deadline-propagation.md)、[cooperative-cancellation](../../concerns/concurrency/cooperative-cancellation.md)
- 判定:
  - `Effect` の内側（タスクグループの内側を含む）で `withDeadlineEffect` を呼んでいるか、期限による中止を `E` の失敗へマッピングしている。入れ子にすると、内側と外側のタイマーのどちらが先に発火するかによって、同じ超過が想定内の失敗にもキャンセルにもなる。
  - 下流で相対のタイムアウトを設定し直しているか、ラッパーが再開の後に実時間（wall-clock）の期限を確かめていない。ラッパーが `window` や `document` を直接参照している。
  - 期限の判定を `finally` からスローしている（処理の失敗や欠陥を期限のエラーで上書きする）。解決した `Ok` や `Err` を、期限の超過だけを理由に書き換えている。

### 例

```typescript
const loadStatus = (url: URL): Effect<HasHttp, RequestError | DeadlineExceeded, number> =>
  deferEffect((env, signal, deadlineAt) =>
    withDeadlineEffect(env, requestUrl(url), deadlineAt, signal, resumeSource).map((r) => r.status));
```

```typescript
const loadStatus = (url: URL): Effect<HasHttp, RequestError, number> =>
  deferEffect((env, signal, deadlineAt) =>
    requestUrl(url)(env, signal, deadlineAt).map((r) => r.status));
```

前者は期限を入れ子にし、内側の処理が期限の超過を失敗として受け取る。

## 中断の原因は、拒否の `name` でなく、どのシグナルが `aborted` かで決める

拒否が中断かどうかは、渡したシグナルが `aborted` で、かつ `name` が `AbortError` か `TimeoutError` であることで識別する。原因（親のキャンセル、期限、自身の上限）は、判定の時点でどのシグナルが `aborted` かで決め、`name` や `reason` からは決めない。`AbortSignal.any` は先に中止したソースの `reason` を引き継ぐので、期限に由来する親のキャンセルも `TimeoutError` になる。トランスポートは、自身のタイムアウトや内部のキャンセルで終えた要求を、`AbortError` と `TimeoutError` 以外の `name` を持つ独自のエラーで拒否する。上限を設けない層のマッパーは中断をそのまま再スローする。上限を設ける adapter のマッパーは、受け取ったシグナルが `aborted` なら再スローし、そうでなく自身の上限のシグナルが `aborted` なら自身の想定内の失敗へマッピングする。

- 実現する: [deadline-propagation](../../concerns/concurrency/deadline-propagation.md)、[single-termination](../../concerns/concurrency/single-termination.md)
- 判定:
  - `name` や `reason` の値から中断の原因を決めている。
  - シグナルを `AbortError` と `TimeoutError` の `DOMException` 以外の `reason` で中止している。
  - トランスポートが自身のタイムアウトを `AbortError` か `TimeoutError` の `name` で拒否し、呼び出し側の中断と区別できない。

## タスクグループは一つの `AbortController` に束ね、`Err` でも兄弟を止めて全ての子を待ち合わせる

`AsyncResult` の `Err` は Promise の解決値なので、タスクを `Promise.all` に渡すだけでは、`Err` で兄弟を止められず、待ち合わせ（join）もしない。子へは、受け取ったシグナルとグループのコントローラーのシグナルを `AbortSignal.any` で合成したシグナルと、受け取った `deadlineAt` を渡す。各子の `Result` と拒否を観測し、最初の `Err` か欠陥でコントローラーから中止し、`Promise.allSettled` で全ての子を待ち合わせてから、[single-termination](../../concerns/concurrency/single-termination.md) の順でグループの終了を決める。並行度の上限は、プロジェクトが一つに決めたリミッターのスロットを得たコールバックの中で子の `Effect` を呼び出すことで守る。

- 実現する: [structured-concurrency](../../concerns/concurrency/structured-concurrency.md)、[bounded-concurrency-backpressure](../../concerns/resilience/bounded-concurrency-backpressure.md)
- 判定:
  - 子の `Err` を観測せず、兄弟を実行し続けている。
  - 中止の後に、全ての子を待ち合わせずにグループを終えている。
  - 子の拒否を、子へ渡したシグナルの状態で中断と欠陥に分けずに扱っている。

## 重い同期の計算は Web Worker へ移す

viewer のメインスレッドと extension の host のイベントループは単一で、同期の計算が続く間は描画、入力、エディターの応答が止まる。`async` で包んだだけの同期の計算も、実行の間はスレッドをブロックする。入力から描画までをブロックすると計測で分かった計算は Worker へ移し、受け渡しは値のメッセージで行う。

- 実現する: [immediate-feedback](../../concerns/interaction/immediate-feedback.md)、[isolate-blocking-work](../../concerns/concurrency/isolate-blocking-work.md)
- 判定: 入力から描画までをブロックすると計測で分かった計算がメインスレッドかイベントループで動いているか、`async` で包んだだけで退避したとみなしている。

## 購読とリソースの解除は `onCleanup` か `Disposable` に登録する

viewer は SolidJS の `onCleanup`、extension は host の `Disposable` と `context.subscriptions` などの購読管理で解除する。`createMemo` の 1 回の実行が始めた通信、タイマー、購読の解除は、計算関数の同期部分で `onCleanup` に登録する。`await` の後や、`AsyncResult` のメソッドに渡す関数の中で呼んだ `onCleanup` は、その実行の後始末として実行されない。

- 実現する: [resource-release](../../concerns/concurrency/resource-release.md)
- 判定:
  - extension の購読やリソースが、host の購読管理に登録されていない。
  - `onCleanup` を `await` の後か `AsyncResult` のメソッドに渡す関数の中で呼んでいる（構造検査で見る）。
