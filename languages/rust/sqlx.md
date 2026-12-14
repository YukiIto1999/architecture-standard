# sqlx

## 用途

Rust から SQL の DB を使う永続化のクライアント。
SQL を隠さず、query の列と型を compile 時に DB のスキーマと照合する。

## 採用

sqlx を既定にする。前提は、Rust から SQL の DB（既定は [PostgreSQL](../../tools/platforms/postgresql.md)）を使うこと。
query は `query!`・`query_as!` で書き、値は bind の parameter で渡して文字列で連結しない。
通常の compile は追跡した `.sqlx` の検証データだけで行い、DB のスキーマとの同期は検証入口の `cargo sqlx prepare --check` で確かめる。
トランザクションとコミットの結果の手段は [connection](./connection.md)、スキーマの migration は [sqlx-cli](./sqlx-cli.md) にある。
DB に依存しない保証（[single-write-path](../../norms/consistency/single-write-path.md)、[commit-outcome](../../norms/consistency/commit-outcome.md)、[state-event-atomicity](../../norms/consistency/state-event-atomicity.md)、[idempotency-key-scope](../../norms/idempotency/idempotency-key-scope.md)、[durable-inbox](../../norms/idempotency/durable-inbox.md)）は norms に、DB 製品の機構は [postgresql](../../tools/platforms/postgresql.md) にある。

現行の設定（2026-12-02 確認、sqlx 0.9.1）:

- `offline` の feature は無い。`macros` の feature が offline の検証データの読み込みを含む。
- `SQLX_OFFLINE=true` は、`.cargo/config.toml` の `[env]` に `force` を付けずに置く。`DATABASE_URL` が環境にあると、`.sqlx` より DB への接続が優先される。
- `cargo sqlx prepare` は子の `cargo check` へ `SQLX_OFFLINE=false` を渡して DB に接続させる。`[env]` の `force = true` はこれを上書きし、`--check` がスキーマのずれを見逃したまま成功する。
- `sqlx.toml` を使う場合は `sqlx-toml` の feature を明示して有効にする。

## 判断基準

- SQL がそのままコードに残り、事実の形が型に写ること。変更追跡でコミットの時点を暗黙にする ORM は使わない。
- 通常の compile が DB に接続せず、スキーマとのずれを検証入口で検出できること。
- DB の制約違反の名前（`DatabaseError::constraint()`）と影響行数（`rows_affected()`）を driver が返し、競合を識別できること。

## 撤回の契機

- 保守の停止。
- compile 時の query の検査か offline の検証データの廃止。
- 採用する DB への対応の終了。
