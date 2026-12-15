# レビューの順序

レビューは、変更を書いた作業者から独立したレビュアーが、変更とその影響先を、変更が触れる規律に照らして確かめる。
いつ独立したレビューを行うかは [independent-review](./rules/independent-review.md)、再レビューの範囲と終える時点は [re-review-limits](./rules/re-review-limits.md)、指摘の形は [finding-reports](./rules/finding-reports.md)、指摘に同意しないときの扱いは [review-disagreements](./rules/review-disagreements.md) が定める。
判定は、確認できる事実（差分、リポジトリの現在の内容、検証の結果、規律の本文）から導き、書いた作業者の説明や記憶を根拠にしない。

## 順序

### 範囲を決める

範囲を決める。
差分がどのルートの単位とその中の単位に属するかを [skeleton](../structure/skeleton.md) で特定し、差分の外にある影響先（変更されていない呼び出し側、生成物、設定）を加える。
読む規律は、その単位の `layout.md` と、変更が触れる規範と手段のうち、システムの性質から前提が成り立つものに限る。
照合の基準として、変更の要求（依頼の目的、受入条件、合意した例）を受け取る。要求が無いと、レビューは変更をその変更そのものと照らし合わせるだけになる。
変更が一つの目的に絞れていないか、一度に読み通せる大きさ（[implementation の「作業単位を決める」](./implementation.md#作業単位を決める)）を超えていれば、レビューを始めずに分割を求めて返す。
新しいシステムか構造を大きく変える変更では、[design の「コンテキストの境界と置く単位を決める」](./design.md#コンテキストの境界と置く単位を決める) が求めるリスク、感度ポイント、トレードオフの書き出しがあるかを確かめ、無ければ design へ戻す。
認証、認可、資格情報、保護するエンドポイントを変える変更では、信頼境界ごとの abuse case、保護の迂回、許可と拒否の対応を加える（[security](../norms/security/README.md) の規範）。

### 検証の結果を確かめる

検証の結果を確かめる。
[verification](./verification.md) の条件で成立した判定を使い、作業者の成功の報告だけを根拠にしない（[no-vacuous-pass](./rules/no-vacuous-pass.md)）。
受入に必要なのに成立した判定が無い検査だけを実行する。反証の検査を足すのは、具体的な疑い（観測した兆候、既存の検査が網羅しない入力）がある箇所に限る。
変更がテストオラクルを変えていれば、[protected-judges](./rules/protected-judges.md) が求めるテストオラクルの一覧と出所が報告に揃っているかを確かめる。

### 要求と照合する

照合する。
追加された型、関数、ファイル、抽象、設定、依存を変更の要求に対応付け、既存の要素で足りなかったかを確かめる（[scope](../norms/scope/README.md) のグループ。再利用の判定は [reuse-before-new](../norms/scope/reuse-before-new.md)）。
既定からの逸脱は、決定の記録に理由と見直しの契機があるかを確かめ、契機が成立していれば標準へ戻す指摘を返す。
読んで照合する時間は、実行した検証が判定しない種類の欠陥に使う。要求との不一致、書かれなかった場合（拒否、失敗、空、境界の経路の欠落）、到達できるエンドポイントから守るものへ届く経路、読み手が取り違える名前と構造である。成立した判定がある性質を、コードを読んで確かめ直さない。

### 指摘を返す

指摘を返す。機械で判定できる指摘は、判定できる最も内側の手段で検査を足す提案として返す（[machine-enforced-constraints](../norms/verification/machine-enforced-constraints.md)）。
critical と major が無ければ変更を通し、minor と提案は一覧で返して変更を止めない。規律に当たらない好みの扱いは [finding-reports](./rules/finding-reports.md) による。
現在の要求に対応しない将来用の抽象、設定、依存を、改善案として求めない。

### 同意しない指摘を上げる

書いた作業者が指摘に同意しなければ、初回の指摘でも、やり取りを重ねて決めずに、変更の要求を決める者へエスカレーションする（[review-disagreements](./rules/review-disagreements.md)）。

### 修正の差分を再レビューする

修正を受けたら、修正の差分と影響先だけを再レビューする（[re-review-limits](./rules/re-review-limits.md)）。

## 止める条件

- 終える時点と止める時点は、[re-review-limits](./rules/re-review-limits.md) による。
- 同意しない指摘が決まっていない: 変更を完了としない。
- 書いた作業者の自己照合で、レビューを代替しない。

## 戻り先

- 局所の欠陥や規律の違反: [implementation](./implementation.md) か [refactoring](./refactoring.md)。
- 一つの目的に絞れていないか、読み通せない大きさの変更: [implementation の「作業単位を決める」](./implementation.md#作業単位を決める)。
- 責務、コンテキストの境界、契約の問題と、新しいシステムか構造を大きく変える変更でのリスク、感度ポイント、トレードオフの書き出しの欠落: [design](./design.md)。
- 受入の検査の不足: [verification](./verification.md)。

## 範囲外

- 標準そのものの監査と改訂。標準のリポジトリの保守が行う。
- 指摘の修正。
