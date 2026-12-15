# cargo-auditable

## 用途

Rust の最終的なバイナリに、実際に含まれるクレートの依存情報を埋め込み、バイナリを走査するだけで SBOM のコンポーネントを検出できるようにする。

## 採用

cargo-auditable を既定にする。前提は、Rust のバイナリをリリースし、[syft](../../tools/build/syft.md) で SBOM を作ること。
静的にリンクしたバイナリには Cargo.lock が残らないので、埋め込みが無いと Syft はクレートのコンポーネントを検出できない。
ビルドの経路が既に cargo-auditable を適用していればその経路を使い、ラッパーを重ねない。適用しない経路では `cargo auditable build --release` でビルドする。
依存情報の有無はビルドの設定ではなく最終的なバイナリで確かめ、依存情報を含まないバイナリはリリースの前に拒否する。
既知の脆弱性の判定は [osv-scanner](../../tools/build/osv-scanner.md) に一本化し、`cargo audit` など別のアドバイザリの検査を併用しない。

現行の設定（2026-12-02 確認、cargo-auditable 0.7.8、Nixpkgs の `master` ブランチの cargo-auditable 0.7.7）:

- Nix の `buildRustPackage` における `auditable` の既定値は `!cargo-auditable.meta.broken` で、Nixpkgs の cargo-auditable は `hostPlatform != buildPlatform` のとき `broken` になる。クロスコンパイルでは既定が警告なく無効になる。

## 判断基準

- 依存情報をバイナリの中へ埋め込み、Syft がバイナリだけからクレートとバージョンを検出できること。

## 撤回の契機

- Cargo 本体が安定版で依存情報を埋め込むようになること。
- Syft による対応の終了。
- 保守の停止。
