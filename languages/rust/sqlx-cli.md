# sqlx-cli

## 用途

forward-only の SQL の migration を、履歴の順に一度だけ、アプリの起動から独立して適用する道具。

## 採用

sqlx-cli を既定にする。前提は、[sqlx](./sqlx.md) で SQL のスキーマを管理すること。
migration の所有と forward-only の適用は [structure/core/infrastructure](../../structure/core/infrastructure.md)、適用の順序は [process/release](../../process/release.md)、履歴の移設は [process/migration](../../process/migration.md) にある。

現行の設定（2026-12-02 確認、sqlx 0.9.1、sqlx-cli 0.9.1）:

- 履歴の表の名前は、`sqlx.toml` の `[migrate] table-name`（`sqlx-toml` の feature）か、`Migrator::dangerous_set_table_name` で変える。既定は `_sqlx_migrations`。

## 判断基準

- migration を SQL のファイルのまま扱い、適用済みのものを再実行しないこと。
- 独立した CLI から非対話で実行できること。

## 撤回の契機

- 保守の停止。
- 採用する DB への対応の終了。
- 適用済みの migration の照合規則の変更。
