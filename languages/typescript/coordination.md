# coordination

TypeScript で取り消し、期限、並行、後始末を実現する手段を置く。

## 取り消しは AbortSignal で、下流の全ての I/O と待機へ渡す

Promise は作成時に走り出し、それ自体は止められないので、止める手段は `AbortSignal` を渡すことだけである。Effect の内側は、受け取った signal と `deadlineAt` を `fetch` を含む外部 I/O、待機、下流の Effect へ渡す。外部 I/O と待機の symbol を構造検査の設定に列挙し、それらと下流の Effect の呼び出しを、Effect の内側と期限の wrapper の実装の内側に限って、渡し忘れを機械で見つける。

- 実現する: [cooperative-cancellation](../../norms/concurrency/cooperative-cancellation.md)
- 判定:
  - Effect の内側が、受け取った signal と `deadlineAt` を、外部 I/O、待機、下流の Effect へ渡していない。
  - abort 済みの signal を受けた後に、新しい I/O や書き込みを始める経路か、再試行の loop を続ける経路がある。
  - 列挙した symbol か下流の Effect の呼び出しが、Effect の内側と期限の wrapper の実装の外にある。

## 捨てられない書き込みと送信は、abort と競わせず、結果を待って観測する

abort しても、走り出した Promise とその先の通信やコミットは止まらない。結果を捨てて取り消しを返すと、その効果が起きたかどうかを誰も観測しない。コミットや外部への送信を始める呼び出しには要求の signal を渡さず（始める前の確認には使う）、その Promise を最後まで待って結果を観測する。送信の途中で signal を渡してしまい abort で終えた要求は、取り消しでなく結果不明として返す。合図を受けないライブラリの非同期処理も、abort の後にその Promise を待つ。

- 実現する: [non-abandonable-effects](../../norms/concurrency/non-abandonable-effects.md)
- 判定:
  - `Promise.race` などで abort とコミットや送信の Promise を競わせ、負けた側の Promise を待たずに取り消しを返している。
  - 状態を変える `fetch` に要求の signal を渡し、送信の後の abort の rejection を取り消しとして返している。
  - 後始末や補償の呼び出しに、abort 済みか abort され得る signal を渡している。

## 期限は実行境界の wrapper で一度だけ作り、絶対時刻のまま下流へ渡す

期限は epoch ミリ秒の `deadlineAt` と、wrapper が合成する signal で渡す。`withDeadlineEffect` は親の signal、残り時間の `AbortSignal.timeout`、期限用の `AbortController` を `AbortSignal.any` で合成し、合成した signal と `deadlineAt` を Effect へ渡す。Effect の内側は、期限による abort を取り消しの rejection として終える。`AbortSignal.timeout` は活動時間を数え、suspend 中は進まないので、wrapper は開始の直前と host の再開の通知（ブラウザは `pageshow` と表示の再開の `visibilitychange`、extension と IDE は host の通知）で wall-clock の期限を確かめ、超えていれば開始せず、実行中なら期限用の controller を abort する。再開の通知は注入した capability で受ける。依存先の呼び出しに adapter が設ける上限は期限でなく、受け取った signal と `AbortSignal.any` で合成して短い方を採る。

- 実現する: [deadline-propagation](../../norms/concurrency/deadline-propagation.md)、[cooperative-cancellation](../../norms/concurrency/cooperative-cancellation.md)
- 判定:
  - Effect の内側（並行の組の内側を含む）で `withDeadlineEffect` を呼んでいるか、期限による abort を `E` の失敗へ写している。入れ子にすると、内側と外側の timer のどちらが先に発火するかで、同じ超過が想定内の失敗にも取り消しにもなる。
  - 下流で相対の timeout を引き直しているか、wrapper が再開の後に wall-clock の期限を確かめていない。wrapper が `window` や `document` を直接参照している。
  - 期限の判定を `finally` から送出している（operation の失敗や欠陥を期限のエラーで上書きする）。解決した `Ok` や `Err` を、期限の超過だけで書き換えている。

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

