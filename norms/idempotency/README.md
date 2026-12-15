# idempotency

idempotency は、重複した要求と再実行をどう見分け、副作用が一度だけ起きるようにするかを決める規範のグループである。
再試行、再配信、停止からの再開、デッドレターキューからの再投入、利用者の再送信によって、同じ意図の操作は二度以上実行されうる。
システムが保証するのは実行を一度にすることではなく、副作用が一度だけ起きるようにすることである。このグループは、意図を識別するキーとその範囲、適用済みの記録とその寿命、コンシューマー側の処理済みの記録を扱う。

「少なくとも一度実行されることを前提に、副作用が一度だけ起きるようにする」ための要素はグループをまたぐ。
記録を状態と同じコミットに含めることは [consistency](../consistency/README.md)、コミット後の副作用とデッドレターキューは [messaging](../messaging/README.md)、再試行の階層と上限は [resilience](../resilience/README.md)、進行の状態と補償は [workflow](../workflow/README.md) が扱う。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [適用済みの記録は、同じキーの再実行が届きうる最長の期間が過ぎるまで削除しない](./applied-record-lifetime.md) | 必須 | [idempotent-operations](./idempotent-operations.md) の適用済みの記録か、コンシューマー側の処理済みの記録を削除するシステム。 |
| [呼び出し側が指定する冪等キーは、操作と要求者の範囲で一意にし、内容の違う再利用を競合で拒否する](./idempotency-key-scope.md) | 必須 | 呼び出し側がキーを指定する操作（公開の API、配布したクライアント、ブラウザ拡張からの要求）。 |
| [同じ意図の再実行では、意図を識別するキーで重複を見分け、副作用が一度だけ起きるようにする](./idempotent-operations.md) | 必須 | 再実行の経路がある書き込みか外部への副作用。 |
| [キーも照会の手段も無い外部への副作用は、結果不明のときに重複と欠落のどちらを許すかを副作用ごとに一か所で決め、再送と配信はその決定に従う](./unverifiable-effect-outcome.md) | 必須 | [idempotent-operations](./idempotent-operations.md) が適用される外部への副作用のうち、相手が意図のキーを受け付けず、結果を照会する手段も無いもの。 |
| [消費の重複は、コンシューマーのデータストアに処理済みの記録を挿入して見分ける](./durable-inbox.md) | 既定 | idempotent-operations が適用される消費（ブローカー、ジョブのキュー、Webhook の受信）で、処理が元から冪等ではなく、重複した副作用がコンシューマーの状態か外部に残ること。 |

### 手段

- [idempotency-key-scope](./idempotency-key-scope.md)
  - [呼び出し側が意図を識別する冪等キーは、コマンドの項目にする](../../structure/core/application.md#呼び出し側が意図を識別する冪等キーはコマンドの項目にする)（structure/core/application.md）
  - [冪等キーの範囲の列はすべて NOT NULL にし、範囲とキーの組を一意制約にする](../../tools/platforms/postgresql.md#冪等キーの範囲の列はすべて-not-null-にし範囲とキーの組を一意制約にする)（tools/platforms/postgresql.md）
- [idempotent-operations](./idempotent-operations.md)
  - [重複の判定は、意図のキーに一意制約を付けた挿入の影響行数で行う](../../languages/csharp/connection.md#重複の判定は意図のキーに一意制約を付けた挿入の影響行数で行う)（languages/csharp/connection.md）
  - [apalis のハンドラーは、業務の結果と処理済みの記録を同じ Transaction に書き、キーはジョブの識別子でなく意図の識別子にする](../../languages/rust/connection.md#apalis-のハンドラーは業務の結果と処理済みの記録を同じ-transaction-に書きキーはジョブの識別子でなく意図の識別子にする)（languages/rust/connection.md）
  - [重複の判定は、一意制約への INSERT ... ON CONFLICT DO NOTHING の `rows_affected` で行う](../../languages/rust/connection.md#重複の判定は一意制約への-insert--on-conflict-do-nothing-の-rows_affected-で行う)（languages/rust/connection.md）
  - [消費の重複は、コンシューマーのデータストアに処理済みの記録を挿入して見分ける](./durable-inbox.md)（norms/idempotency/durable-inbox.md）
  - [呼び出し側が意図を識別する冪等キーは、コマンドの項目にする](../../structure/core/application.md#呼び出し側が意図を識別する冪等キーはコマンドの項目にする)（structure/core/application.md）
  - [再実行とキャンセルの結果は、業務の確定の前か後かを区別して表示する](../../structure/surfaces/console/layout.md#再実行とキャンセルの結果は業務の確定の前か後かを区別して表示する)（structure/surfaces/console/layout.md）
  - [業務上の時刻の予約は、予約時刻と冪等キーを持つジョブとして永続化したキューに置く](../../structure/surfaces/worker/layout.md#業務上の時刻の予約は予約時刻と冪等キーを持つジョブとして永続化したキューに置く)（structure/surfaces/worker/layout.md）
  - [schedule は、起動の宣言にある周期の式から予定時刻を得て、予定時刻のキーと処理済みの予定時刻を冪等性を記録するストアに置く](../../structure/surfaces/worker/layout.md#schedule-は起動の宣言にある周期の式から予定時刻を得て予定時刻のキーと処理済みの予定時刻を冪等性を記録するストアに置く)（structure/surfaces/worker/layout.md）
  - [定時起動は systemd のタイマーで宣言し、一度だけの実行は予定時刻から導いたキーで守る](../../tools/platforms/nixos.md#定時起動は-systemd-のタイマーで宣言し一度だけの実行は予定時刻から導いたキーで守る)（tools/platforms/nixos.md）
  - [重複の判定は一意制約への INSERT ... ON CONFLICT DO NOTHING で行う](../../tools/platforms/postgresql.md#重複の判定は一意制約への-insert--on-conflict-do-nothing-で行う)（tools/platforms/postgresql.md）
- [durable-inbox](./durable-inbox.md)
  - [消費の重複は、業務の結果と同じトランザクションに書く処理済みの記録で見分ける](../../languages/csharp/publication.md#消費の重複は業務の結果と同じトランザクションに書く処理済みの記録で見分ける)（languages/csharp/publication.md）
  - [apalis のハンドラーは、業務の結果と処理済みの記録を同じ Transaction に書き、キーはジョブの識別子でなく意図の識別子にする](../../languages/rust/connection.md#apalis-のハンドラーは業務の結果と処理済みの記録を同じ-transaction-に書きキーはジョブの識別子でなく意図の識別子にする)（languages/rust/connection.md）

<!-- generated:end -->
