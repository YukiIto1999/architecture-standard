# cargo-auditable

## 用途

Rust の最終的なバイナリに、実際に含まれるクレートの依存情報を埋め込み、バイナリを走査するだけで SBOM のコンポーネントを検出できるようにする。

## 採用

cargo-auditable を既定にする。前提は、Rust のバイナリをリリースし、[syft](../syft.md) で SBOM を作ること。
静的にリンクしたバイナリには Cargo.lock が残らないので、埋め込みが無いと Syft はクレートのコンポーネントを検出できない。
ビルドの経路が既に cargo-auditable を適用していればその経路を使い、ラッパーを重ねない。適用しない経路では `cargo auditable build --release` でビルドする。
既知の脆弱性の判定は [osv-scanner](../osv-scanner.md) に一本化し、`cargo audit` など別のアドバイザリの検査を併用しない。

現行の設定（2026-12-02 確認、cargo-auditable 0.7.8、Nixpkgs の `master` ブランチの cargo-auditable 0.7.7）:

- Nix の `buildRustPackage` における `auditable` の既定値は `!cargo-auditable.meta.broken` で、Nixpkgs の cargo-auditable は `hostPlatform != buildPlatform` のとき `broken` になる。クロスコンパイルでは既定が警告なく無効になる。

## 判断基準

- 依存情報をバイナリの中へ埋め込み、Syft がバイナリだけからクレートとバージョンを検出できること。

## 撤回の契機

- Cargo 本体が安定版で依存情報を埋め込むようになること。
- Syft による対応の終了。
- 保守の停止。

## 手段

### 依存情報の埋め込みはビルドの設定でなく最終的なバイナリで確かめ、含まないバイナリをリリースの前に拒む

クロスコンパイルでは Nix の既定が埋め込みを警告なく外すので、ビルドの設定が有効でもバイナリに依存情報が無いことがある。

- 実現する: [distributed-artifact-provenance](../../concerns/distribution/distributed-artifact-provenance.md)、[known-vulnerabilities](../../principles/dependencies/known-vulnerabilities.md)
- 前提: Rust のバイナリをリリースし、Syft で SBOM を作る。
- 判定:
  - リリースの経路に、最終的なバイナリの依存情報の有無を確かめる検査が無い。
  - 依存情報を含まないバイナリがリリースされている。
