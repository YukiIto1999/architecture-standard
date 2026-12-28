# rust

## 言語の採用

- 言語: Rust の最新の `stable` のツールチェーンと Rust 2024 エディション（2026-12-02 確認）。
- 前提: [実装言語の選択](../languages.md) で Rust を選んだ単位。
- 撤回の契機: 新しいエディションの安定化。採用したライブラリとツールが最新の `stable` のツールチェーンで動かなくなること。

## 採用

| 採用 | 用途 | 前提 |
|---|---|---|
| [async-trait](./async-trait.md) | `dyn` で差し替える非同期のトレイト | 実行時に差し替える非同期の port がある |
| [cargo-auditable](./cargo-auditable.md) | 最終のバイナリへの依存情報の埋め込み | Rust のバイナリをリリースし、SBOM を作る |
| [cargo-llvm-cov](./cargo-llvm-cov.md) | カバレッジの計測 | カバレッジを計測する |
| [cargo-mutants](./cargo-mutants.md) | ミューテーション分析 | ミューテーション分析を使う |
| [cargo-semver-checks](./cargo-semver-checks.md) | 配布するクレートの公開 API と前回公開したバージョンの比較 | ワークスペースの外の利用者に SemVer の互換を保証するクレートを配布する |
| [cargo-nextest](./cargo-nextest.md) | テストの実行 | Rust のテストがある |
| [clap](./clap.md) | CLI の引数のパース | Rust で console の surface を提供する |
| [clippy](./clippy.md) | lint | すべての Rust のコード |
| [proptest](./proptest.md) | プロパティベーステスト | プロパティで検証する対象がある |
| [reqwest](./reqwest.md) | 外部の HTTP のクライアント | 外部の HTTP API を呼ぶ |
| [rustfmt](./rustfmt.md) | 整形 | すべての Rust のコード |
| [serde](./serde.md) | シリアライズ | wire の形式と値を相互に変換する |
| [sqlx](./sqlx.md) | SQL を型で検査する永続化と、起動時のマイグレーションの適用 | Rust のツールがローカルの SQLite を持つ |
| [sqlx-cli](./sqlx-cli.md) | マイグレーションの作成と、`.sqlx` の検証データの生成 | sqlx でスキーマを管理する |
| [syn](./syn.md) | 構造検査 | crate の依存で表せない構造の規則がある |
| [tauri](./tauri.md) | デスクトップとモバイルの host | 利用者の端末で viewer を動かす |
| [thiserror](./thiserror.md) | エラー型の導出 | 責務ごとにエラーの `enum` を定義する |
| [tokio](./tokio.md) | 非同期ランタイム | 非同期の処理がある |
| [tokio-util](./tokio-util.md) | キャンセルのトークン | キャンセルを伝える非同期の処理がある |
| [tower-lsp-server](./tower-lsp-server.md) | LSP と extension 向けの JSON-RPC | Rust のツールがエディターの extension に LSP を提供する |
