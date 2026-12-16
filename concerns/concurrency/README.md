# concurrency

concurrency が守るのは、並行に動くどの実行にも所有者がいて、所有者が終了を報告した後に子の副作用もリソースの利用も残らないことである。これが壊れると、呼び出し側が終わったと見た後で子が書き込み、上流が諦めた操作が実行され、起きたかどうか分からない副作用が失敗やキャンセルとして報告され、解放されないロックや接続で後続の処理が止まる。
最適化するのは、開始から待ち合わせまでの所有の経路をコードから読み取れ、並行の駆動と同期を言語と検証済みの部品に任せることである。

- 対象: 並行に動く実行の所有、終わらせ方、共有（副作用の置き場と表し方は effects、処理の結末の分け方と表し方は failures、上限に達したときの拒否と一回の実行の中の再試行は resilience、停止をまたぐ再試行と再開は workflow、性能のための並列化は扱わない）
- 前提: 常に

## 語

| 語 | 意味 |
|---|---|
| 所有者 | 始めた処理（子）の寿命を管理し、子の終了を待ち、子の失敗を観測する責任を持つもの。要求の処理、タスクグループ、常駐処理を持つ host など |
| キャンセル要求、停止、終了の観測 | キャンセルを送ること、処理が実際に止まること、所有者がその終了を観測することは、別々の出来事である。要求を送っても、シグナルを観測しない処理は止まらない。止まっても、所有者が観測するまで終了は決まらない |
| 待ち合わせ（join） | 子の処理と、その後始末が終わるのを待つこと。キャンセル要求を送ること、待機のタイムアウト、完了を知るためのハンドル（handle）を捨てることは待ち合わせではない。待ち合わせは実行の終了であって、業務の完了の証拠ではない。業務の完了は状態の正本で観測する |
| 途中で中断できない副作用 | 途中で放棄すると、起きたかどうかが分からなくなる副作用。コミット、外部への送信、補償、後始末 |

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 起動した子プロセスの出力、停止、終了を、どう扱うか。 | [起動した子プロセスは、出力を並行に読み切り、プロセスグループごと止め、終了を回収する](./child-process-reaping.md) | 必須 | 常に |
| キャンセルか期限を受けた処理は、下流の呼び出しと新しい副作用をどう扱うか。 | [キャンセルと期限は下流へ渡し、受けた処理は外部への新しい副作用を始めない](./cooperative-cancellation.md) | 必須 | 常に |
| 複数の実行が書く可変状態を、どう守るか。 | [複数の実行が書く可変状態は、一つの同期の仕組みの内側に閉じる](./no-shared-mutable-state.md) | 必須 | 常に |
| 途中で中断できない副作用と、キャンセルのシグナルを観測しない処理を、キャンセルのときと応答を失ったときにどう扱うか。 | [途中で中断できない副作用とキャンセルで止まらない処理は、中断せずに完了させて結果を観測する](./non-abandonable-effects.md) | 必須 | 常に |
| 取得したリソースを、いつ、どの終了経路で解放するか。 | [リソースはすべての終了経路で、それを使う子の待ち合わせ（join）の後に解放する](./resource-release.md) | 必須 | 常に |
| 一つの実行とタスクグループの終了を、キャンセルや期限超過と重なったときにどう決めるか。 | [実行の終了は一つに決め、後から書き換えない](./single-termination.md) | 必須 | 常に |
| 非同期か並行に開始した処理を、誰が所有し、いつ終わらせるか。 | [開始した処理には所有者を定め、所有者はすべての子を待ち合わせてから終わる](./structured-concurrency.md) | 必須 | 常に |
| 期限をどこで決め、下流へどう渡し、残り時間を何で計るか。 | [期限はエントリポイントで一度だけ決めて下流へ渡し、残り時間は単調時計で計る](./deadline-propagation.md) | 既定 | 常に |
| 非同期の駆動、並行のスケジューリング、キャンセルの伝播を、何に任せるか。 | [並行の駆動は言語か採用したランタイムに委ね、スケジューラを自作しない](./delegate-to-language-async.md) | 既定 | 常に |
| 非同期の実行の上で、ブロッキング処理と長い計算をどこで実行するか。 | [非同期の実行の中でブロックせず、ブロッキング処理と長い計算は上限のある別の実行単位へ隔離する](./isolate-blocking-work.md) | 既定 | 常に |
| 複数のロックを同時に持つ処理で、デッドロックをどう防ぐか。 | [複数のロックを同時に持つ処理は、決めた一つの順で取る](./lock-ordering.md) | 既定 | 常に |

