# 新規構築の順序

新規構築は、系の性質から置く単位を決め、最も薄い一本の経路を通してから、単位ごとに内部を組む。
置く単位の判断は [design](./design.md) の順序で行い、この文書はプロジェクトを立ち上げる順序だけを持つ。

## 順序

1. 系の性質を確かめ、プロジェクトの最上位の README かエージェント向けの指示ファイルに前提の語彙で書く（root の [README](../README.md) の「プロジェクトの性質」）。
2. [design](./design.md) の段 1〜8 で、目的、要件、置く root と単位、各単位の言語を決める。正本が系の外の既存の置き場にあるなら、写しのデータストアを置かない（[source-stays-in-place](../principles/data/source-stays-in-place.md)）。
3. [design](./design.md) の段 9〜10 で、使う機構を選び、決定を記録する。
4. 開発環境を再現できるようにする（[devenv](../tools/build/devenv.md)）。server か worker を置くなら、実行基盤とアプリケーションの分担を [worker](../structure/surfaces/worker/layout.md) の手段で決める。
5. 要る機構を [libs](../structure/libs/layout.md) の手段で置く。独立したリポジトリから共有する機構は [vendoring](../tools/build/vendoring.md) で取り込む。
6. 骨格だけの最も薄い一本の経路を、合意した流れの端から端まで作り、[verification](./verification.md) の受入の入口を合格の状態にする。
7. 置いた単位ごとに、その layout の手段で内部を組み、実装は [implementation](./implementation.md) の順序で進める。

## 止める条件

- 段 1 の性質のうち置く単位を左右するものが確かめられない: 単位を置く前に止めて、依頼者に確かめる。
- 今の性質で前提が成り立たない単位、機構、道具を、将来の用意として置かない（[proportional-mechanisms](../principles/construction/proportional-mechanisms.md)）。

## 戻り先

- 目的、要件、置く単位の判断: [design](./design.md)。

## 範囲外

- 体制と調達。
