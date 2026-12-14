# rust

Rust の版と、ecosystem の採用を置く。

## 言語の採用

- 言語: Rust の最新の stable toolchain と edition 2024（2026-12-02 確認）。
- 前提: [実装言語の選択](../selection.md) で Rust を選んだ単位。
- 撤回の契機: 新しい edition の安定化。採用物が最新の stable toolchain で動かなくなること。

## 実現の軸

| ファイル | 扱うこと |
|---|---|
| [formation](./formation.md) | 値、型、不変条件 |
| [connection](./connection.md) | 副作用、依存、失敗、トランザクションのスコープ、FFI |
| [coordination](./coordination.md) | runtime、構造化並行、取り消しと期限、ブロッキング、共有状態、資源の解放 |
| [translation](./translation.md) | 生成した契約の採用、境界の parse、境界の表現 |
| [publication](./publication.md) | 可視性、server、BFF のセッション、logout token、desktop と mobile の host |
| [inspection](./inspection.md) | 構造検査、lint とテストの道具の設定 |
| [conventions](./conventions.md) | 整形、命名、ドキュメントコメント |

## 採用

| ファイル | 用途 | 前提 |
|---|---|---|
| [apalis](./apalis.md) | PostgreSQL に閉じた durable な job の queue と予約 | PostgreSQL を持ち、背景処理を Rust の worker で行う |
| [async-trait](./async-trait.md) | dyn で差し替える非同期の trait | 実行時に差し替える非同期の port がある |
| [axum](./axum.md) | HTTP の server | Rust で HTTP の server を持つ |
| [cargo-auditable](./cargo-auditable.md) | 最終の binary への依存情報の埋め込み | Rust の binary をリリースし、SBOM を作る |
| [cargo-llvm-cov](./cargo-llvm-cov.md) | カバレッジの計測 | カバレッジを計測する |
| [cargo-mutants](./cargo-mutants.md) | mutation 分析 | mutation の分析を使う |
| [cargo-semver-checks](./cargo-semver-checks.md) | 配る crate の公開 API と前の公開版の比較 | workspace の外の利用者へ semver の互換を約束する crate を配る |
| [cargo-nextest](./cargo-nextest.md) | テストの実行 | Rust のテストを持つ |
| [clap](./clap.md) | CLI の引数の parse | Rust で console の surface を持つ |
| [clippy](./clippy.md) | lint | すべての Rust のコード |
| [cucumber](./cucumber.md) | 業務語彙の実行可能な仕様（Gherkin） | 業務の例を Gherkin で書く系で、Rust の公開 interface を仕様で検証する |
| [jsonwebtoken](./jsonwebtoken.md) | back-channel logout token の検証 | back-channel logout を受ける BFF |
| [openidconnect](./openidconnect.md) | OIDC のクライアント | Rust の BFF が OIDC を終端する |
| [proptest](./proptest.md) | property-based testing | 性質で検証する対象がある |
| [redis](./redis.md) | Valkey のクライアント | Valkey に一時データやセッションを置く |
| [reqwest](./reqwest.md) | 外部の HTTP のクライアント | 外部の HTTP API を呼ぶ |
| [rustfmt](./rustfmt.md) | 整形 | すべての Rust のコード |
| [serde](./serde.md) | 直列化 | wire の形式と値を相互に写す |
| [sqlx](./sqlx.md) | SQL を型で検査する永続化 | Rust から SQL の DB を使う |
| [sqlx-cli](./sqlx-cli.md) | スキーマの migration の適用 | sqlx でスキーマを管理する |
| [syn](./syn.md) | 構造検査 | crate の依存で表せない構造の規則がある |
| [tauri](./tauri.md) | desktop と mobile の host | 利用者の端末で viewer を動かす |
| [testcontainers](./testcontainers.md) | 実依存のコンテナを使う結合テスト | 実際の DB などで結合テストをする |
| [thiserror](./thiserror.md) | エラー型の導出 | 責務ごとのエラーの enum を持つ |
| [tokio](./tokio.md) | 非同期の runtime | 非同期の処理を持つ |
| [tokio-util](./tokio-util.md) | 取り消しの token | 取り消しを伝える非同期の処理を持つ |
| [tower](./tower.md) | HTTP の横断処理の層 | axum の server を持つ |
| [tower-lsp-server](./tower-lsp-server.md) | LSP と extension 向けの JSON-RPC | editor の extension が Rust の core のプロセスに接続する |
| [tower-sessions](./tower-sessions.md) | BFF のセッション | Rust の BFF がセッションを持つ |

## 採用を持たない用途

| 用途 | 満たし方 |
|---|---|
| 効果と想定内の失敗の表現 | 言語の `Future`、`Result`、trait bound と lint（[connection](./connection.md)） |
| 公開契約の型と通信の生成 | contract-generator の Rust の出力（[translation](./translation.md)） |
| API の禁止 | clippy の `disallowed-methods`（[inspection](./inspection.md)） |
| 未使用のコードと依存の検出 | rustc の `dead_code` と `unused_crate_dependencies`（[inspection](./inspection.md)） |
