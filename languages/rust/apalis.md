# apalis

## 用途

PostgreSQL で完結する永続的なジョブキューと、業務データが決める時刻の予約。

## 採用

apalis と apalis-postgres を既定にする。前提は、PostgreSQL を使い、バックグラウンド処理を Rust の worker で行うこと。
外部のブローカー、durable workflow の基盤、メッセージバスとしては使わない。
固定の時刻と間隔での起動は、apalis-cron などの cron のスケジューラで組まない。実行基盤の定時起動を [worker](../../structure/surfaces/worker/layout.md) の schedule のエントリポイントが受ける。
ハンドラーの依存は `Data` のエクストラクターで受け取り、ハンドラーの中で生成しない。
worker の並行度、パニック、停止は [coordination](./coordination.md)、ペイロードのデコードは [translation](./translation.md)、キューのマイグレーションの適用は [sqlx-cli](./sqlx-cli.md) で扱う。

現行の設定（2026-12-02 確認、apalis 1.3.0、apalis-postgres 1.2.0）:

- worker はハンドラーの `Future` を自身の中で並行にポーリングし、`concurrency` のレイヤーを付けない限り並行数に上限はない。上限に達するとバックエンドからの取り出しが止まる。
- `.parallelize(tokio::spawn)` を付けるとハンドラーごとにタスクが分かれ、一つのハンドラーのパニックが同じ worker の他のハンドラーを止めない。
- `catch_panic` のレイヤーはパニックを `AbortError` に変換し、再試行のレイヤーは `AbortError` と `Killed` のジョブを再試行しない。
- `Monitor::shutdown_timeout` を設定すると、その時間が過ぎた時点で実行中のハンドラーを残したまま `run` が返る。
- apalis-postgres は試行回数をジョブのテーブルの `attempts` と `max_attempts`（既定 25）で管理し、停止で取り残されたジョブを再投入するときも `attempts` を増やす。実行をまたぐ再実行の回数は、停止をまたいでこのテーブルが数える。
- ジョブのテーブルには `(job_type, idempotency_key)` の一意インデックスがあり、同じ `idempotency_key` での二度目のプッシュを一意制約違反で拒否する。タスクの識別子は、プッシュで指定しなければ ULID で割り当てられる。
- キューのマイグレーションは `PostgresStorage::migrations()` の `Migrator` を使い、worker の起動時ではなくデプロイのタスクで適用する。

## 判断基準

- キューと予約を既存の PostgreSQL で完結させ、外部のブローカーを導入しないこと。
- バックエンドが [sqlx](./sqlx.md) と同じ系統の SQL クライアントを使うこと。
- ハンドラーの並行度、パニックの扱い、停止時の待ち合わせ（join）を worker の設定で制御できること。

## 撤回の契機

- 保守の停止。
- PostgreSQL のバックエンドの提供の終了。
- メジャーバージョンの変更（worker とバックエンドの API が変わる）。
