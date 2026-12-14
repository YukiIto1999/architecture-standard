# cargo-semver-checks

## 用途

配る crate の公開 API を前の公開版と比べ、`Cargo.toml` の版の上げ方が足りない変更を見つける。

## 採用

cargo-semver-checks を既定にする。前提は、workspace の外の利用者へ semver の互換を約束する crate を配ることである。比べる前の公開版が無い初めての公開では動かさない。比べる相手と、検査が拾わない変更の扱いは [publication](./publication.md) にある。

現行の設定（2026-12-15 確認、cargo-semver-checks 0.52.0）:

- 前の版は既定で crates.io から引く。crates.io 以外の registry には対応しないので、その場合は `--baseline-rev`（git の revision）、`--baseline-root`、`--baseline-rustdoc` のどれかで前の版を渡す。
- rustdoc の JSON を読み、各版は出た時点の stable と beta の Rust に対応する。Rust の版を上げるときは cargo-semver-checks も上げる。
- field や引数の型の変更、generics と lifetime の変更、一部の features だけを有効にしたときに起きる破壊は拾わない。
- lint の level と要求する版の上げ方は、`[workspace.metadata.cargo-semver-checks.lints]` に置き、各 package が `workspace = true` で引き継ぐ。

## 判断基準

- 前の公開版を registry か git の revision から取って比べられること。
- 違反を、Cargo の SemVer reference の項目と位置とともに、失敗の終了で報告できること。

## 撤回の契機

- Cargo 本体が公開 API の semver の検査を持つこと。
- 保守の停止。
