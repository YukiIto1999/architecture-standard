## コミットの範囲と条件は use-case が持ち、domain と store はトランザクションを扱わない

use-case が、一つのコミットに含める書き込みと記録、判断に必要な読み、コミットか中止かの条件と結果の分類を持ち、application が宣言したトランザクションの範囲の抽象を通して開始からコミットまでを組む。同じコンテキストの別々の業務モデル（集約）の判断を一つのコミットにまとめるのは use-case の役割で、モデルの分割はアクターと変更理由で決め、同時にコミットしたいことをモデルを統合する理由にしない。domain は不変条件と遷移の純粋な判断だけを持ち、store は渡された範囲の中で読み書きし、composition は抽象に実装を結ぶだけにする。成否から自動でコミットか中止かを決める API（closure の成功と失敗で決めるもの）に use-case の本体を渡さない。関数を受け取る形かどうかでなく、コミットの条件と [commit-outcome](./commit-outcome.md) の分類を use-case が持ち続けるかで判断する。

- 強さ: 既定
- 前提: 系が application と domain と infrastructure を分ける構成（[structure/core/application](../../structure/core/application.md)）。層を分けない小さな系では、コミットの条件を書き込みを行う関数の一箇所に置けば足りる。use-case の組み方を効果の記述にするかは [effect-system](../effect/effect-system.md) が決める。
- 引き換え: 範囲の抽象とその実装を、use-case ごとに用意する手間がかかる。自動でコミットを決める API より記述が長くなる。
- 実現する: [aggregate-integrity](../../principles/data/aggregate-integrity.md)、[state-event-atomicity](./state-event-atomicity.md)
- 判定:
  - domain がトランザクションを受け取るか、コミットか中止を呼んでいる。
  - store、adapter、composition が独立にトランザクションを開始するかコミットしている。
  - 同じコンテキストの業務モデルが、一つのコミットに含めるためだけに一つのモデルへ統合されている。
  - application が driver のトランザクションの型やエラーの型を名指しし、driver のエラーの値や文字列が業務の失敗に載っている。

### 例

次の前者は use-case に driver のトランザクションを渡し、成否だけでコミットを決める。後者は use-case が範囲の抽象を通して条件と結果の分類を持つ。

```text
atomic(useCase, command):
  transaction = driver.begin()
  result = useCase(transaction, command)
  if result is success: transaction.commit() else transaction.abort()
```

```text
placeOrder(scopes, command):
  scope = acquire scopes.begin() release scope.release()
  decide Order.place and Inventory.reserve from values read through scope
  if either is refused: end rejected
  scope.insertOrder(order); scope.insertReservation(reservation)
  match scope.commit(): committed -> placed | notCommitted -> failed | outcomeUnknown -> outcomeUnknown
```
