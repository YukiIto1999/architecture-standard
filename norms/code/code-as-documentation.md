## 現在の意味はコメントでなくコードの構造と名前で表し、読めない箇所はコメントを足さずにコードを直す

現在の概念、責務、不変条件、処理の流れ、副作用は、フォルダ、ファイル、型、関数の構造と名前、型と制約、コード本体で表す。
読めない箇所はコメントや文書で補わず、配置、分割、名前、型を直す。名前が副作用を偽らないことは [names-reveal-effects](../naming/names-reveal-effects.md) が持つ。
説明を別に持つと、コードと同期させ続けることになり、同期が切れた説明はコードと食い違ったまま読まれる。

- 強さ: 既定
- 前提: `寿命: 期限つき / 継続する`。宣言の契約、採らない理由、未実装の要件と入力の契約は、この規範の外にある（置き場は information-owners）。
- 引き換え: 名前と構造を直す手間は、コメントを一行足すより大きい。言語や道具の制約で構造に表せないときは、その制約を [rejected-alternatives](./rejected-alternatives.md) の形で書く。
- 詳細化する: [information-owners](../documentation/information-owners.md)
- 判定:
  - コードの処理を言い換えるだけの実装コメントがある。
  - 処理の段や条件の意味を、関数や変数の名前でなくコメントで区切っている。
  - 処理が呼び出し側の前提に暗黙に依存し、確かめるのに呼び出し側まで読ませる。

### 例

処理を言い換えるコメントは、意味をコードの外に置く。

```ts
// 検証を通った注文の予約
for (const order of orders) {
  if (isValid(order)) reserve(order);
}
```

意味を名前に移す。

```ts
for (const order of validOrders(orders)) {
  reserve(order);
}
```
