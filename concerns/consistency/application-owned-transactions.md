## コミットの範囲と条件は use-case が決め、domain とストアはトランザクションを扱わない

use-case は、一つのコミットに含める書き込みと記録、判断に必要な読み取り、コミットするか中止するかの条件、結果の分類を決め、application が宣言したトランザクション範囲の抽象を通して、開始からコミットまでを組む。同じコンテキストの別々の業務モデル（集約）の判断を一つのコミットにまとめるのは use-case の役割である。モデルの分割はアクターと変更理由で決め、同時にコミットしたいことをモデルを統合する理由にしない。domain は不変条件と状態遷移の純粋な判断だけを持ち、ストアは渡された範囲の中で読み書きし、composition は抽象に実装を結び付けるだけにする。成否から自動でコミットか中止かを決める API（クロージャの成功と失敗で決めるもの）に use-case の本体を渡さない。関数を受け取る形かどうかではなく、コミットの条件と [commit-outcome](./commit-outcome.md) の分類を use-case が持ち続けるかで判断する。

- 強さ: 既定
- 前提: システムが、業務の判断を持つコンポーネントと、データストアを読み書きするコンポーネントを分け、その間に業務操作を組むコンポーネントを置く。層を分けない小さなシステムでは、コミットの条件を、書き込みを行う関数の一箇所に置けば足りる。use-case の組み方を Effect 型で記述するかは [effect-system](../../principles/effects/effect-system.md) が決める。
- トレードオフ: 範囲の抽象とその実装を、use-case ごとに用意する手間がかかる。自動でコミットを決める API より記述が長くなる。
- 実現する: [aggregate-integrity](./aggregate-integrity.md)、[state-event-atomicity](./state-event-atomicity.md)
- 判定:
  - domain がトランザクションを受け取るか、コミットか中止を呼んでいる。
  - ストア、adapter、composition が独立にトランザクションを開始するかコミットしている。
  - 同じコンテキストの業務モデルが、一つのコミットに含めるためだけに一つのモデルへ統合されている。
  - application がドライバーのトランザクションの型やエラーの型を直接参照し、ドライバーのエラーの値や文字列が業務の失敗にそのまま含まれている。

### 例

次の前者は use-case にドライバーのトランザクションを渡し、成否だけでコミットを決める。後者は use-case が範囲の抽象を通して、条件と結果の分類を自ら扱う。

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
