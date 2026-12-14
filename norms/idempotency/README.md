# idempotency

idempotency は、重複した要求と再実行をどう見分け、効果を一度分にするかを決める規範の群である。
再試行、再配送、停止からの再開、行き止まりからの再投入、利用者の再送信によって、同じ意図の操作は二度以上実行されうる。
系が保証するのは実行を一度にすることではなく、効果を一度分にすることで、この群は意図を識別する鍵とその範囲、適用済みの記録とその寿命、消費の側の処理済みの記録を持つ。

この「少なくとも一度の実行を前提にした効果の一度化」の部品は群をまたぐ。
記録を状態と同じコミットに含めることは [consistency](../consistency/README.md)、コミットの後の効果と行き止まりは [messaging](../messaging/README.md)、再試行の階層と上限は [resilience](../resilience/README.md)、進行の状態と補償は [workflow](../workflow/README.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [適用済みの記録は、同じ鍵の再実行が届きうる最長の期間が過ぎるまで刈り取らない](./applied-record-lifetime.md) | 必須 | [idempotent-operations](./idempotent-operations.md) の適用済みの記録か、消費の処理済みの記録を刈り取る系。 |
| [呼び出し側が指定する冪等の鍵は、操作と要求者の範囲で一意にし、内容の違う再利用を conflict で拒む](./idempotency-key-scope.md) | 必須 | 呼び出し側が鍵を指定する操作（公開の API、配布したクライアント、browser 拡張からの要求）。 |
| [同じ意図の再実行では、意図を識別する鍵で重複を見分け、効果を一度分にする](./idempotent-operations.md) | 必須 | 再実行の経路を持つ書き込みか外部効果。 |
| [鍵も照会も無い外部効果は、結果不明のときに重複と欠落のどちらを許すかを効果ごとに一か所で決め、再送と配送はその決定に従う](./unverifiable-effect-outcome.md) | 必須 | [idempotent-operations](./idempotent-operations.md) が効く外部効果のうち、相手が意図の鍵を受け付けず、結果を照会する手段も無いもの。 |
| [消費の重複は、consumer のデータストアに置く処理済みの記録の挿入で見分ける](./durable-inbox.md) | 既定 | idempotent-operations が効く消費（broker、job の queue、webhook の受信）で、処理が元から冪等ではなく、重複した効果が consumer の状態か外部に残ること。 |

### 手段

- [idempotency-key-scope](./idempotency-key-scope.md)
  - [呼び出し側が意図を識別する冪等の鍵は、コマンドの項目にする](../../structure/core/application.md#呼び出し側が意図を識別する冪等の鍵はコマンドの項目にする)（structure/core/application.md）
  - [冪等の鍵の範囲の列はすべて NOT NULL にし、範囲と鍵の組を一意制約にする](../../tools/platforms/postgresql.md#冪等の鍵の範囲の列はすべて-not-null-にし範囲と鍵の組を一意制約にする)（tools/platforms/postgresql.md）
- [idempotent-operations](./idempotent-operations.md)
  - [重複の判定は、意図の鍵への一意制約付きの挿入の影響行数で行う](../../languages/csharp/connection.md#重複の判定は意図の鍵への一意制約付きの挿入の影響行数で行う)（languages/csharp/connection.md）
  - [apalis の handler は、業務の結果と処理済みの記録を同じ Transaction に書き、鍵は job の識別子でなく意図の識別子にする](../../languages/rust/connection.md#apalis-の-handler-は業務の結果と処理済みの記録を同じ-transaction-に書き鍵は-job-の識別子でなく意図の識別子にする)（languages/rust/connection.md）
  - [重複の判定は、一意制約への INSERT ... ON CONFLICT DO NOTHING の rows_affected で行う](../../languages/rust/connection.md#重複の判定は一意制約への-insert--on-conflict-do-nothing-の-rows_affected-で行う)（languages/rust/connection.md）
  - [消費の重複は、consumer のデータストアに置く処理済みの記録の挿入で見分ける](./durable-inbox.md)（norms/idempotency/durable-inbox.md）
  - [呼び出し側が意図を識別する冪等の鍵は、コマンドの項目にする](../../structure/core/application.md#呼び出し側が意図を識別する冪等の鍵はコマンドの項目にする)（structure/core/application.md）
  - [再実行と取り消しの結果は、業務の確定の前か後かを区別して表示する](../../structure/surfaces/console/layout.md#再実行と取り消しの結果は業務の確定の前か後かを区別して表示する)（structure/surfaces/console/layout.md）
  - [業務の時刻の予約は、予約時刻と冪等の鍵を持つ job として durable な queue に置く](../../structure/surfaces/worker/layout.md#業務の時刻の予約は予約時刻と冪等の鍵を持つ-job-として-durable-な-queue-に置く)（structure/surfaces/worker/layout.md）
  - [schedule は、起動の宣言が持つ周期の式から予定時刻を得て、予定時刻の鍵と処理済みの予定時刻を冪等の記録の store に置く](../../structure/surfaces/worker/layout.md#schedule-は起動の宣言が持つ周期の式から予定時刻を得て予定時刻の鍵と処理済みの予定時刻を冪等の記録の-store-に置く)（structure/surfaces/worker/layout.md）
  - [定時起動は systemd の timer で宣言し、一度だけの実行は予定時刻の鍵で守る](../../tools/platforms/nixos.md#定時起動は-systemd-の-timer-で宣言し一度だけの実行は予定時刻の鍵で守る)（tools/platforms/nixos.md）
  - [重複の判定は一意制約への INSERT ... ON CONFLICT DO NOTHING で行う](../../tools/platforms/postgresql.md#重複の判定は一意制約への-insert--on-conflict-do-nothing-で行う)（tools/platforms/postgresql.md）
- [durable-inbox](./durable-inbox.md)
  - [消費の重複は、業務の結果と同じトランザクションに書く処理済みの記録で見分ける](../../languages/csharp/publication.md#消費の重複は業務の結果と同じトランザクションに書く処理済みの記録で見分ける)（languages/csharp/publication.md）
  - [apalis の handler は、業務の結果と処理済みの記録を同じ Transaction に書き、鍵は job の識別子でなく意図の識別子にする](../../languages/rust/connection.md#apalis-の-handler-は業務の結果と処理済みの記録を同じ-transaction-に書き鍵は-job-の識別子でなく意図の識別子にする)（languages/rust/connection.md）

<!-- generated:end -->
