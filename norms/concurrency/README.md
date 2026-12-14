# concurrency

concurrency は、非同期と並行の実行の所有、終了、取り消し、共有をどう決めるかの規範の群である。
始めた処理には所有者があり、取り消しと期限は下流へ届き、途中で捨てられない効果は捨てられず、終了は一つに決まり、資源はすべての終了経路で解放される。
取り消し、期限、合流、終了の分類、資源の解放の語はこの群が定め、[effects](../effects/README.md)、[failures](../failures/README.md)、[observability](../observability/README.md)、[lifecycle](../lifecycle/README.md) はここを参照する。

業務の判断に非同期と並行の制御を持ち込まないことは [effects-at-boundaries](../effects/effects-at-boundaries.md) が持つ。
上限に達したときの拒否は [admission-control](../resilience/admission-control.md)、一回の呼び出しの中の再試行は [dependency-call-control](../resilience/dependency-call-control.md)、停止をまたぐ再試行は [resumable-progress](../workflow/resumable-progress.md) が持つ。
性能のための並列化は扱わない。

## 語

| 語 | 意味 |
|---|---|
| 所有者 | 始めた処理（子）の寿命を持ち、子の終了を待ち、子の失敗を観測する責任を負うもの。要求の処理、並行の組、常駐処理を持つ host など |
| 取り消し | 結果を待つ側がその結果を要らなくなったことを実行へ伝える合図。実行の制御であり、業務の取消（注文の取消など）とは別の概念として扱い、業務の事実として記録しない |
| 取り消しの要求、停止、終了の観測 | 取り消しを送ること、処理が実際に止まること、所有者がその終了を観測すること、の三つは別の出来事である。要求を送っても、合図を観測しない処理は止まらず、止まっても所有者が観測するまで終了は決まらない |
| 期限 | 実行を打ち切る絶対時刻。期限を設けた側にとって超過は想定内の失敗で、内側の処理にとっては取り消しである。cache の有効期間、停止の猶予、保持期間には別の語を使う |
| 合流 | 子の処理と、その後始末が終わるのを待つこと。取り消しの要求を送ること、待機の時間切れ、完了の手掛かり（handle）を捨てることは合流ではない。合流は実行の終了であって、業務の完了の証拠ではない。業務の完了は状態の正本で観測する |
| 終了 | 実行の結末。成功、想定内の失敗、欠陥、取り消しのどれか一つ。型での表し方は [failure-defect-cancellation](../failures/failure-defect-cancellation.md) が持つ |
| 途中で捨てられない効果 | 途中で放棄すると、起きたかどうかが分からなくなる効果。コミット、外部への送信、補償、後始末 |
| 資源 | 取得したら解放が要るもの。接続、ファイル、lock、一時領域、所有者が子に貸すもの |

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [起動した子プロセスは、出力を並行に読み切り、プロセスグループごと止め、終了を回収する](./child-process-reaping.md) | 必須 | 子プロセスを起動する処理。 |
| [取り消しと期限は下流へ渡し、受けた処理は新しい外部効果を始めない](./cooperative-cancellation.md) | 必須 | 取り消しや期限を受け得る非同期の処理。 |
| [複数の実行が書く可変状態は、一つの同期の仕組みの内側に閉じる](./no-shared-mutable-state.md) | 必須 | 並行に走る実行が同じ状態に触れる場合。 |
| [途中で捨てられない効果と取り消しで止まらない処理は、捨てずに終わらせて結果を観測する](./non-abandonable-effects.md) | 必須 | 取り消しや期限を受け得る実行の中で、外部に残る効果を起こすか、取り消しの合図を観測しない処理を呼ぶ場合。 |
| [資源はすべての終了経路で、使う子の合流の後に解放する](./resource-release.md) | 必須 | 解放が要る資源を取得するコード。 |
| [実行の終了は一つに決め、後から書き換えない](./single-termination.md) | 必須 | 結果を返す実行と、並行の組。 |
| [始めた処理は所有者を持ち、所有者はすべての子に合流してから終わる](./structured-concurrency.md) | 必須 | 非同期または並行に処理を始めるコード。 |
| [期限は入口で一度だけ決めて下流へ渡し、残りの時間は単調な時計で計る](./deadline-propagation.md) | 既定 | 期限を持つ処理が、層やプロセスの境界を越えて下流を呼ぶ場合。 |
| [並行の駆動は言語か採用したランタイムに委ね、スケジューラを自作しない](./delegate-to-language-async.md) | 既定 | 非同期と並行を扱うコード。 |
| [非同期の実行の中でブロックせず、ブロッキングの処理と長い計算は上限のある別の実行単位へ隔離する](./isolate-blocking-work.md) | 既定 | 非同期の実行（イベントループか、少数のスレッドで多くの task を回すランタイム）の上で動く処理。 |
| [複数の lock を同時に持つ処理は、決めた一つの順で取る](./lock-ordering.md) | 既定 | 一つの処理が、複数の lock か排他の資源を同時に持つ場合。 |

