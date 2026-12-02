# desktop の構造

desktop は、[viewer](../../surfaces/viewer/layout.md) を native の shell で動かす runtime である。形と語は [runtimes](../README.md) による。

## 対象の OS のすべてで同じ viewer と core を動かし、OS ごとの差は adapters と composition に閉じる

desktop を持つプロジェクトは対象の OS を決める。対象の OS のどれかで動かない shell、bundler、更新の機構は採らない。採用は [languages](../../../languages/) の採用ファイルにある。

- 実現する: [consistent-patterns](../../../principles/construction/consistent-patterns.md)、[purpose-driven-ports](../../../principles/separation/purpose-driven-ports.md)
- 判定: viewer か core に、OS の分岐がある。

## webview と host のあいだの IPC は contracts/protocol に置き、host の技術操作は adapters に置く

両端の入出力に、同じ正本から生成したデータ型と codec を使う。host の接続設定、要求の中継と取り消しのような技術操作は desktop の adapters が持つ Interface へつなぎ、core の operation に押し込めない。

- 実現する: [single-contract-source](../../../principles/modeling/single-contract-source.md)、[purpose-driven-ports](../../../principles/separation/purpose-driven-ports.md)
- 判定:
  - webview と host の両端が、別々に手書きした型で IPC の値を読んでいる。
  - host の技術操作が、core の業務の operation として公開されている。

## shell と同梱するバックエンドは一組の配布と更新の単位にする

offline で動かすなら、core をプロセス内で組み立てるか、埋め込みの surface を同梱する（[runtimes](../README.md)）。配る場合の署名と更新は [deploy](../../deploy/layout.md) の配布の節による。

- 実現する: [keep-contracts-for-real-consumers](../../../principles/evolution/keep-contracts-for-real-consumers.md)、[fix-delivery-for-distributed](../../../concerns/security/fix-delivery-for-distributed.md)
- 判定: shell と同梱したバックエンドを、片方だけ更新できる。
