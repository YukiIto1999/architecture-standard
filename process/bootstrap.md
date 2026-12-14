# 新規構築の順序

新規構築は、系の性質から置く単位を決め、最も薄い一本の経路を通してから、単位ごとに内部を組む。
置く単位の判断は [design](./design.md) の順序で行い、この文書はプロジェクトを立ち上げる順序だけを持つ。

## 順序

### 系の性質を書く

系の性質を確かめ、プロジェクトの最上位の README かエージェント向けの指示ファイルに前提の語彙で書く（root の [README](../README.md) の「プロジェクトの性質」）。

### 目的、要件、置く単位を決める

[design の「系の性質を確かめる」](./design.md#系の性質を確かめる) から [design の「運用の形を決める」](./design.md#運用の形を決める) までの段で、目的、要件、置く root と単位、各単位の言語を決める。正本が系の外の既存の置き場にあるなら、写しのデータストアを置かない（[source-stays-in-place](../norms/facts/source-stays-in-place.md)）。

### 機構を選び決定を記録する

[design の「実現の機構を選ぶ」](./design.md#実現の機構を選ぶ) と [design の「決定を記録する」](./design.md#決定を記録する) で、使う機構を選び、決定を記録する。

### 開発環境を再現できるようにする

ソースと文書を版管理し、開発環境と開発用の依存サービスを宣言と lock から再現できるようにする（[pinned-dependencies](../norms/supply-chain/pinned-dependencies.md)）。使う道具は [tools の採用の一覧](../tools/README.md#採用の一覧) から、前提が成り立つものを選ぶ。server か worker を置くなら、実行基盤とアプリケーションの分担を [worker](../structure/surfaces/worker/layout.md) の手段で決める。

### 要る機構を置く

要る機構を [libs](../structure/libs/layout.md) の手段で置く。独立したリポジトリから共有する機構の取り込み方は、libs の手段と [tools の採用の一覧](../tools/README.md#採用の一覧) に従う。

### 最も薄い一本の経路を通す

骨格だけの最も薄い一本の経路を、合意した流れの端から端まで作り、[verification](./verification.md) の受入の入口を合格の状態にする。

### 単位の内部を組む

置いた単位ごとに、その layout の手段で内部を組み、実装は [implementation](./implementation.md) の順序で進める。

## 止める条件

- [系の性質を書く](#系の性質を書く) で確かめた性質のうち置く単位を左右するものが確かめられない: 単位を置く前に止めて、依頼者に確かめる。
- 今の性質で前提が成り立たない単位、機構、道具を、将来の用意として置かない（[proportional-mechanisms](../norms/scope/proportional-mechanisms.md)）。

## 戻り先

- 目的、要件、置く単位の判断: [design](./design.md)。

## 範囲外

- 体制と調達。
