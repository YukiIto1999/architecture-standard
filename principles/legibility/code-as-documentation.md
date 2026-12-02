## 現在の意味はコメントでなくコードの構造と名前で表し、名前が示さない副作用を持たせない

現在の概念、責務、不変条件、処理の流れ、副作用は、フォルダ、ファイル、型、関数の構造と名前、型と制約、コード本体で表す。
読めない箇所はコメントや文書で補わず、配置、分割、名前、型を直す。
値を返す問い合わせの名前の関数は業務の状態を変えず、状態を変える関数は命令の名前にする。
説明を別に持つとコードと同期させ続けることになり、名前が副作用を隠すと呼び出し側が誤って使う。

- 強さ: 既定
- 前提: 寿命: 期限つき / 継続する。宣言の契約、採らない理由、未実装の要件と入力の契約は、この規範の外にある（置き場は information-owners）。
- 引き換え: 名前と構造を直す手間は、コメントを一行足すより大きい。言語や道具の制約で構造に表せないときは、その制約を [rejected-alternatives](../comment/rejected-alternatives.md) の形で書く。
- 詳細化する: [information-owners](../documentation/information-owners.md)
- 判定:
  - コードの処理を言い換えるだけの実装コメントがある。
  - 名前が示さない業務の状態の変更がある（判定や取得の名前の関数が状態を変える、命令が問い合わせの結果を兼ねる）。
  - 処理が呼び出し側の前提に暗黙に依存し、確かめるのに呼び出し側まで読ませる。

### 例

処理を言い換えるコメントは意味をコードの外に置き、`withdraw` が残高を返すと命令か問い合わせかが読めない。

```ts
// 検証を通った注文の予約
for (const order of orders) {
  if (isValid(order)) reserve(order);
}
const balance = account.withdraw(amount);
```

意味を名前に移し、命令と問い合わせを分ける。

```ts
for (const order of validOrders(orders)) {
  reserve(order);
}
account.withdraw(amount);
const balance = account.balance();
```
