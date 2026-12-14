# migration

migration は、保存の形と置き場（スキーマとデータストア）をどう移すかを決める規範の群である。
移行の途中で動いているプログラムを壊さず、新旧の正本に同時に別々の書き込みを受けさせず、保存済みの事実の意味と値を保つ。
移した後の新旧を何で比べるかは [migration-reconciliation](./migration-reconciliation.md) が一つの置き場として持ち、版の混在する保存のデータの読み方は [self-describing-versions](./self-describing-versions.md) が持つ。

[change](../change/README.md) の段階的で戻せる変更と、戻れなくなる段の前の照合（[verify-before-no-return](../change/verify-before-no-return.md)）を、保存の形と置き場の切替として詳細化する。
作業の順序と止める条件は [process/migration](../../process/migration.md) が持つ。
無停止での移行は `停止: 許さない` の系の条件であり、この群の前提ではない。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [別のデータストアへの切替は、書き込みを止めた同じ時点で新旧を照合し、通った後に読み書きを一度に移す](./datastore-cutover.md) | 必須 | `永続データ: 作り直せない`。 |
| [保存形式を変える移行は、事実の意味と値を照合で確かめて保ち、記録の無い値は不明として表す](./fact-preserving-migrations.md) | 必須 | `永続データ: 作り直せない`、`保持の義務: あり`。 |
| [保存の形か置き場を移すときは、照合の基準を移す前に決め、同じ時点の新旧を全件で比べてから戻れなくなる段へ進む](./migration-reconciliation.md) | 必須 | `永続データ: 作り直せない`。 |
| [旧い構造を使う経路が動いている間は互換のない変更を一度で適用せず、止めて切り替えるか互換を保つ段に分ける](./schema-change-cutover.md) | 必須 | `永続データ: 作り直せない`。 |
| [スキーマの移行は所有者ごとの前進だけの集合にし、各集合を一つの適用者が直列に適用する](./migration-applier.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |
| [版ごとに形が違いうる保存のデータは版を記録自身に書き、読む側は版で読み方を選んで知らない版を拒む](./self-describing-versions.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |

### 手段

- [schema-change-cutover](./schema-change-cutover.md)
  - [稼働中の表を変える文は lock_timeout を付け、制約は NOT VALID で足してから VALIDATE し、索引は CONCURRENTLY で作って失敗の後は INVALID の索引を消してから作り直す](../../tools/platforms/postgresql.md#稼働中の表を変える文は-lock_timeout-を付け制約は-not-valid-で足してから-validate-し索引は-concurrently-で作って失敗の後は-invalid-の索引を消してから作り直す)（tools/platforms/postgresql.md）
- [migration-applier](./migration-applier.md)
  - [同じ DB に適用する migration の集合ごとに、適用履歴の表を分ける](../../languages/rust/connection.md#同じ-db-に適用する-migration-の集合ごとに適用履歴の表を分ける)（languages/rust/connection.md）
  - [スキーマの移行はその所有者の置き場に集合ごとに置き、採用したライブラリの移行は別の集合にする](../../structure/core/infrastructure.md#スキーマの移行はその所有者の置き場に集合ごとに置き採用したライブラリの移行は別の集合にする)（structure/core/infrastructure.md）
  - [delivery は版を付けた不変の成果物を desired state として反映し、戻すときは前の版の宣言へ戻す](../../structure/deploy/layout.md#delivery-は版を付けた不変の成果物を-desired-state-として反映し戻すときは前の版の宣言へ戻す)（structure/deploy/layout.md）

<!-- generated:end -->
