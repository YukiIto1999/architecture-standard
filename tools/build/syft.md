# Syft

## 用途

成果物を構成する部品を、言語をまたぐ機械可読な一覧（SBOM）にする。

## 採用

Syft を既定とし、出力は SPDX JSON とする。
前提は、[deploy](../../structure/deploy/layout.md) の配布形態の表か、主体が運用する配備先への配備の節が SBOM を作ると定める成果物である。
SBOM は `syft <イメージかアーカイブ> -o spdx-json` で、配るか配備する最終の成果物から作る。

## 判断基準

- ファイルシステム、アーカイブ、コンテナイメージの完成した成果物を走査し、言語のパッケージと OS のパッケージを一つの SBOM にできる。
- 出力を、署名（[Cosign](./cosign.md)）と既知脆弱性の検査（[OSV-Scanner](./osv-scanner.md)）の共通の入力にできる。

## 撤回の契機

- 対象の ecosystem への対応の終了。
- Syft の保守の停止か、SPDX の出力の廃止。
