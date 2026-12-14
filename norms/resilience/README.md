# resilience

resilience は、遠隔の依存の障害と過負荷にどう耐えるかを決める規範の群である。
外部依存の呼び出しに期限と再試行と遮断を持たせ、障害をその依存の区画に閉じ、再試行を一つの上限で数える。
制御できない流入、同時実行、滞留には上限を置き、上限に達したら明示的に拒む。共有する入口の量は呼び出しの主体ごとに数える。
代替は平常時から通る経路で用意し、障害時の切り替えを自動にするかと元の系へ戻す条件を決める。

期限の意味と伝播は [concurrency](../concurrency/README.md)、再試行で重なる効果を一度分にすることは [idempotency](../idempotency/README.md)、可用性、遅延、容量の目標は [reliability](../reliability/README.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [上限に達した入口は新しい流入を明示的に拒み、受領済みと誤認させない](./admission-control.md) | 必須 | 上限を持つ入口と内部の queue。 |
| [制御できない入力に対して、流入と同時実行と滞留に上限を置く](./bounded-concurrency-backpressure.md) | 必須 | 入力の量を系が制御できない源から処理を起こす場合。 |
| [共有する入口の量の上限は呼び出しの主体ごとに費用で数え、超えたらどの上限に当たったかと待つ時間を返す](./client-quotas.md) | 既定 | 複数の呼び出しの主体（利用者、API の鍵、tenant）が一つの入口と容量を共有する系。 |
| [外部依存の呼び出しは、port を包む層で期限と再試行と遮断を持つ](./dependency-call-control.md) | 既定 | プロセスの外の依存（ネットワークの先のサービス、データストア、broker）を、止まりうるか失敗しうる呼び出しで使う箇所。 |
| [障害時の切り替えを自動にするかは判断を待てる時間と隔離の確かさで決め、元の系へは再同期と照合を確かめてから戻す](./failover-automation.md) | 既定 | 障害のときに冗長な系、待機系、複製の主へ処理か書き込みを切り替える構成。 |
| [独立に失敗する遠隔の依存の障害は、その依存の区画に閉じる](./failure-containment.md) | 既定 | 独立に失敗する遠隔の依存（外部のサービス、データストア、複数の処理が共用する broker）が複数あり、それらが呼び出しの資源を共有する系。 |
| [代替は平常時から通る経路で用意し、障害のときだけ動く経路を置かない](./no-untested-fallback.md) | 既定 | 依存の障害に備えて経路を足すときと、依存の障害で平常時の経路へ平常より多い量が流れる系。 |
| [再試行は、一回の実行の中と実行をまたぐ再実行のそれぞれで一箇所に置き、全体の試行を一つの上限で数える](./retry-budget.md) | 既定 | 失敗した操作を自動で繰り返す経路。 |

### 手段

- [admission-control](./admission-control.md)
  - [入口の横断の処理は reverse proxy か gateway の宣言に置いて業務の判断を持たせず、サービスメッシュは各サービスで揃えきれなくなるまで置かない](../../structure/deploy/layout.md#入口の横断の処理は-reverse-proxy-か-gateway-の宣言に置いて業務の判断を持たせずサービスメッシュは各サービスで揃えきれなくなるまで置かない)（structure/deploy/layout.md）
  - [流入制限のカウンタは bff/throttle の adapter から一時データの store に置き、超えた要求は 429 で拒む](../../structure/surfaces/server/layout.md#流入制限のカウンタは-bffthrottle-の-adapter-から一時データの-store-に置き超えた要求は-429-で拒む)（structure/surfaces/server/layout.md）
- [bounded-concurrency-backpressure](./bounded-concurrency-backpressure.md)
  - [並行の数に上限を置き、permit を取ってから仕事を開始する](../../languages/csharp/coordination.md#並行の数に上限を置きpermit-を取ってから仕事を開始する)（languages/csharp/coordination.md）
  - [spawn_blocking は permit を取る共通 wrapper からだけ呼ぶ](../../languages/rust/coordination.md#spawn_blocking-は-permit-を取る共通-wrapper-からだけ呼ぶ)（languages/rust/coordination.md）
  - [需要を並行して処理する task は、起動の前に Semaphore の permit を取る](../../languages/rust/coordination.md#需要を並行して処理する-task-は起動の前に-semaphore-の-permit-を取る)（languages/rust/coordination.md）
  - [apalis の worker は、並行度を concurrency の層で、停止を Monitor で所有させる](../../languages/rust/coordination.md#apalis-の-worker-は並行度を-concurrency-の層で停止を-monitor-で所有させる)（languages/rust/coordination.md）
  - [並行の組は一つの AbortController に束ね、Err でも兄弟を止めて全員に合流する](../../languages/typescript/coordination.md#並行の組は一つの-abortcontroller-に束ねerr-でも兄弟を止めて全員に合流する)（languages/typescript/coordination.md）
  - [流入制限のカウンタは bff/throttle の adapter から一時データの store に置き、超えた要求は 429 で拒む](../../structure/surfaces/server/layout.md#流入制限のカウンタは-bffthrottle-の-adapter-から一時データの-store-に置き超えた要求は-429-で拒む)（structure/surfaces/server/layout.md）
- [client-quotas](./client-quotas.md)
  - [流入制限のカウンタは bff/throttle の adapter から一時データの store に置き、超えた要求は 429 で拒む](../../structure/surfaces/server/layout.md#流入制限のカウンタは-bffthrottle-の-adapter-から一時データの-store-に置き超えた要求は-429-で拒む)（structure/surfaces/server/layout.md）
- [dependency-call-control](./dependency-call-control.md)
  - [呼び出しごとの上限は adapter が設け、呼び出し側の取り消し、自分の上限、それ以外の順に原因を決める](../../languages/csharp/coordination.md#呼び出しごとの上限は-adapter-が設け呼び出し側の取り消し自分の上限それ以外の順に原因を決める)（languages/csharp/coordination.md）
- [retry-budget](./retry-budget.md)
  - [apalis の handler は、業務の結果と処理済みの記録を同じ Transaction に書き、鍵は job の識別子でなく意図の識別子にする](../../languages/rust/connection.md#apalis-の-handler-は業務の結果と処理済みの記録を同じ-transaction-に書き鍵は-job-の識別子でなく意図の識別子にする)（languages/rust/connection.md）
  - [外部の副作用は port を通し、停止をまたぐ再試行の状態は進行の状態として port から永続化する](../../structure/core/application.md#外部の副作用は-port-を通し停止をまたぐ再試行の状態は進行の状態として-port-から永続化する)（structure/core/application.md）
  - [入口の横断の処理は reverse proxy か gateway の宣言に置いて業務の判断を持たせず、サービスメッシュは各サービスで揃えきれなくなるまで置かない](../../structure/deploy/layout.md#入口の横断の処理は-reverse-proxy-か-gateway-の宣言に置いて業務の判断を持たせずサービスメッシュは各サービスで揃えきれなくなるまで置かない)（structure/deploy/layout.md）

<!-- generated:end -->
