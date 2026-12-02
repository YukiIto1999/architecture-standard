# sqlx

## 用途

Rust から SQL の DB を使う永続化のクライアント。
SQL を隠さず、query の列と型を compile 時に DB のスキーマと照合する。

## 採用

sqlx を既定にする。前提は、Rust から SQL の DB（既定は [PostgreSQL](../../tools/platforms/postgresql.md)）を使うこと。
query は `query!`・`query_as!` で書き、値は bind の parameter で渡して文字列で連結しない。
通常の compile は追跡した `.sqlx` の検証データだけで行い、DB のスキーマとの同期は検証入口の `cargo sqlx prepare --check` で確かめる。
トランザクションとコミットの結果の手段は [connection](./connection.md)、スキーマの migration は [sqlx-cli](./sqlx-cli.md) にある。
DB に依存しない保証（[single-write-path](../../concerns/transaction/single-write-path.md)、[commit-outcome](../../concerns/transaction/commit-outcome.md)、[state-event-atomicity](../../concerns/transaction/state-event-atomicity.md)、[idempotency-key-scope](../../concerns/resilience/idempotency-key-scope.md)、[durable-inbox](../../concerns/messaging/durable-inbox.md)）は concerns に、DB 製品の機構は [postgresql](../../tools/platforms/postgresql.md) にある。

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

## 重複の判定は、一意制約への INSERT ... ON CONFLICT DO NOTHING の rows_affected で行う

適用済みの記録は、`INSERT ... ON CONFLICT DO NOTHING` を業務の書き込みと同じ `Transaction` で実行し、`rows_affected()` が 0 なら重複として初回の結果を返す。

- 実現する: [idempotent-operations](../../concerns/resilience/idempotent-operations.md)
- 判定:
  - `SELECT` で記録の有無を確かめてから `INSERT` する、二つの文で重複を判定している。
  - 重複を一意違反の `Err` として呼び出し側へ失敗で返している。

## tenant は repository の引数で受け、すべての query! の条件に含める

repository の関数は、検証した資格情報から作った tenant の型を引数に取り、`query!`・`query_as!` の `WHERE` と一意制約に含める。tenant を省ける関数を作らない。

- 実現する: [tenant-isolation](../../concerns/authorization/tenant-isolation.md)
- 判定:
  - tenant を持つ表への `query!` に、tenant の条件が無い。
  - repository の関数が tenant を引数に取らず、内側で別の値から決めている。
