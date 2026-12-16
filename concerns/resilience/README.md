# resilience

resilience が守るのは、リモートの依存先が止まるか遅れるか、流入が処理の限界を超えても、受け付けたジョブを失わず、その依存を使わない処理まで止めないことである。これが壊れると、一つの依存の停止で接続やスロットが尽きて全体が止まり、保存できなかったジョブを呼び出し側が受領済みと信じ、重ねた再試行が障害を広げる。
最適化するのは、上限に達したら明示的に拒み、再試行を一つの上限で数え、代替を平常時から通る経路で用意して、障害の間も平常と同じ経路で応えることである。

- 対象: リモートの依存先の障害と過負荷への耐え方、失敗した操作の自動の再試行の置き場と予算（期限の意味と伝播は concurrency、停止をまたぐ試行回数の永続化は workflow、再試行で重なる副作用を一度だけにすることは idempotency、可用性と遅延と容量の目標は service-levels、データとデプロイ先を失ったときの復旧は recovery）
- 前提: 常に

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 上限に達したエンドポイントとキューは、新しい流入をどう扱うか。 | [上限に達したエンドポイントは新しい流入を明示的に拒み、受領済みと誤認させない](./admission-control.md) | 必須 | 常に |
| 量を制御できない入力に対して、流入、同時実行、滞留をどう抑えるか。 | [制御できない入力に対して、流入と同時実行と滞留に上限を置く](./bounded-concurrency-backpressure.md) | 必須 | 常に |
| 複数の呼び出し主体が共有するエンドポイントの量の上限を、何で数え、超えた主体に何を返すか。 | [共有するエンドポイントの量の上限は呼び出し主体ごとにコストで数え、超えたらどの上限に当たったかと待つ時間を返す](./client-quotas.md) | 既定 | `利用者: 特定の人 / 不特定多数` |
| 外部依存の呼び出しのタイムアウト、一回の実行の中の再試行、サーキットブレーカー、接続の寿命をどこでどう扱うか。 | [外部依存の呼び出しは、port をラップするレイヤーでタイムアウトと再試行とサーキットブレーカーを扱う](./dependency-call-control.md) | 既定 | 常に |
| 障害時のフェイルオーバーを自動にするか人の判断にするか、元のシステムへいつ戻すか。 | [障害時のフェイルオーバーを自動にするかは判断を待てる時間と隔離の確実さで決め、元のシステムへは再同期と照合の結果を条件に戻す](./failover-automation.md) | 既定 | 常に |
| 一つのリモートの依存先の障害が、その依存を使わない処理まで止めないようにどう閉じ込めるか。 | [独立に失敗するリモートの依存先の障害は、依存先ごとのバルクヘッドに閉じ込める](./failure-containment.md) | 既定 | 常に |
| 依存の障害に備える代替の経路を、どう用意し、どう確かめるか。 | [代替は平常時から使う経路で用意し、障害のときだけ動く経路を置かない](./no-untested-fallback.md) | 既定 | 常に |
| 失敗した操作の自動の再試行を、どこに置き、どの失敗に、何回まで行うか。 | [再試行は、一回の実行の中と、実行をまたぐ再実行のそれぞれで一箇所に置き、全体の試行回数を一つの上限で数える](./retry-budget.md) | 既定 | 常に |

### 手段

