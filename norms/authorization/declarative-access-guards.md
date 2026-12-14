## 認可は入口ごとの宣言として表し、保護入口で強制する

認可を、入口ごとに操作、対象の選び方、ポリシー、評価する時点を持つ宣言として表し、入口に束ねた保護入口で強制する。業務の処理は認可を呼ばず、許可の結果を引数に受け取らない。一覧の絞り込みでは、保護入口が許す範囲を問い合わせの入力として渡す（[filter-collections](./filter-collections.md)）。
ポリシーは役割、属性、関係などの方針のモデルで表し、業務の処理から切り離す。こうすると、完成した業務の処理を変えずに、入口へ認可を付けて変えられ、どの入口にどのポリシーが効くかを宣言の一覧で確かめられる。

- 強さ: 既定
- 前提: `権限の差: あり` の系で、公開する入口か呼び出し元の種類が複数あるもの。入口が少なく、ポリシーが一つの条件で済む系では、入口での明示の検査で足りる。
- 引き換え: 宣言の仕組みを作る費用を払う。宣言と入口の一覧の一致を機械で検査する費用は、入口が多いときにだけ見合う。関係に基づくポリシーのために外部の認可エンジンを置くと、その運用の費用も払う。
- 実現する: [evaluate-at-entry](./evaluate-at-entry.md)、[default-deny](./default-deny.md)
- 判定:
  - 業務の処理が、認可の呼び出しや許可の結果を受け取っている。
  - どの入口にどのポリシーが効くかを、宣言から辿れない。

### 例

```text
cancelOrder(subject, orderId, authorizer):
  authorizer.check(subject, "orders:cancel", orderId)
```

```text
protect(cancelOrder, operation: "orders:cancel", target: orderById, policy: ownerOrManager, apply: afterTargetLoad)
cancelOrder(order) -> Result<Order, E>
```
