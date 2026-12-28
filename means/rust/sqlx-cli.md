# sqlx-cli

## 用途

開発の手元と検証のコマンドで、forward-only の SQL のマイグレーションを作り、開発用の DB へ適用し、`.sqlx` の検証データを生成する（`cargo sqlx prepare`）ツール。

## 採用

sqlx-cli を既定にする。前提は、[sqlx](./sqlx.md) で SQL のスキーマを管理すること。
リポジトリの外で動くツールの DB へは、sqlx-cli でなくツール自身が起動時に `migrate!` で適用する。sqlx-cli で開発用の DB へ適用するときも、マイグレーションのソースと `sqlx.toml` はツールが埋め込むものと同じにする。

現行の設定（2026-12-02 確認、sqlx 0.9.1、sqlx-cli 0.9.1）:

- 履歴テーブルの名前は、`sqlx.toml` の `[migrate] table-name`（`sqlx-toml` のフィーチャー）か、`Migrator::dangerous_set_table_name` で変える。既定は `_sqlx_migrations`。

## 判断基準

- マイグレーションを SQL のファイルのまま扱い、適用済みのものを再実行しないこと。
- 開発用の DB への適用と検証データの生成を、検証のコマンドから非対話で実行できること。

## 撤回の契機

- 保守の停止。
- SQLite への対応の終了。
- 適用済みのマイグレーションの照合規則の変更。
