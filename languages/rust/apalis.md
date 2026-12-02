# apalis

## 用途

PostgreSQL に閉じた durable な job の queue と、業務のデータが決める時刻の予約。

## 採用

apalis と apalis-postgres を既定にする。前提は、PostgreSQL を持ち、背景処理を Rust の worker で行うこと。
外部の broker、durable workflow の基盤、message bus としては使わない。
固定の時刻と間隔の起動は apalis-cron などの cron の scheduler で組まず、実行基盤の定時起動から [worker](../../structure/surfaces/worker/layout.md) の schedule の入口が受ける。
handler の依存は `Data` の extractor で受け、handler の中で生成しない。
worker の並行度、panic、停止は [coordination](./coordination.md)、payload の decode は [translation](./translation.md)、queue の migration の適用は [sqlx-cli](./sqlx-cli.md) にある。

現行の設定（2026-12-02 確認、apalis 1.3.0、apalis-postgres 1.2.0）:

- worker は handler の future を自身の中で並行に poll し、`concurrency` の層を付けない限り上限を持たない。上限に達すると backend からの取り出しが止まる。
- `.parallelize(tokio::spawn)` を付けると handler ごとに task が分かれ、一つの handler の panic が同じ worker の他の handler を止めない。
- `catch_panic` の層は panic を `AbortError` に写し、retry の層は `AbortError` と `Killed` の job を再試行しない。
- `Monitor::shutdown_timeout` を設定すると、その時間で実行中の handler を残して run が返る。
- apalis-postgres は試行の回数を job の表の `attempts` と `max_attempts`（既定 25）に持ち、停止で取り残された job の再投入でも `attempts` を増やす。実行をまたぐ再実行の回数は、停止をまたいでこの表が数える。
- job の表は `(job_type, idempotency_key)` の一意索引を持ち、同じ `idempotency_key` の二度目の push を一意違反で拒む。task の識別子は、push で指定しなければ ulid で振られる。
- queue の migration は `PostgresStorage::migrations()` の `Migrator` で、worker の起動でなく配備の task から適用する。

## 判断基準

- queue と予約を既存の PostgreSQL に閉じ、外部の broker を開かないこと。
- backend が [sqlx](./sqlx.md) と同じ系の SQL クライアントを使うこと。
- handler の並行度、panic の扱い、停止の合流を worker の設定で所有できること。

## 撤回の契機

- 保守の停止。
- PostgreSQL の backend の提供の終了。
- major の版の変更（worker と backend の API が変わる）。

## 上流の再配送に頼れない受信は、apalis-postgres へ push してコミットしてから受領を返す

- 実現する: [durable-receipt](../../concerns/messaging/durable-receipt.md)
- 判定:
  - push の完了を待たずに、上流へ 2xx か ack を返している。
  - 受領を返した仕事を `MemoryStorage` に置いている。

## handler は、業務の結果と処理済みの記録を同じ Transaction に書き、鍵は job の識別子でなく意図の識別子にする

handler は、意図の識別子（event の識別子と消費の契約の範囲、業務の同一性）を鍵にした処理済みの記録を、業務の結果と同じ sqlx の `Transaction` に挿入する。push で指定しない task の識別子は push ごとに振られ、上流が同じ意図を再び push すると別の値になるので鍵にしない。
業務の事実から導く予約と push には、意図の識別子を `idempotency_key` に付ける。
実行をまたぐ再実行の回数は retry の層と job の表が数え、port の層の再試行の回数はその内訳として数える。

- 実現する: [durable-inbox](../../concerns/messaging/durable-inbox.md)、[idempotent-operations](../../concerns/resilience/idempotent-operations.md)、[retry-budget](../../concerns/resilience/retry-budget.md)
- 判定:
  - 処理済みの記録の鍵が、push ごとに振られる apalis の task の識別子になっている。
  - 同じ業務の事実から導く予約を、`idempotency_key` を付けずに push している。
  - 処理済みの記録を、業務の結果と別の `Transaction` か、結果の後に書いている。
  - retry の層と port の層の再試行が、全体の上限の外でそれぞれ独立に数えている。
