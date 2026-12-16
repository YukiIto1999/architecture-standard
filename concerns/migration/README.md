# migration

migration は、保存したデータのスキーマと置き場をどう移すかを決める規範のグループである。
移行の途中で動いているプログラムを壊さず、新旧の正本に同時に別々の書き込みを受けさせず、保存済みの事実の意味と値を保つ。
移した後の新旧を何で比べるかは [migration-reconciliation](./migration-reconciliation.md) だけが定め、バージョンの混在する保存データの読み方は [self-describing-versions](./self-describing-versions.md) が定める。

コードと設定の変更は [change](../../principles/change/README.md) が扱い、このグループの規範は、change の段階的で戻せる変更と、戻れなくなるステップの前の照合（[verify-before-no-return](../../principles/change/verify-before-no-return.md)）を、スキーマとデータストアの切り替えとして詳細化する。
移す作業の実践と止める条件は [process/data-and-contracts](../../process/data-and-contracts.md) が定める。
無停止での移行は `計画停止: 許さない` のシステムの条件であり、このグループの前提ではない。

- 対象: 保存したデータのスキーマと置き場の移し方
- 前提: `永続データ: 作り直せる / 作り直せない`

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [別のデータストアへの切り替えは、書き込みを止めた同じ時点で新旧を照合し、通った後に読み書きを一度に移す](./datastore-cutover.md) | 必須 | `永続データ: 作り直せない`。 |
| [保存形式を変える移行は、事実の意味と値を照合で確かめて保ち、記録の無い値は不明として表す](./fact-preserving-migrations.md) | 必須 | `永続データ: 作り直せない`、`保存義務: あり`。 |
| [スキーマか置き場を移すときは、照合の基準を移す前に決め、同じ時点の新旧を全件で比べてから戻れなくなるステップへ進む](./migration-reconciliation.md) | 必須 | `永続データ: 作り直せない`。 |
| [古い構造を使う経路が動いている間は互換のない変更を一度で適用せず、止めて切り替えるか互換を保つステップに分ける](./schema-change-cutover.md) | 必須 | `永続データ: 作り直せない`。 |
| [スキーマの移行は所有者ごとの forward-only の集合にし、各集合を一つのプロセスが直列に適用する](./migration-applier.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |
| [バージョンごとに形が違いうる保存のデータはバージョンを記録そのものに書き、読む側はバージョンで読み方を選んで知らないバージョンを拒む](./self-describing-versions.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |

### 手段

- [schema-change-cutover](./schema-change-cutover.md)
  - [稼働中のテーブルを変更する文には `lock_timeout` を付け、制約は NOT VALID で追加してから VALIDATE し、インデックスは CONCURRENTLY で作成して、失敗後は INVALID のインデックスを削除してから作り直す](../../means/postgresql.md#稼働中のテーブルを変更する文には-lock_timeout-を付け制約は-not-valid-で追加してから-validate-しインデックスは-concurrently-で作成して失敗後は-invalid-のインデックスを削除してから作り直す)（means/postgresql.md）
- [migration-applier](./migration-applier.md)
  - [同じ DB に適用するマイグレーションの集合ごとに、適用履歴のテーブルを分ける](../../means/rust/connection.md#同じ-db-に適用するマイグレーションの集合ごとに適用履歴のテーブルを分ける)（means/rust/connection.md）
  - [スキーマのマイグレーションは所有者の置き場に集合ごとに置き、採用したライブラリのマイグレーションは別の集合にする](../../means/skeleton/core/infrastructure.md#スキーマのマイグレーションは所有者の置き場に集合ごとに置き採用したライブラリのマイグレーションは別の集合にする)（means/skeleton/core/infrastructure.md）
  - [delivery はバージョンを付けた不変の成果物を望ましい状態として反映し、戻すときは前のバージョンの宣言へ戻す](../../means/skeleton/deploy/layout.md#delivery-はバージョンを付けた不変の成果物を望ましい状態として反映し戻すときは前のバージョンの宣言へ戻す)（means/skeleton/deploy/layout.md）

<!-- generated:end -->
