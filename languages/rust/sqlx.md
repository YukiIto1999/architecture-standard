# sqlx

## 用途

Rust から SQL の DB を使う永続化のクライアント。
SQL を隠さず、クエリの列と型をコンパイル時に DB のスキーマと照合する。

## 採用

SQLx を既定にする。前提は、Rust から SQL の DB（既定は [PostgreSQL](../../tools/platforms/postgresql.md)）を使うこと。
クエリは `query!`・`query_as!` で書き、値はバインドのパラメーターで渡して文字列で連結しない。
通常のコンパイルは追跡した `.sqlx` の検証データだけで行い、DB のスキーマとの同期は、検証のコマンドから実行する `cargo sqlx prepare --check` で確かめる。
トランザクションとコミット結果を扱う手段は [connection](./connection.md)、スキーマのマイグレーションは [sqlx-cli](./sqlx-cli.md) にある。
DB に依存しない保証（[single-write-path](../../norms/consistency/single-write-path.md)、[commit-outcome](../../norms/consistency/commit-outcome.md)、[state-event-atomicity](../../norms/consistency/state-event-atomicity.md)、[idempotency-key-scope](../../norms/idempotency/idempotency-key-scope.md)、[durable-inbox](../../norms/idempotency/durable-inbox.md)）は norms に、DB 製品の機構は [postgresql](../../tools/platforms/postgresql.md) にある。

現行の設定（2026-12-02 確認、sqlx 0.9.1）:

- `offline` のフィーチャーは無い。`macros` のフィーチャーがオフラインの検証データの読み込みを含む。
- `SQLX_OFFLINE=true` は、`.cargo/config.toml` の `[env]` に `force` を付けずに置く。`DATABASE_URL` が環境にあると、`.sqlx` より DB への接続が優先される。
- `cargo sqlx prepare` は子の `cargo check` へ `SQLX_OFFLINE=false` を渡して DB に接続させる。`[env]` の `force = true` はこれを上書きし、`--check` がスキーマのずれを見逃したまま成功する。
- `sqlx.toml` を使う場合は `sqlx-toml` のフィーチャーを明示して有効にする。

## 判断基準

- SQL がそのままコードに残り、事実の形が型にマッピングされること。変更追跡でコミットの時点を暗黙にする ORM は使わない。
- 通常のコンパイルが DB に接続せず、スキーマとのずれを検証のコマンドで検出できること。
- DB の制約違反の名前（`DatabaseError::constraint()`）と影響行数（`rows_affected()`）をドライバーが返し、競合を識別できること。

## 撤回の契機

- 保守の停止。
- コンパイル時のクエリの検査かオフラインの検証データの廃止。
- 採用する DB への対応の終了。