- [admission-control](./admission-control.md)
  - [量の上限で拒む応答は 429 に Retry-After と当たった上限を付け、本文の解析より前に返す](../../means/http.md#量の上限で拒む応答は-429-に-retry-after-と当たった上限を付け本文の解析より前に返す)（means/http.md）
  - [入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせず、サービスメッシュは各サービスで揃えきれなくなるまで導入しない](../../means/skeleton/deploy/layout.md#入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせずサービスメッシュは各サービスで揃えきれなくなるまで導入しない)（means/skeleton/deploy/layout.md）
  - [レート制限のキーと重みは throttle の adapter に置き、カウンターはプロセスの外の一時データのストアに置く](../../means/skeleton/surfaces/server/layout.md#レート制限のキーと重みは-throttle-の-adapter-に置きカウンターはプロセスの外の一時データのストアに置く)（means/skeleton/surfaces/server/layout.md）
- [bounded-concurrency-backpressure](./bounded-concurrency-backpressure.md)
  - [並行の数に上限を置き、パーミットを取ってからジョブを開始する](../../means/csharp/coordination.md#並行の数に上限を置きパーミットを取ってからジョブを開始する)（means/csharp/coordination.md）
  - [`spawn_blocking` はパーミットを取る共通ラッパーからだけ呼ぶ](../../means/rust/coordination.md#spawn_blocking-はパーミットを取る共通ラッパーからだけ呼ぶ)（means/rust/coordination.md）
  - [外部からの要求を並行して処理するタスクは、起動の前に Semaphore のパーミットを取る](../../means/rust/coordination.md#外部からの要求を並行して処理するタスクは起動の前に-semaphore-のパーミットを取る)（means/rust/coordination.md）
  - [apalis の worker では、並行度を `concurrency` のレイヤーに、停止を `Monitor` に所有させる](../../means/rust/coordination.md#apalis-の-worker-では並行度を-concurrency-のレイヤーに停止を-monitor-に所有させる)（means/rust/coordination.md）
  - [レート制限のキーと重みは throttle の adapter に置き、カウンターはプロセスの外の一時データのストアに置く](../../means/skeleton/surfaces/server/layout.md#レート制限のキーと重みは-throttle-の-adapter-に置きカウンターはプロセスの外の一時データのストアに置く)（means/skeleton/surfaces/server/layout.md）
  - [タスクグループは一つの `AbortController` に束ね、`Err` でも兄弟を止めて全ての子を待ち合わせる](../../means/typescript/coordination.md#タスクグループは一つの-abortcontroller-に束ねerr-でも兄弟を止めて全ての子を待ち合わせる)（means/typescript/coordination.md）
- [client-quotas](./client-quotas.md)
  - [量の上限で拒む応答は 429 に Retry-After と当たった上限を付け、本文の解析より前に返す](../../means/http.md#量の上限で拒む応答は-429-に-retry-after-と当たった上限を付け本文の解析より前に返す)（means/http.md）
  - [レート制限のキーと重みは throttle の adapter に置き、カウンターはプロセスの外の一時データのストアに置く](../../means/skeleton/surfaces/server/layout.md#レート制限のキーと重みは-throttle-の-adapter-に置きカウンターはプロセスの外の一時データのストアに置く)（means/skeleton/surfaces/server/layout.md）
- [dependency-call-control](./dependency-call-control.md)
  - [呼び出しごとの上限は adapter が設け、呼び出し側のキャンセル、自分の上限、それ以外の順に原因を決める](../../means/csharp/coordination.md#呼び出しごとの上限は-adapter-が設け呼び出し側のキャンセル自分の上限それ以外の順に原因を決める)（means/csharp/coordination.md）
- [retry-budget](./retry-budget.md)
  - [自動の再試行は 408、429、502、503、504 と接続の失敗とタイムアウトに限り、Retry-After より短い間隔で送らない](../../means/http.md#自動の再試行は-408429502503504-と接続の失敗とタイムアウトに限りretry-after-より短い間隔で送らない)（means/http.md）
  - [apalis のハンドラーは、業務の結果と処理済みの記録を同じ Transaction に書き、キーはジョブの識別子でなく意図の識別子にする](../../means/rust/connection.md#apalis-のハンドラーは業務の結果と処理済みの記録を同じ-transaction-に書きキーはジョブの識別子でなく意図の識別子にする)（means/rust/connection.md）
  - [外部の副作用は port を通し、停止をまたぐ再試行の状態は進行の状態として port から永続化する](../../means/skeleton/core/application.md#外部の副作用は-port-を通し停止をまたぐ再試行の状態は進行の状態として-port-から永続化する)（means/skeleton/core/application.md）
  - [入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせず、サービスメッシュは各サービスで揃えきれなくなるまで導入しない](../../means/skeleton/deploy/layout.md#入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせずサービスメッシュは各サービスで揃えきれなくなるまで導入しない)（means/skeleton/deploy/layout.md）

<!-- generated:end -->
