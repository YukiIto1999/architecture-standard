# cargo-semver-checks

## 用途

配布するクレートの公開 API を前回公開したバージョンと比べ、`Cargo.toml` のバージョンの上げ幅が足りない変更を見つける。

## 採用

cargo-semver-checks を既定にする。前提は、ワークスペースの外部の利用者に SemVer の互換性を保証するクレートを配布することである。比較対象の前回公開したバージョンが無い初回の公開では実行しない。
lint のレベルと、要求するバージョンの上げ幅は `[workspace.metadata.cargo-semver-checks.lints]` に置き、各パッケージが `workspace = true` で引き継ぐ。

現行の設定（2026-12-15 確認、cargo-semver-checks 0.52.0）:

- 前のバージョンは既定で crates.io から取得する。crates.io 以外のレジストリには対応しないので、その場合は `--baseline-rev`（Git のリビジョン）、`--baseline-root`、`--baseline-rustdoc` のいずれかで前のバージョンを渡す。
- rustdoc の JSON を読み、各バージョンはリリース時点の `stable` と `beta` の Rust に対応する。Rust のバージョンを上げるときは cargo-semver-checks も上げる。
- フィールドや引数の型の変更、ジェネリクスとライフタイムの変更、一部のフィーチャーだけを有効にしたときに起きる破壊的変更は検出しない。
- lint のレベルと、要求するバージョンの上げ幅は `[workspace.metadata.cargo-semver-checks.lints]` に置け、各パッケージは `workspace = true` で引き継げる。

## 判断基準

- 前回公開したバージョンをレジストリか Git のリビジョンから取得して比較できること。
- 違反を、該当する Cargo のリファレンス（SemVer の互換性の章）の項目と位置とともに報告し、失敗の終了コードで終了できること。

## 撤回の契機

- Cargo 本体が公開 API の SemVer 検査を備えること。
- 保守の停止。
