# desktop の構造

desktop は、[viewer](../../surfaces/viewer/layout.md) をネイティブのシェルで動かす runtime である。

## 対象の OS のすべてで同じ viewer と core を動かし、OS ごとの差は adapters と composition に閉じる

desktop を持つプロジェクトは対象の OS を決める。対象の OS のどれかで動かないシェル、バンドラー、更新の仕組みは採用しない。

- 実現する: [consistent-patterns](../../../../principles/code/consistent-patterns.md)、[purpose-driven-ports](../../../../principles/modularity/purpose-driven-ports.md)
- 判定: viewer か core に、OS の分岐がある。

## WebView と host のあいだの IPC は contracts/protocol に置き、host の技術的な操作は adapters に置く

両端の入出力に、同じ正本から生成したデータ型と codec を使う。host の接続設定、要求の中継とキャンセルのような技術的な操作は、desktop の adapters が実装するインターフェースへつなぎ、core の操作に押し込まない。

- 実現する: [single-contract-source](../../../../concerns/contracts/single-contract-source.md)、[purpose-driven-ports](../../../../principles/modularity/purpose-driven-ports.md)
- 判定:
  - WebView と host の両端が、別々に手書きした型で IPC の値を読んでいる。
  - host の技術的な操作が、core の業務の操作として公開されている。

## シェルと同梱するバックエンドは、一つの配布と更新の単位にする

シェルが別プロセスのバックエンド（サイドカー）を同梱するなら、シェルと同じ成果物でビルド、署名、配布、更新し、バックエンドに独立した更新の仕組みを置かない。片方だけ更新できると、両者のあいだの protocol の版がずれる。

- 実現する: [keep-contracts-for-real-consumers](../../../../concerns/contracts/keep-contracts-for-real-consumers.md)、[fix-delivery-for-distributed](../../../../concerns/distribution/fix-delivery-for-distributed.md)
- 判定: シェルと同梱したバックエンドを、片方だけ更新できる。
