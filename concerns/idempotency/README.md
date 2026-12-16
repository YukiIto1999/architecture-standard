# idempotency

idempotency が守るのは、再試行、再配信、停止からの再開、デッドレターキューからの再投入、利用者の再送信で同じ意図の操作が二度以上実行されても、副作用が一度だけ起きることである。これが壊れると、二重の登録、課金、通知が状態と外部の相手に残り、別の要求者の結果が返るか、別の意図の要求が重複として黙って捨てられる。
最適化するのは、実行を一度に限ろうとせず、少なくとも一度の実行を前提に、意図を識別するキーと適用済みの記録の一回の読み書きで重複を見分けることである。

- 対象: 重複した要求と再実行の見分けと、副作用を一度だけにすること（記録を状態と同じコミットに含めることは consistency、コミットの後の副作用とデッドレターキューは messaging、再試行の階層と上限は resilience、進行の状態と補償は workflow）
- 前提: 常に

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 適用済みの記録を、いつ削除してよいか。 | [適用済みの記録は、同じキーの再実行が届きうる最長の期間が過ぎるまで削除しない](./applied-record-lifetime.md) | 必須 | 常に |
| 呼び出し側が指定する冪等キーを、どの範囲で一意にし、内容の違う再利用をどう扱うか。 | [呼び出し側が指定する冪等キーは、操作と要求者の範囲で一意にし、内容の違う再利用を競合で拒否する](./idempotency-key-scope.md) | 必須 | 常に |
| 同じ意図の操作が二度以上実行されるとき、副作用が一度だけ起きるようにどう見分けるか。 | [同じ意図の再実行では、意図を識別するキーで重複を見分け、副作用が一度だけ起きるようにする](./idempotent-operations.md) | 必須 | 常に |
| キーも照会の手段も無い外部への副作用で、結果が分からないとき、重複と欠落のどちらを許すか。 | [キーも照会の手段も無い外部への副作用は、結果不明のときに重複と欠落のどちらを許すかを副作用ごとに一か所で決め、再送と配信はその決定に従う](./unverifiable-effect-outcome.md) | 必須 | 常に |
| 消費の重複を、どこに置く記録で見分けるか。 | [消費の重複は、コンシューマーのデータストアに処理済みの記録を挿入して見分ける](./durable-inbox.md) | 既定 | 常に |

### 手段

- [idempotency-key-scope](./idempotency-key-scope.md)
  - [冪等キーの範囲の列はすべて NOT NULL にし、範囲とキーの組を一意制約にする](../../means/postgresql.md#冪等キーの範囲の列はすべて-not-null-にし範囲とキーの組を一意制約にする)（means/postgresql.md）
  - [呼び出し側が意図を識別する冪等キーは、コマンドの項目にする](../../means/skeleton/core/application.md#呼び出し側が意図を識別する冪等キーはコマンドの項目にする)（means/skeleton/core/application.md）
- [idempotent-operations](./idempotent-operations.md)
  - [再実行とキャンセルの結果は、業務の確定の前か後かを区別して表示する](../../means/cli.md#再実行とキャンセルの結果は業務の確定の前か後かを区別して表示する)（means/cli.md）
  - [重複の判定は、意図のキーに一意制約を付けた挿入の影響行数で行う](../../means/csharp/connection.md#重複の判定は意図のキーに一意制約を付けた挿入の影響行数で行う)（means/csharp/connection.md）
  - [定時起動は systemd のタイマーで宣言し、一度だけの実行は予定時刻から導いたキーで守る](../../means/nixos.md#定時起動は-systemd-のタイマーで宣言し一度だけの実行は予定時刻から導いたキーで守る)（means/nixos.md）
  - [重複の判定は一意制約への INSERT ... ON CONFLICT DO NOTHING で行う](../../means/postgresql.md#重複の判定は一意制約への-insert--on-conflict-do-nothing-で行う)（means/postgresql.md）
  - [apalis のハンドラーは、業務の結果と処理済みの記録を同じ Transaction に書き、キーはジョブの識別子でなく意図の識別子にする](../../means/rust/connection.md#apalis-のハンドラーは業務の結果と処理済みの記録を同じ-transaction-に書きキーはジョブの識別子でなく意図の識別子にする)（means/rust/connection.md）
  - [重複の判定は、一意制約への INSERT ... ON CONFLICT DO NOTHING の `rows_affected` で行う](../../means/rust/connection.md#重複の判定は一意制約への-insert--on-conflict-do-nothing-の-rows_affected-で行う)（means/rust/connection.md）
  - [呼び出し側が意図を識別する冪等キーは、コマンドの項目にする](../../means/skeleton/core/application.md#呼び出し側が意図を識別する冪等キーはコマンドの項目にする)（means/skeleton/core/application.md）
  - [業務上の時刻の予約は、予約時刻と冪等キーを持つジョブとして永続化したキューに置く](../../means/skeleton/surfaces/worker/layout.md#業務上の時刻の予約は予約時刻と冪等キーを持つジョブとして永続化したキューに置く)（means/skeleton/surfaces/worker/layout.md）
  - [schedule は、起動の宣言にある周期の式から予定時刻を得て、予定時刻のキーと処理済みの予定時刻を冪等性を記録するストアに置く](../../means/skeleton/surfaces/worker/layout.md#schedule-は起動の宣言にある周期の式から予定時刻を得て予定時刻のキーと処理済みの予定時刻を冪等性を記録するストアに置く)（means/skeleton/surfaces/worker/layout.md）
- [unverifiable-effect-outcome](./unverifiable-effect-outcome.md)
  - [自動の再試行は 408、429、502、503、504 と接続の失敗とタイムアウトに限り、Retry-After より短い間隔で送らない](../../means/http.md#自動の再試行は-408429502503504-と接続の失敗とタイムアウトに限りretry-after-より短い間隔で送らない)（means/http.md）
- [durable-inbox](./durable-inbox.md)
  - [消費の重複は、業務の結果と同じトランザクションに書く処理済みの記録で見分ける](../../means/csharp/connection.md#消費の重複は業務の結果と同じトランザクションに書く処理済みの記録で見分ける)（means/csharp/connection.md）
  - [apalis のハンドラーは、業務の結果と処理済みの記録を同じ Transaction に書き、キーはジョブの識別子でなく意図の識別子にする](../../means/rust/connection.md#apalis-のハンドラーは業務の結果と処理済みの記録を同じ-transaction-に書きキーはジョブの識別子でなく意図の識別子にする)（means/rust/connection.md）

<!-- generated:end -->
