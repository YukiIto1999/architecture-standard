# 構造改善の順序

構造改善は、外から見た振る舞いを変えずに内部の構造を直す。
契機は、[implementation](./implementation.md) の refactor の段、作業中に気づいた臭いや痛み、[audit](./audit.md) や [review](./review.md) の指摘である。
安全網を張ってから小さく可逆な段で進め、契機が解けたら止める（[improve-touched-scope](../principles/evolution/improve-touched-scope.md)）。

## 順序

1. 対象の意味、外から見た契約、状態の正本と不変条件が分かっていることを確かめる。
2. 安全網を確かめる。足りない範囲は、現在の振る舞いを観測して固定するテストで埋める（[behavioral-safety-net](../principles/verification/behavioral-safety-net.md)、[characterize-before-change](../principles/verification/characterize-before-change.md)）。固定した振る舞いを、意図した仕様とみなさない。
   安全網の検出力は、[test-reliability](../principles/verification/test-reliability.md) の方法で確かめる。
3. 一つの use-case、pipeline、状態遷移のように意味が閉じた単位へ変更を分け、コンテキストや単位の公開面をまたぐ変更は、公開面ごとに区切りを置く。
4. 直す。
   目的が混ざった要素は、目的ごとに分けてから、同じ知識を表す部分だけをまとめる（[split-by-change-reason](../principles/separation/split-by-change-reason.md)）。
   制御が混乱した箇所は、入出力の契約だけを固定して内部を書き直す。
   結合の強さは [coupling-by-distance](../principles/separation/coupling-by-distance.md) で診断する。
5. 各段で、[verification](./verification.md) の影響範囲の検査を緑に保ち、参照を静的に追えることを確かめる。
6. 置き換えた旧い経路、重複した状態、不要になった adapter、fallback、抽象を、その段の中で消す。一つの目的に一つの経路だけを残す。

## 止める条件

- 契機になった重複や痛みが解けたら止める。触れた範囲の外へ広げない。
- 外から見た振る舞いを変える必要が出た: 構造改善としては止め、振る舞いの変更を [implementation](./implementation.md) の作業単位にする。
- 別の取り消し理由を持つ改善が見つかった: 現在の段を終えてから、別の作業単位にする。
- 安全網を張れない範囲は、直さずに止めて報告する。

## 戻り先

- 対象の意味や契約が分からない: [recovery](./recovery.md)。
- コンテキストの境界や責務そのものを変える必要がある: [design](./design.md)。

## 範囲外

- 基盤の入れ替え、契約の変更、標準との差を埋める移行（[migration](./migration.md)）。