### 手段

- [cooperative-cancellation](./cooperative-cancellation.md)
  - [キャンセルは CancellationToken を末尾の引数で受けて下流へ渡し、外部への副作用の前に確かめる](../../means/csharp/coordination.md#キャンセルは-cancellationtoken-を末尾の引数で受けて下流へ渡し外部への副作用の前に確かめる)（means/csharp/coordination.md）
  - [キャンセルのトークンと期限は、エントリポイントより内側のすべての非同期の API へ引数で渡す](../../means/rust/coordination.md#キャンセルのトークンと期限はエントリポイントより内側のすべての非同期の-api-へ引数で渡す)（means/rust/coordination.md）
  - [キャンセルは `AbortSignal` で行い、下流の全ての I/O と待機へ渡す](../../means/typescript/coordination.md#キャンセルは-abortsignal-で行い下流の全ての-io-と待機へ渡す)（means/typescript/coordination.md）
  - [期限はエントリポイントのラッパーで一度だけ作り、絶対時刻のまま下流へ渡す](../../means/typescript/coordination.md#期限はエントリポイントのラッパーで一度だけ作り絶対時刻のまま下流へ渡す)（means/typescript/coordination.md）
  - [remote の値を読む `createMemo` の計算関数は同期の関数にし、実行ごとの `AbortController` に結び付ける](../../means/typescript/viewer.md#remote-の値を読む-creatememo-の計算関数は同期の関数にし実行ごとの-abortcontroller-に結び付ける)（means/typescript/viewer.md）
- [no-shared-mutable-state](./no-shared-mutable-state.md)
  - [共有する可変状態は、プロデューサーとコンシューマーの関係では容量に上限のある Channel の一つのコンシューマーに閉じ込める](../../means/csharp/coordination.md#共有する可変状態はプロデューサーとコンシューマーの関係では容量に上限のある-channel-の一つのコンシューマーに閉じ込める)（means/csharp/coordination.md）
  - [可変の共有状態は、容量に上限のある `mpsc` で更新を受ける単一のタスクに閉じ込める](../../means/rust/coordination.md#可変の共有状態は容量に上限のある-mpsc-で更新を受ける単一のタスクに閉じ込める)（means/rust/coordination.md）
  - [複数の主体が同時に書く状態は、core の infrastructure のストアを通じて共有のデータストアに置く](../../means/skeleton/README.md#複数の主体が同時に書く状態はcore-の-infrastructure-のストアを通じて共有のデータストアに置く)（means/skeleton/README.md）
- [non-abandonable-effects](./non-abandonable-effects.md)
  - [コミット、送信、補償、後始末は CancellationToken.None で完了させ、シグナルを観測しない処理は終わるまで所有する](../../means/csharp/coordination.md#コミット送信補償後始末は-cancellationtokennone-で完了させシグナルを観測しない処理は終わるまで所有する)（means/csharp/coordination.md）
  - [SQLx のコミットの失敗と制約違反を、エラーの種類だけでコミットの結果や競合に変換しない](../../means/rust/connection.md#sqlx-のコミットの失敗と制約違反をエラーの種類だけでコミットの結果や競合に変換しない)（means/rust/connection.md）
  - [コミット、送信、後始末の `Future` は、キャンセルのための `select!` やタイムアウトでドロップせず、完了まで待つ](../../means/rust/coordination.md#コミット送信後始末の-future-はキャンセルのための-select-やタイムアウトでドロップせず完了まで待つ)（means/rust/coordination.md）
  - [中断できない書き込みと送信は、中止と競わせず、結果を待って観測する](../../means/typescript/coordination.md#中断できない書き込みと送信は中止と競わせず結果を待って観測する)（means/typescript/coordination.md）
- [resource-release](./resource-release.md)
  - [ターミナルの状態を変えたら、同じ所有者がすべての終了の経路で戻す](../../means/cli.md#ターミナルの状態を変えたら同じ所有者がすべての終了の経路で戻す)（means/cli.md）
  - [リソースは `using` と `await using` で確保し、子の待ち合わせの後に解放する](../../means/csharp/coordination.md#リソースは-using-と-await-using-で確保し子の待ち合わせの後に解放する)（means/csharp/coordination.md）
  - [mobile へ埋め込む core は Native AOT の共有ライブラリにし、blittable な C ABI だけを公開する](../../means/csharp/publication.md#mobile-へ埋め込む-core-は-native-aot-の共有ライブラリにしblittable-な-c-abi-だけを公開する)（means/csharp/publication.md）
  - [FFI が渡すリソース（ハンドル、C 文字列、バッファ）は Drop を実装したラッパーで解放する](../../means/rust/connection.md#ffi-が渡すリソースハンドルc-文字列バッファは-drop-を実装したラッパーで解放する)（means/rust/connection.md）
  - [同期的に解放できるリソースは Drop に結び付け、`await` が必要な後始末は所有者の終了処理で `await` する](../../means/rust/coordination.md#同期的に解放できるリソースは-drop-に結び付けawait-が必要な後始末は所有者の終了処理で-await-する)（means/rust/coordination.md）
  - [ネイティブの ABI では、バッファとハンドルを確保する側、所有する側、解放する側を binding に定める](../../means/skeleton/contracts/protocol.md#ネイティブの-abi-ではバッファとハンドルを確保する側所有する側解放する側を-binding-に定める)（means/skeleton/contracts/protocol.md）
  - [host は readiness を確かめてから要求を振り分け、停止時には実行中の要求の完了を待つ](../../means/skeleton/surfaces/embedded/layout.md#host-は-readiness-を確かめてから要求を振り分け停止時には実行中の要求の完了を待つ)（means/skeleton/surfaces/embedded/layout.md）
  - [購読とリソースの解除は `onCleanup` か `Disposable` に登録する](../../means/typescript/coordination.md#購読とリソースの解除は-oncleanup-か-disposable-に登録する)（means/typescript/coordination.md）
  - [remote の値を読む `createMemo` の計算関数は同期の関数にし、実行ごとの `AbortController` に結び付ける](../../means/typescript/viewer.md#remote-の値を読む-creatememo-の計算関数は同期の関数にし実行ごとの-abortcontroller-に結び付ける)（means/typescript/viewer.md）
- [single-termination](./single-termination.md)
  - [期限はエントリポイントで一度だけ Deadline として作り、内側でタイムアウトを作らない](../../means/csharp/coordination.md#期限はエントリポイントで一度だけ-deadline-として作り内側でタイムアウトを作らない)（means/csharp/coordination.md）
  - [開始した Task を所有者が保持し、Task.WhenAll ですべてを待ち合わせてからリソースを解放する](../../means/csharp/coordination.md#開始した-task-を所有者が保持しtaskwhenall-ですべてを待ち合わせてからリソースを解放する)（means/csharp/coordination.md）
  - [`spawn` した子は所有者の JoinSet に入れ、`join_next` ですべて待ち合わせる](../../means/rust/coordination.md#spawn-した子は所有者の-joinset-に入れjoin_next-ですべて待ち合わせる)（means/rust/coordination.md）
  - [期限はエントリポイントで一度作る絶対時刻で渡し、超過はタイムアウトを作った所有者だけが判定する](../../means/rust/coordination.md#期限はエントリポイントで一度作る絶対時刻で渡し超過はタイムアウトを作った所有者だけが判定する)（means/rust/coordination.md）
  - [生成したクライアントが返す結果の区別を、失敗の分類へそのままマッピングする](../../means/skeleton/contracts/generated.md#生成したクライアントが返す結果の区別を失敗の分類へそのままマッピングする)（means/skeleton/contracts/generated.md）
  - [中断の原因は、拒否の `name` でなく、どのシグナルが `aborted` かで決める](../../means/typescript/coordination.md#中断の原因は拒否の-name-でなくどのシグナルが-aborted-かで決める)（means/typescript/coordination.md）
- [structured-concurrency](./structured-concurrency.md)
  - [開始した Task を所有者が保持し、Task.WhenAll ですべてを待ち合わせてからリソースを解放する](../../means/csharp/coordination.md#開始した-task-を所有者が保持しtaskwhenall-ですべてを待ち合わせてからリソースを解放する)（means/csharp/coordination.md）
  - [`spawn` した子は所有者の JoinSet に入れ、`join_next` ですべて待ち合わせる](../../means/rust/coordination.md#spawn-した子は所有者の-joinset-に入れjoin_next-ですべて待ち合わせる)（means/rust/coordination.md）
  - [apalis の worker では、並行度を `concurrency` のレイヤーに、停止を `Monitor` に所有させる](../../means/rust/coordination.md#apalis-の-worker-では並行度を-concurrency-のレイヤーに停止を-monitor-に所有させる)（means/rust/coordination.md）
  - [同梱した埋め込みの surface は composition が起動から終了後の後始末までを受け持ち、readiness が整う前と停止の後は要求を渡さない](../../means/skeleton/runtimes/README.md#同梱した埋め込みの-surface-は-composition-が起動から終了後の後始末までを受け持ちreadiness-が整う前と停止の後は要求を渡さない)（means/skeleton/runtimes/README.md）
  - [core は remote で使い、実行コンテキストごとのエントリポイントを composition に置く](../../means/skeleton/runtimes/browser-extension/layout.md#core-は-remote-で使い実行コンテキストごとのエントリポイントを-composition-に置く)（means/skeleton/runtimes/browser-extension/layout.md）
  - [タスクグループは一つの `AbortController` に束ね、`Err` でも兄弟を止めて全ての子を待ち合わせる](../../means/typescript/coordination.md#タスクグループは一つの-abortcontroller-に束ねerr-でも兄弟を止めて全ての子を待ち合わせる)（means/typescript/coordination.md）
- [deadline-propagation](./deadline-propagation.md)
  - [期限はエントリポイントで一度だけ Deadline として作り、内側でタイムアウトを作らない](../../means/csharp/coordination.md#期限はエントリポイントで一度だけ-deadline-として作り内側でタイムアウトを作らない)（means/csharp/coordination.md）
  - [呼び出しごとの上限は adapter が設け、呼び出し側のキャンセル、自分の上限、それ以外の順に原因を決める](../../means/csharp/coordination.md#呼び出しごとの上限は-adapter-が設け呼び出し側のキャンセル自分の上限それ以外の順に原因を決める)（means/csharp/coordination.md）
  - [期限はエントリポイントで一度作る絶対時刻で渡し、超過はタイムアウトを作った所有者だけが判定する](../../means/rust/coordination.md#期限はエントリポイントで一度作る絶対時刻で渡し超過はタイムアウトを作った所有者だけが判定する)（means/rust/coordination.md）
  - [期限はエントリポイントのラッパーで一度だけ作り、絶対時刻のまま下流へ渡す](../../means/typescript/coordination.md#期限はエントリポイントのラッパーで一度だけ作り絶対時刻のまま下流へ渡す)（means/typescript/coordination.md）
  - [中断の原因は、拒否の `name` でなく、どのシグナルが `aborted` かで決める](../../means/typescript/coordination.md#中断の原因は拒否の-name-でなくどのシグナルが-aborted-かで決める)（means/typescript/coordination.md）
- [delegate-to-language-async](./delegate-to-language-async.md)
  - [domain は同期の関数に保ち、host が公開する非同期 API は Task を返す](../../means/csharp/coordination.md#domain-は同期の関数に保ちhost-が公開する非同期-api-は-task-を返す)（means/csharp/coordination.md）
  - [非同期の経路は `await` でつなぎ、同期的に待たない](../../means/csharp/coordination.md#非同期の経路は-await-でつなぎ同期的に待たない)（means/csharp/coordination.md）
  - [SynchronizationContext を持つ host から呼ばれるライブラリの `await` には `ConfigureAwait(false)` を付ける](../../means/csharp/coordination.md#synchronizationcontext-を持つ-host-から呼ばれるライブラリの-await-には-configureawaitfalse-を付ける)（means/csharp/coordination.md）
  - [非同期のランタイムは Tokio 一つにする](../../means/rust/coordination.md#非同期のランタイムは-tokio-一つにする)（means/rust/coordination.md）
- [isolate-blocking-work](./isolate-blocking-work.md)
  - [非同期の経路は `await` でつなぎ、同期的に待たない](../../means/csharp/coordination.md#非同期の経路は-await-でつなぎ同期的に待たない)（means/csharp/coordination.md）
  - [`spawn_blocking` はパーミットを取る共通ラッパーからだけ呼ぶ](../../means/rust/coordination.md#spawn_blocking-はパーミットを取る共通ラッパーからだけ呼ぶ)（means/rust/coordination.md）
  - [重い同期の計算は Web Worker へ移す](../../means/typescript/coordination.md#重い同期の計算は-web-worker-へ移す)（means/typescript/coordination.md）

<!-- generated:end -->
