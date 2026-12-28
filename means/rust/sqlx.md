# sqlx

## 用途

Rust のツールが持つローカルの SQLite を使う永続化のクライアント。
SQL を隠さず、クエリの列と型をコンパイル時に DB のスキーマと照合する。

## 採用

SQLx を既定にする。前提は、リポジトリの外で単独で動かす Rust のツールか Tauri の host が、自分のローカルの SQLite を持つこと。
クエリは `query!`・`query_as!` で書く。
通常のコンパイルは追跡した `.sqlx` の検証データだけで行う。
マイグレーションは `migrate!` で実行ファイルに埋め込み、ツールが起動したとき、要求を受ける前に自分の DB へ適用する。

現行の設定（2026-12-28 確認、sqlx 0.9.1）:

- `offline` のフィーチャーは無い。`macros` のフィーチャーがオフラインの検証データの読み込みを含む。
- `DATABASE_URL` が環境にあると、`SQLX_OFFLINE=true` が無い限り、`.sqlx` より DB への接続が優先される。
- `cargo sqlx prepare` は子の `cargo check` へ `SQLX_OFFLINE=false` を渡して DB に接続させる。`[env]` の `force = true` はこれを上書きし、`--check` がスキーマのずれを見逃したまま成功する。
- `sqlx.toml` を読むには、`sqlx-toml` のフィーチャーを明示して有効にする必要がある。`migrate!` は `sqlx.toml` の `[migrate]` から適用履歴のテーブルの名前を読む。
- SQLite のドライバーの `DatabaseError::constraint()` は常に `None` を返す。制約違反は `kind()` が一意、外部キー、NOT NULL、CHECK の種類に分けるが、どの制約に違反したかは返さない。

## 判断基準

- SQL がそのままコードに残り、事実の形が型にマッピングされること。変更追跡でコミットの時点を暗黙にする ORM は使わない。
- 通常のコンパイルが DB に接続せず、スキーマとのずれを検証のコマンドで検出できること。
- 影響行数（`rows_affected()`）をドライバーが返し、条件付きの更新と `ON CONFLICT DO NOTHING` の結果から競合と重複を識別できること。
- ツールの実行ファイルにマイグレーションを埋め込み、起動時に適用できること。

## 撤回の契機

- 保守の停止。
- コンパイル時のクエリの検査かオフラインの検証データの廃止。
- SQLite への対応の終了。

## 手段

### DB のスキーマとのずれは `cargo sqlx prepare --check` で確かめ、`SQLX_OFFLINE` に `force` を付けない

通常のコンパイルを `.sqlx` だけで行うため、`SQLX_OFFLINE=true` を `.cargo/config.toml` の `[env]` に `force` を付けずに置く。
DB のスキーマとの同期は、検証のコマンドから実行する `cargo sqlx prepare --check` で確かめる。`force = true` は `prepare` が子に渡す `SQLX_OFFLINE=false` を上書きし、この検査がずれを見逃したまま成功する。

- 実現する: [machine-enforced-constraints](../../principles/verification/machine-enforced-constraints.md)
- 判定:
  - 検証のコマンドに `cargo sqlx prepare --check` が無い。
  - `.cargo/config.toml` の `[env]` の `SQLX_OFFLINE` に `force = true` が付いている。
