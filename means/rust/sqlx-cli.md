# sqlx-cli

## 用途

forward-only の SQL のマイグレーションを、アプリの起動とは独立して、履歴の順に一度だけ適用するツール。

## 採用

sqlx-cli を既定にする。前提は、[sqlx](./sqlx.md) で SQL のスキーマを管理すること。
マイグレーションの所有と forward-only の適用は [means/skeleton/core/infrastructure](../skeleton/core/infrastructure.md)、適用の順序は [process/release](../../process/release.md)、履歴の移設は [process/data-and-contracts](../../process/data-and-contracts.md#スキーマの移行は適用者が適用し適用履歴を移すときはバージョンとチェックサムを先に引き継ぐ) にある。

現行の設定（2026-12-02 確認、sqlx 0.9.1、sqlx-cli 0.9.1）:

- 履歴テーブルの名前は、`sqlx.toml` の `[migrate] table-name`（`sqlx-toml` のフィーチャー）か、`Migrator::dangerous_set_table_name` で変える。既定は `_sqlx_migrations`。

## 判断基準

- マイグレーションを SQL のファイルのまま扱い、適用済みのものを再実行しないこと。
- 独立した CLI から非対話で実行できること。

## 撤回の契機

- 保守の停止。
- 採用する DB への対応の終了。
- 適用済みのマイグレーションの照合規則の変更。
