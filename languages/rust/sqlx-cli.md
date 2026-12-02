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

## 同じ DB に適用する migration の集合ごとに、適用履歴の表を分ける

アプリの集合と、[apalis](./apalis.md) などの依存が公開する集合を同じ DB に適用するときは、集合ごとに適用履歴の表を分ける。sqlx の migrator は、自分の source に無い適用済みの版（`VersionMissing`）と、同じ版で checksum の違う SQL を拒否するので、集合を一つの表に混ぜると片方の適用が止まる。
同じ集合に CLI とライブラリ（`migrate!`）の両方を使うときは、source、履歴の表、設定を揃える。適用は配備の task から行い、source と設定も配備の成果物として届ける。

- 実現する: [migration-applier](../../concerns/migration/migration-applier.md)
- 判定:
  - 依存の公開する集合とアプリの集合が、同じ `_sqlx_migrations` の表に記録されている。
  - 衝突を消すために、`ignore_missing` を有効にしているか、依存の migration を改番して自分の集合へ混ぜているか、適用済みの版か checksum を書き換えている。
  - 履歴を移すために、空の履歴の表へ切り替えている（適用済みの SQL が再実行される）。