### 手段

- [cooperative-cancellation](./cooperative-cancellation.md)
  - [取り消しは CancellationToken を末尾の引数で受けて下流へ渡し、外部効果の前に確かめる](../../languages/csharp/coordination.md#取り消しは-cancellationtoken-を末尾の引数で受けて下流へ渡し外部効果の前に確かめる)（languages/csharp/coordination.md）
  - [取り消しの token と期限は、入口より内側のすべての async API へ引数で渡す](../../languages/rust/coordination.md#取り消しの-token-と期限は入口より内側のすべての-async-api-へ引数で渡す)（languages/rust/coordination.md）
  - [取り消しは AbortSignal で、下流の全ての I/O と待機へ渡す](../../languages/typescript/coordination.md#取り消しは-abortsignal-で下流の全ての-io-と待機へ渡す)（languages/typescript/coordination.md）
  - [期限は実行境界の wrapper で一度だけ作り、絶対時刻のまま下流へ渡す](../../languages/typescript/coordination.md#期限は実行境界の-wrapper-で一度だけ作り絶対時刻のまま下流へ渡す)（languages/typescript/coordination.md）
  - [remote の読み口の compute は同期の関数にし、run ごとの AbortController に結ぶ](../../languages/typescript/viewer.md#remote-の読み口の-compute-は同期の関数にしrun-ごとの-abortcontroller-に結ぶ)（languages/typescript/viewer.md）
  - [期限は入口で一度だけ決めて下流へ渡し、残りの時間は単調な時計で計る](./deadline-propagation.md)（norms/concurrency/deadline-propagation.md）
  - [並行の駆動は言語か採用したランタイムに委ね、スケジューラを自作しない](./delegate-to-language-async.md)（norms/concurrency/delegate-to-language-async.md）
  - [実行のメタデータだけを入口で一度作り、由来と寿命を保って伝える](../observability/unified-request-context.md)（norms/observability/unified-request-context.md）
- [no-shared-mutable-state](./no-shared-mutable-state.md)
  - [共有する可変状態は、生産者と消費者の関係では bounded な Channel の一つの消費者に閉じる](../../languages/csharp/coordination.md#共有する可変状態は生産者と消費者の関係では-bounded-な-channel-の一つの消費者に閉じる)（languages/csharp/coordination.md）
  - [可変の共有状態は bounded な mpsc を受ける単一の task に閉じる](../../languages/rust/coordination.md#可変の共有状態は-bounded-な-mpsc-を受ける単一の-task-に閉じる)（languages/rust/coordination.md）
  - [複数の主体が同時に書く状態は、core の infrastructure の store から共有のデータストアで持つ](../../structure/skeleton.md#複数の主体が同時に書く状態はcore-の-infrastructure-の-store-から共有のデータストアで持つ)（structure/skeleton.md）
- [non-abandonable-effects](./non-abandonable-effects.md)
  - [コミット、送信、補償、後始末は CancellationToken.None で完了させ、合図を観測しない処理は終わるまで所有する](../../languages/csharp/coordination.md#コミット送信補償後始末は-cancellationtokennone-で完了させ合図を観測しない処理は終わるまで所有する)（languages/csharp/coordination.md）
  - [sqlx の commit の失敗と制約違反を、エラーの種類だけでコミットの結果や競合に写さない](../../languages/rust/connection.md#sqlx-の-commit-の失敗と制約違反をエラーの種類だけでコミットの結果や競合に写さない)（languages/rust/connection.md）
  - [コミット、送信、後始末の future は、取り消しの select! や timeout で drop せずに完了まで待つ](../../languages/rust/coordination.md#コミット送信後始末の-future-は取り消しの-select-や-timeout-で-drop-せずに完了まで待つ)（languages/rust/coordination.md）
  - [捨てられない書き込みと送信は、abort と競わせず、結果を待って観測する](../../languages/typescript/coordination.md#捨てられない書き込みと送信はabort-と競わせず結果を待って観測する)（languages/typescript/coordination.md）
- [resource-release](./resource-release.md)
  - [資源は using と await using で確保し、子の回収の後に解放する](../../languages/csharp/coordination.md#資源は-using-と-await-using-で確保し子の回収の後に解放する)（languages/csharp/coordination.md）
  - [mobile へ埋め込む core は Native AOT の共有ライブラリにし、blittable な C ABI だけを公開する](../../languages/csharp/publication.md#mobile-へ埋め込む-core-は-native-aot-の共有ライブラリにしblittable-な-c-abi-だけを公開する)（languages/csharp/publication.md）
  - [FFI が渡す資源（handle、C 文字列、buffer）は Drop を実装した wrapper で解放する](../../languages/rust/connection.md#ffi-が渡す資源handlec-文字列bufferは-drop-を実装した-wrapper-で解放する)（languages/rust/connection.md）
  - [同期に解放できる資源は Drop に結び付け、await が要る後始末は所有者の終了処理で await する](../../languages/rust/coordination.md#同期に解放できる資源は-drop-に結び付けawait-が要る後始末は所有者の終了処理で-await-する)（languages/rust/coordination.md）
  - [購読と資源の解除は onCleanup か Disposable に登録する](../../languages/typescript/coordination.md#購読と資源の解除は-oncleanup-か-disposable-に登録する)（languages/typescript/coordination.md）
  - [remote の読み口の compute は同期の関数にし、run ごとの AbortController に結ぶ](../../languages/typescript/viewer.md#remote-の読み口の-compute-は同期の関数にしrun-ごとの-abortcontroller-に結ぶ)（languages/typescript/viewer.md）
  - [native の ABI では、buffer と handle を確保する側、所有する側、解放する側を binding に定める](../../structure/contracts/protocol.md#native-の-abi-ではbuffer-と-handle-を確保する側所有する側解放する側を-binding-に定める)（structure/contracts/protocol.md）
  - [terminal の状態を変えたら、同じ所有者がすべての終了の経路で戻す](../../structure/surfaces/console/layout.md#terminal-の状態を変えたら同じ所有者がすべての終了の経路で戻す)（structure/surfaces/console/layout.md）
  - [host は準備の完了を確かめてから要求を振り分け、停止では実行中の要求を待つ](../../structure/surfaces/embedded/layout.md#host-は準備の完了を確かめてから要求を振り分け停止では実行中の要求を待つ)（structure/surfaces/embedded/layout.md）
- [single-termination](./single-termination.md)
  - [期限は入口で一度だけ Deadline として作り、内側で timeout を作らない](../../languages/csharp/coordination.md#期限は入口で一度だけ-deadline-として作り内側で-timeout-を作らない)（languages/csharp/coordination.md）
  - [開始した Task を所有者が保持し、Task.WhenAll ですべてを回収してから資源を解放する](../../languages/csharp/coordination.md#開始した-task-を所有者が保持しtaskwhenall-ですべてを回収してから資源を解放する)（languages/csharp/coordination.md）
  - [spawn した子は所有者の JoinSet に入れ、join_next で回収し切る](../../languages/rust/coordination.md#spawn-した子は所有者の-joinset-に入れjoin_next-で回収し切る)（languages/rust/coordination.md）
  - [期限は入口で一度作る絶対時刻で渡し、超過は timeout を作った所有者だけが判定する](../../languages/rust/coordination.md#期限は入口で一度作る絶対時刻で渡し超過は-timeout-を作った所有者だけが判定する)（languages/rust/coordination.md）
  - [中断の原因は、rejection の name でなく、どの signal が aborted かで決める](../../languages/typescript/coordination.md#中断の原因はrejection-の-name-でなくどの-signal-が-aborted-かで決める)（languages/typescript/coordination.md）
- [structured-concurrency](./structured-concurrency.md)
  - [開始した Task を所有者が保持し、Task.WhenAll ですべてを回収してから資源を解放する](../../languages/csharp/coordination.md#開始した-task-を所有者が保持しtaskwhenall-ですべてを回収してから資源を解放する)（languages/csharp/coordination.md）
  - [spawn した子は所有者の JoinSet に入れ、join_next で回収し切る](../../languages/rust/coordination.md#spawn-した子は所有者の-joinset-に入れjoin_next-で回収し切る)（languages/rust/coordination.md）
  - [apalis の worker は、並行度を concurrency の層で、停止を Monitor で所有させる](../../languages/rust/coordination.md#apalis-の-worker-は並行度を-concurrency-の層で停止を-monitor-で所有させる)（languages/rust/coordination.md）
  - [並行の組は一つの AbortController に束ね、Err でも兄弟を止めて全員に合流する](../../languages/typescript/coordination.md#並行の組は一つの-abortcontroller-に束ねerr-でも兄弟を止めて全員に合流する)（languages/typescript/coordination.md）
  - [並行の駆動は言語か採用したランタイムに委ね、スケジューラを自作しない](./delegate-to-language-async.md)（norms/concurrency/delegate-to-language-async.md）
  - [core は remote で使い、実行 context ごとの entry を composition に置く](../../structure/runtimes/browser-extension/layout.md#core-は-remote-で使い実行-context-ごとの-entry-を-composition-に置く)（structure/runtimes/browser-extension/layout.md）
  - [背景の処理を worker のプロセスに分けるかは、worker の構造の節で決める](../../structure/skeleton.md#背景の処理を-worker-のプロセスに分けるかはworker-の構造の節で決める)（structure/skeleton.md）
- [deadline-propagation](./deadline-propagation.md)
  - [期限は入口で一度だけ Deadline として作り、内側で timeout を作らない](../../languages/csharp/coordination.md#期限は入口で一度だけ-deadline-として作り内側で-timeout-を作らない)（languages/csharp/coordination.md）
  - [呼び出しごとの上限は adapter が設け、呼び出し側の取り消し、自分の上限、それ以外の順に原因を決める](../../languages/csharp/coordination.md#呼び出しごとの上限は-adapter-が設け呼び出し側の取り消し自分の上限それ以外の順に原因を決める)（languages/csharp/coordination.md）
  - [期限は入口で一度作る絶対時刻で渡し、超過は timeout を作った所有者だけが判定する](../../languages/rust/coordination.md#期限は入口で一度作る絶対時刻で渡し超過は-timeout-を作った所有者だけが判定する)（languages/rust/coordination.md）
  - [期限は実行境界の wrapper で一度だけ作り、絶対時刻のまま下流へ渡す](../../languages/typescript/coordination.md#期限は実行境界の-wrapper-で一度だけ作り絶対時刻のまま下流へ渡す)（languages/typescript/coordination.md）
  - [中断の原因は、rejection の name でなく、どの signal が aborted かで決める](../../languages/typescript/coordination.md#中断の原因はrejection-の-name-でなくどの-signal-が-aborted-かで決める)（languages/typescript/coordination.md）
- [delegate-to-language-async](./delegate-to-language-async.md)
  - [domain は同期の関数に保ち、host が公開する非同期 API は Task を返す](../../languages/csharp/coordination.md#domain-は同期の関数に保ちhost-が公開する非同期-api-は-task-を返す)（languages/csharp/coordination.md）
  - [非同期の経路は await でつなぎ、同期的に待たない](../../languages/csharp/coordination.md#非同期の経路は-await-でつなぎ同期的に待たない)（languages/csharp/coordination.md）
  - [SynchronizationContext を持つ host から呼ばれるライブラリの await には ConfigureAwait(false) を付ける](../../languages/csharp/coordination.md#synchronizationcontext-を持つ-host-から呼ばれるライブラリの-await-には-configureawaitfalse-を付ける)（languages/csharp/coordination.md）
  - [非同期の runtime は Tokio 一つにする](../../languages/rust/coordination.md#非同期の-runtime-は-tokio-一つにする)（languages/rust/coordination.md）
- [isolate-blocking-work](./isolate-blocking-work.md)
  - [非同期の経路は await でつなぎ、同期的に待たない](../../languages/csharp/coordination.md#非同期の経路は-await-でつなぎ同期的に待たない)（languages/csharp/coordination.md）
  - [spawn_blocking は permit を取る共通 wrapper からだけ呼ぶ](../../languages/rust/coordination.md#spawn_blocking-は-permit-を取る共通-wrapper-からだけ呼ぶ)（languages/rust/coordination.md）
  - [重い同期の計算は Web Worker へ移す](../../languages/typescript/coordination.md#重い同期の計算は-web-worker-へ移す)（languages/typescript/coordination.md）

<!-- generated:end -->
