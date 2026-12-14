# 実装の順序

実装は、作業単位を決め、期待値を先に決めたテストリストから、検査が正しい理由で落ちることを見てから実装して緑にし、緑の間に構造を直す。
合意した成果が複数の段をまたぐ一つの流れなら、各段を厚くする前に、流れの端から端までを最も薄く通す。

## 順序

### 作業単位を決める

作業単位を決める。一つの目的と一つの取り消し理由を持ち、検証して一つの Git のコミットにできる範囲にする。
大きな成果は、利用者に見える区切り（作業の段、規則の場合分け、扱うデータの種類、操作の種類）で分け、技術の層（画面、API、保存）で分けない。層で分けた単位は、全部が揃うまで受入条件を一つも満たさない。
[design の「要件と受入条件を定める」](./design.md#要件と受入条件を定める) の対応から、この単位が満たす受入条件と、残る範囲を確かめる。

### 流れを最も薄く通す

合意した成果が複数の段をまたぐ一つの流れ（取り込みから通知まで、入力から保存と表示まで）で、その端から端までがまだ一度も通っていなければ、最初の作業単位で、各段を最も薄く実装して流れの端から端までを通す。その後の作業単位で、段ごとに厚くする。

### 変更の帰属を決める

変更がどのアクターのどの use-case に属するかを決める（[split-by-change-reason](../norms/modularity/split-by-change-reason.md)）。
処理を起こす操作から結果までを辿り、新しい判断をどこが引き受け、どの呼び出し元に同じ判断が要るかを決める。
状態を変える場合は、その値を読む経路と書く経路を辿り、保存しなければ失われる事実と、そこから導ける結果を分ける（[derive-state-from-facts](../norms/facts/derive-state-from-facts.md)）。

### テストリストを作る

テストリストを作る。各項目に、期待値の出所（要求、合意した例、契約）、入力、期待結果、観測する公開面を対応付ける。入力の区分は [choose-technique-by-property](../norms/verification/choose-technique-by-property.md) が定める領域から選ぶ。
期待結果は、実装を書く前のこの段で [independent-oracle](../norms/verification/independent-oracle.md) に従って決める。既存の検査の期待値を変える項目には、[protected-judges](./rules/protected-judges.md) が求める出所を添える。

### 検査が落ちることを確かめる

リストから検査を書き、振る舞いの無い状態で、期待した理由で落ちることを確かめる（[tests-before-implementation](../norms/verification/tests-before-implementation.md)、[judges-fail-on-violation](../norms/verification/judges-fail-on-violation.md)）。一度に書く項目の数は、失敗の原因を切り分けられる範囲で選び、初回は公開面を通して確かめられる最小の振る舞いにする。
落ちなければ、既に仕様を満たしているのか検査が足りないのかを分け、検査の不足は直す。

### 最小の実装で緑にする

[変更の帰属を決める](#変更の帰属を決める) で決めた箇所に、書いた検査を満たす最小の実装を書いて緑にする。満たす手段は [reuse-before-new](../norms/scope/reuse-before-new.md) の段の順に探す。コードの書き方と注釈は [code](../norms/code/README.md) の規範による。同じ判断が要る呼び出し元を切り替え、不要になった判定を取り除く。

### 緑の間に構造を直す

緑の間に、現在の目的に要る構造改善を [refactoring](./refactoring.md) の順序で行う。

### 残りの項目を繰り返す

残りの項目について [検査が落ちることを確かめる](#検査が落ちることを確かめる) から繰り返す。作業中に気づいた振る舞いは、その場で実装せずリストへ足す。

### 探索で欠陥を探す

変更が、自動の検査も受入条件の観測も確かめない性質（使い勝手、想定外の組み合わせ、仕様の漏れ）を含む単位では、目的を定めた探索で欠陥を探す（[exploratory-testing](../norms/verification/exploratory-testing.md)）。探索は発見のためのもので完了の条件にせず、行わなかったときはその性質を未確認として報告する。見つけた欠陥は、直していない版で落ちる検査としてリストへ足して [検査が落ちることを確かめる](#検査が落ちることを確かめる) へ、仕様の漏れは design へ戻す。探索の記録は作業の記録として扱う（[separate-document-types](../norms/documentation/separate-document-types.md)）。

### 単位を Git のコミットにする

この単位が触れた性質の検査が通った内容で、この単位に属する差分だけを選んで Git のコミットにし、主幹へ頻繁に統合する（[frequent-trunk-integration](../norms/change/frequent-trunk-integration.md)、手段は [Git](../tools/build/git.md)）。受入の入口全体は Git のコミットごとに待たない。
終えた単位を [design の「要件と受入条件を定める」](./design.md#要件と受入条件を定める) の対応へ戻し、未達の項目から、独立に進められる次の単位を選ぶ。依頼の成果が揃ったら、送る内容に対して [verification](./verification.md) の受入を行う。

## 止める条件

- [変更の帰属を決める](#変更の帰属を決める) の帰属に答えられない、または期待値が決まっていない項目がある: 実装から逆算せず、止めて design へ戻す。
- 緑にならない原因が、仕様の矛盾か、要る成功の実現不能にある: 実装を曲げて緑にせず、止めて design へ戻す。
- 別の目的か取り消し理由を持つ変更が現れた: 現在の単位を検証して Git のコミットにしてから、次の単位にする。全部を終えた後の差分の選別へ分割を先送りしない。
- 作業単位の Git のコミットや、部分の段の緑だけで依頼の完了としない。流れの端から端までの受入を含め、受入条件の対応に未達か未確認が残るなら、それを報告する。
- 同じ検査が、原因の仮説を変えた修正を二回加えても通らない: 修正を重ねずに止め、原因の調べ直しか design へ戻す。
- 依頼か host の方針が許していない破壊的な操作、公開、不可逆な変更が次の段に要る: [confirm-irreversible-operations](./rules/confirm-irreversible-operations.md) で止めて確かめる。

## 戻り先

- 帰属、期待値、仕様の矛盾: [design](./design.md)。
- 変える箇所の意味や状態の正本が分からない: [recovery](./recovery.md)。
- 検証の失敗: [verification](./verification.md) の戻り先。
- 完了の前のレビュー: [independent-review](./rules/independent-review.md) が求める変更なら [review](./review.md)。

## 範囲外

- リリースの可否。
- テストの技法と入力領域の選び方（[verification](../norms/verification/README.md)）。