## 中断の原因は、rejection の name でなく、どの signal が aborted かで決める

rejection が中断かは、渡した signal が aborted で、`name` が `AbortError` か `TimeoutError` であることで識別する。原因（親の取り消し、期限、自身の上限）は、判定の時点でどの signal が aborted かで決める。既定の reason では `AbortSignal.timeout` が `TimeoutError`、引数なしの `abort()` が `AbortError` だが、親の signal が期限から来ていれば親の取り消しも `TimeoutError` になり、`AbortSignal.any` は先に abort した源の reason を引き継ぐので、`name` は原因を表さない。transport は自身の timeout や内部の取り消しで終えた要求を、`AbortError` と `TimeoutError` 以外の `name` を持つ自身のエラーで reject する。上限を設けない層の mapper は中断をそのまま再送出し、上限を設ける adapter の mapper は、受け取った signal が aborted なら再送出し、そうでなく自身の上限の signal が aborted なら自身の想定内の失敗へ写す。

- 実現する: [deadline-propagation](../../norms/concurrency/deadline-propagation.md)、[single-termination](../../norms/concurrency/single-termination.md)
- 判定:
  - `name` や reason の値から中断の原因を決めている。
  - signal を `AbortError` と `TimeoutError` の `DOMException` 以外の reason で abort している。
  - transport が自身の timeout を `AbortError` か `TimeoutError` の `name` で reject し、呼び出し側の中断と区別できない。

## 並行の組は一つの AbortController に束ね、Err でも兄弟を止めて全員に合流する

`AsyncResult` の `Err` は Promise の解決値なので、task を `Promise.all` に渡すだけでは、`Err` で兄弟を止められず、合流もしない。子へは受け取った signal と組の controller の signal を `AbortSignal.any` で合成した signal と、受け取った `deadlineAt` を渡し、各子の Result と rejection を観測して、最初の `Err` か欠陥で controller を abort し、`Promise.allSettled` で全員に合流してから [single-termination](../../norms/concurrency/single-termination.md) の順で組の終了を決める。並行度の上限は、プロジェクトが一つに決めた limiter の枠を得た callback の中で子の Effect を呼び出して守る。

- 実現する: [structured-concurrency](../../norms/concurrency/structured-concurrency.md)、[bounded-concurrency-backpressure](../../norms/resilience/bounded-concurrency-backpressure.md)
- 判定:
  - 子の `Err` を観測せず、兄弟を走らせ続けている。
  - abort の後に、全ての子に合流せずに組を終えている。
  - 子の rejection を、子へ渡した signal の状態で中断と欠陥に分けずに扱っている。

## 重い同期の計算は Web Worker へ移す

viewer のメインスレッドと extension の host のイベントループは単一で、同期の計算が続く間は描画、入力、editor の応答が止まる。`async` で包んだだけの同期の計算は、実行の間やはりスレッドを塞ぐ。計測で入力から描画までを塞ぐと分かった計算は Worker へ移し、受け渡しは値のメッセージで行う。

- 実現する: [immediate-feedback](../../norms/experience/immediate-feedback.md)、[isolate-blocking-work](../../norms/concurrency/isolate-blocking-work.md)
- 判定: 入力から描画までを塞ぐと計測で分かった計算がメインスレッドかイベントループで動いているか、`async` で包んだだけで退避したとしている。

## 購読と資源の解除は onCleanup か Disposable に登録する

viewer は SolidJS の `onCleanup`、extension は host の `Disposable` と `context.subscriptions` などの購読管理で解除する。`createMemo` の run が始めた通信、timer、購読の解除は、compute の同期の本体で `onCleanup` に登録する。`await` の後と `AsyncResult` の method に渡す関数の中で呼んだ `onCleanup` は、run の後始末として走らない。

- 実現する: [resource-release](../../norms/concurrency/resource-release.md)
- 判定:
  - extension の購読や資源が、host の購読管理に登録されていない。
  - `onCleanup` を `await` の後か `AsyncResult` の method に渡す関数の中で呼んでいる（構造検査で見る）。
