# resilience

resilience は、リモートの依存先の障害と過負荷にどう耐えるかを決める規範のグループである。
外部依存の呼び出しに期限と再試行とサーキットブレーカーを設け、障害を依存ごとのバルクヘッドに閉じ込め、再試行を一つの上限で数える。
制御できない流入、同時実行、滞留には上限を置き、上限に達したら明示的に拒む。共有するエンドポイントの量は呼び出しの主体ごとに数える。
代替手段は平常時から使われる経路で用意し、障害時の切り替えを自動にするかどうかと、元のシステムへ戻す条件を決める。

期限の意味と伝播は [concurrency](../concurrency/README.md)、再試行で重なる副作用が一度だけ起きるようにすることは [idempotency](../idempotency/README.md)、可用性、遅延、容量の目標は [service-levels](../service-levels/README.md)、データとデプロイ先を失ったときの復旧は [recovery](../recovery/README.md) が扱う。

- 対象: リモートの依存先の障害と過負荷への耐え方
- 前提: 常に

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [上限に達したエンドポイントは新しい流入を明示的に拒み、受領済みと誤認させない](./admission-control.md) | 必須 | 上限を持つエンドポイントと内部のキュー。 |
| [制御できない入力に対して、流入と同時実行と滞留に上限を置く](./bounded-concurrency-backpressure.md) | 必須 | 入力の量をシステムが制御できないソースから処理を起こす場合。 |
| [共有するエンドポイントの量の上限は呼び出し主体ごとにコストで数え、超えたらどの上限に当たったかと待つ時間を返す](./client-quotas.md) | 既定 | 複数の呼び出し主体（利用者、API キー、テナント）が一つのエンドポイントと容量を共有するシステム。 |
| [外部依存の呼び出しは、port をラップするレイヤーでタイムアウトと再試行とサーキットブレーカーを扱う](./dependency-call-control.md) | 既定 | プロセス外の依存（ネットワーク先のサービス、データストア、ブローカー）を、停止または失敗しうる呼び出しで使う箇所。 |
| [障害時のフェイルオーバーを自動にするかは判断を待てる時間と隔離の確実さで決め、元のシステムへは再同期と照合を確かめてから戻す](./failover-automation.md) | 既定 | 障害時に冗長なシステム、待機系、レプリケーションのプライマリへ処理か書き込みを切り替える構成。 |
| [独立に失敗するリモートの依存先の障害は、依存先ごとのバルクヘッドに閉じ込める](./failure-containment.md) | 既定 | 独立に失敗するリモートの依存先（外部のサービス、データストア、複数の処理が共用するブローカー）が複数あり、それらが呼び出しのリソースを共有するシステム。 |
| [代替は平常時から使う経路で用意し、障害のときだけ動く経路を置かない](./no-untested-fallback.md) | 既定 | 依存の障害に備えて経路を足すとき、および依存の障害で平常時の経路へ平常より多い量が流れるシステム。 |
| [再試行は、一回の実行の中と、実行をまたぐ再実行のそれぞれで一箇所に置き、全体の試行回数を一つの上限で数える](./retry-budget.md) | 既定 | 失敗した操作を自動で繰り返す経路。 |

### 手段

- [admission-control](./admission-control.md)
  - [入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせず、サービスメッシュは各サービスで揃えきれなくなるまで導入しない](../../means/skeleton/deploy/layout.md#入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせずサービスメッシュは各サービスで揃えきれなくなるまで導入しない)（means/skeleton/deploy/layout.md）
  - [レート制限のカウンターは bff/throttle の adapter から一時データのストアに置き、超えた要求は 429 で拒む](../../means/skeleton/surfaces/server/layout.md#レート制限のカウンターは-bffthrottle-の-adapter-から一時データのストアに置き超えた要求は-429-で拒む)（means/skeleton/surfaces/server/layout.md）
- [bounded-concurrency-backpressure](./bounded-concurrency-backpressure.md)
  - [並行の数に上限を置き、パーミットを取ってからジョブを開始する](../../means/csharp/coordination.md#並行の数に上限を置きパーミットを取ってからジョブを開始する)（means/csharp/coordination.md）
  - [`spawn_blocking` はパーミットを取る共通ラッパーからだけ呼ぶ](../../means/rust/coordination.md#spawn_blocking-はパーミットを取る共通ラッパーからだけ呼ぶ)（means/rust/coordination.md）
  - [外部からの要求を並行して処理するタスクは、起動の前に Semaphore のパーミットを取る](../../means/rust/coordination.md#外部からの要求を並行して処理するタスクは起動の前に-semaphore-のパーミットを取る)（means/rust/coordination.md）
  - [apalis の worker では、並行度を `concurrency` のレイヤーに、停止を `Monitor` に所有させる](../../means/rust/coordination.md#apalis-の-worker-では並行度を-concurrency-のレイヤーに停止を-monitor-に所有させる)（means/rust/coordination.md）
  - [レート制限のカウンターは bff/throttle の adapter から一時データのストアに置き、超えた要求は 429 で拒む](../../means/skeleton/surfaces/server/layout.md#レート制限のカウンターは-bffthrottle-の-adapter-から一時データのストアに置き超えた要求は-429-で拒む)（means/skeleton/surfaces/server/layout.md）
  - [タスクグループは一つの `AbortController` に束ね、`Err` でも兄弟を止めて全ての子を待ち合わせる](../../means/typescript/coordination.md#タスクグループは一つの-abortcontroller-に束ねerr-でも兄弟を止めて全ての子を待ち合わせる)（means/typescript/coordination.md）
- [client-quotas](./client-quotas.md)
  - [レート制限のカウンターは bff/throttle の adapter から一時データのストアに置き、超えた要求は 429 で拒む](../../means/skeleton/surfaces/server/layout.md#レート制限のカウンターは-bffthrottle-の-adapter-から一時データのストアに置き超えた要求は-429-で拒む)（means/skeleton/surfaces/server/layout.md）
- [dependency-call-control](./dependency-call-control.md)
  - [呼び出しごとの上限は adapter が設け、呼び出し側のキャンセル、自分の上限、それ以外の順に原因を決める](../../means/csharp/coordination.md#呼び出しごとの上限は-adapter-が設け呼び出し側のキャンセル自分の上限それ以外の順に原因を決める)（means/csharp/coordination.md）
- [retry-budget](./retry-budget.md)
  - [apalis のハンドラーは、業務の結果と処理済みの記録を同じ Transaction に書き、キーはジョブの識別子でなく意図の識別子にする](../../means/rust/connection.md#apalis-のハンドラーは業務の結果と処理済みの記録を同じ-transaction-に書きキーはジョブの識別子でなく意図の識別子にする)（means/rust/connection.md）
  - [外部の副作用は port を通し、停止をまたぐ再試行の状態は進行の状態として port から永続化する](../../means/skeleton/core/application.md#外部の副作用は-port-を通し停止をまたぐ再試行の状態は進行の状態として-port-から永続化する)（means/skeleton/core/application.md）
  - [入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせず、サービスメッシュは各サービスで揃えきれなくなるまで導入しない](../../means/skeleton/deploy/layout.md#入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせずサービスメッシュは各サービスで揃えきれなくなるまで導入しない)（means/skeleton/deploy/layout.md）

<!-- generated:end -->
