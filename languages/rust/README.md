# rust

Rust のバージョンと、エコシステムから採用したライブラリとツールを置く。

## 言語の採用

- 言語: Rust の最新の `stable` のツールチェーンと Rust 2024 エディション（2026-12-02 確認）。
- 前提: [実装言語の選択](../selection.md) で Rust を選んだ単位。
- 撤回の契機: 新しいエディションの安定化。採用したライブラリとツールが最新の `stable` のツールチェーンで動かなくなること。

## 実現の軸

| ファイル | 扱うこと |
|---|---|
| [formation](./formation.md) | 値、型、不変条件 |
| [connection](./connection.md) | 副作用、依存、失敗、トランザクションのスコープ、FFI |
| [coordination](./coordination.md) | ランタイム、構造化並行、キャンセルと期限、ブロッキング、共有状態、リソースの解放 |
| [translation](./translation.md) | 生成した契約の採用、境界のパース、境界の表現 |
| [publication](./publication.md) | 可視性、サーバー、BFF のセッション、ログアウトトークン、デスクトップとモバイルの host |
| [inspection](./inspection.md) | 構造検査、lint とテストのツールの設定 |
| [conventions](./conventions.md) | 整形、命名、ドキュメントコメント |

## 採用

| ファイル | 用途 | 前提 |
|---|---|---|
| [apalis](./apalis.md) | PostgreSQL で完結する永続的なジョブキューと予約 | PostgreSQL を使い、バックグラウンド処理を Rust の worker で行う |
| [async-trait](./async-trait.md) | `dyn` で差し替える非同期のトレイト | 実行時に差し替える非同期の port がある |
| [axum](./axum.md) | HTTP サーバー | Rust で HTTP サーバーを実装する |
| [cargo-auditable](./cargo-auditable.md) | 最終のバイナリへの依存情報の埋め込み | Rust のバイナリをリリースし、SBOM を作る |
| [cargo-llvm-cov](./cargo-llvm-cov.md) | カバレッジの計測 | カバレッジを計測する |
| [cargo-mutants](./cargo-mutants.md) | ミューテーション分析 | ミューテーション分析を使う |
| [cargo-semver-checks](./cargo-semver-checks.md) | 配布するクレートの公開 API と前回公開したバージョンの比較 | ワークスペースの外の利用者に SemVer の互換を保証するクレートを配布する |
| [cargo-nextest](./cargo-nextest.md) | テストの実行 | Rust のテストがある |
| [clap](./clap.md) | CLI の引数のパース | Rust で console の surface を提供する |
| [clippy](./clippy.md) | lint | すべての Rust のコード |
| [cucumber](./cucumber.md) | 業務語彙の実行可能な仕様（Gherkin） | 業務の例を Gherkin で書くシステムで、Rust の公開インターフェースを仕様で検証する |
| [jsonwebtoken](./jsonwebtoken.md) | バックチャネルログアウトトークンの検証 | バックチャネルログアウトを受ける BFF |
| [openidconnect](./openidconnect.md) | OIDC のクライアント | Rust の BFF が OIDC を終端する |
| [proptest](./proptest.md) | プロパティベーステスト | プロパティで検証する対象がある |
| [redis](./redis.md) | Valkey のクライアント | Valkey に一時データやセッションを置く |
| [reqwest](./reqwest.md) | 外部の HTTP のクライアント | 外部の HTTP API を呼ぶ |
| [rustfmt](./rustfmt.md) | 整形 | すべての Rust のコード |
| [serde](./serde.md) | シリアライズ | wire の形式と値を相互に変換する |
| [sqlx](./sqlx.md) | SQL を型で検査する永続化 | Rust から SQL の DB を使う |
| [sqlx-cli](./sqlx-cli.md) | スキーマのマイグレーションの適用 | sqlx でスキーマを管理する |
| [syn](./syn.md) | 構造検査 | crate の依存で表せない構造の規則がある |
| [tauri](./tauri.md) | デスクトップとモバイルの host | 利用者の端末で viewer を動かす |
| [testcontainers](./testcontainers.md) | 本物の依存（実際の DB など）をコンテナで動かす結合テスト | 実際の DB などで結合テストをする |
| [thiserror](./thiserror.md) | エラー型の導出 | 責務ごとにエラーの `enum` を定義する |
| [tokio](./tokio.md) | 非同期ランタイム | 非同期の処理がある |
| [tokio-util](./tokio-util.md) | キャンセルのトークン | キャンセルを伝える非同期の処理がある |
| [tower](./tower.md) | HTTP の横断的な処理のレイヤー | axum のサーバーがある |
| [tower-lsp-server](./tower-lsp-server.md) | LSP と extension 向けの JSON-RPC | エディターの extension が Rust の core のプロセスに接続する |
| [tower-sessions](./tower-sessions.md) | BFF のセッション | Rust の BFF がセッションを管理する |

## 採用するライブラリがない用途

| 用途 | 満たし方 |
|---|---|
| 副作用と想定内の失敗の表現 | 言語の `Future`、`Result`、トレイト境界と lint（[connection](./connection.md)） |
| 公開契約の型と通信の生成 | contract-generator の Rust の出力（[translation](./translation.md)） |
| API の禁止 | Clippy の `disallowed-methods`（[inspection](./inspection.md)） |
| 未使用のコードと依存の検出 | rustc の `dead_code` と `unused_crate_dependencies`（[inspection](./inspection.md)） |
