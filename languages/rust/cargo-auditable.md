# cargo-auditable

## 用途

Rust の最終の binary に、実際に含まれる crate の依存情報を埋め込み、binary の走査だけで SBOM の部品を回収できるようにする。

## 採用

cargo-auditable を既定にする。前提は、Rust の binary をリリースし、[syft](../../tools/build/syft.md) で SBOM を作ること。
静的に結合した binary には Cargo.lock が残らないので、埋め込みが無いと Syft は crate の部品を回収できない。
ビルドの経路が既に cargo-auditable を適用していればその経路を使い、wrapper を重ねない。適用しない経路では `cargo auditable build --release` でビルドする。
依存情報の有無はビルドの設定でなく最終の binary で確かめ、依存情報を持たない binary をリリースの前に拒否する。
既知の脆弱性の判定は [osv-scanner](../../tools/build/osv-scanner.md) に一本化し、cargo audit などの別の advisory の検査を並べない。

現行の設定（2026-12-02 確認、cargo-auditable 0.7.8、nixpkgs master の cargo-auditable 0.7.7）:

- Nix の `buildRustPackage` の `auditable` の既定は `!cargo-auditable.meta.broken` で、nixpkgs の cargo-auditable は `hostPlatform != buildPlatform` のとき broken になる。cross compile では既定が黙って無効になる。

## 判断基準

- 依存情報を binary の中へ埋め込み、Syft が binary だけから crate と版を回収できること。

## 撤回の契機

- Cargo 本体が安定版で依存情報を埋め込むようになること。
- Syft の対応の終了。
- 保守の停止。
