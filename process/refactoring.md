# 構造改善の順序

構造改善は、外から見た振る舞いを変えずに内部の構造を直す。
契機は、[implementation の「緑の間に構造を直す」](./implementation.md#緑の間に構造を直す)、作業中に気づいた臭いや痛み、[audit](./audit.md) や [review](./review.md) の指摘である。
安全網を張ってから小さく可逆な段で進め、契機が解けたら止める（[improve-touched-scope](../norms/change/improve-touched-scope.md)）。

## 順序

### 対象の意味と契約を確かめる

対象の意味、外から見た契約、状態の正本と不変条件が分かっていることを確かめる。

### 安全網を確かめる

安全網を確かめる。足りない範囲は、現在の振る舞いを観測して固定するテストで埋める（[characterize-before-change](../norms/verification/characterize-before-change.md)）。固定した振る舞いを、意図した仕様とみなさない。
安全網の検出力は、[judges-fail-on-violation](../norms/verification/judges-fail-on-violation.md) の方法で確かめる。

### 意味が閉じた単位へ分ける

一つの use-case、pipeline、状態遷移のように意味が閉じた単位へ変更を分け、コンテキストや単位の公開面をまたぐ変更は、公開面ごとに区切りを置く。

### 構造を直す

構造を直す。
目的が混ざった要素は、目的ごとに分けてから、同じ知識を表す部分だけをまとめる（[split-by-change-reason](../norms/modularity/split-by-change-reason.md)）。
制御が混乱した箇所は、入出力の契約だけを固定して内部を書き直す。
結合の強さは [coupling-by-distance](../norms/modularity/coupling-by-distance.md) で診断する。

### 影響範囲の検査を緑に保つ

各段で、[verification](./verification.md) の影響範囲の検査を緑に保ち、参照を静的に追えることを確かめる。

### 置き換えた旧い経路を消す

置き換えた旧い経路、重複した状態、不要になった adapter、fallback、抽象を、その段の中で消す。一つの目的に一つの経路だけを残す。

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
