## 業務の区分は直和で表し、区分で変わる判断を業務の名前を持つ操作に置く

業務の対象を一つの軸で排他的な場合に分ける区分は判別子つきの直和で表し、値や事実から場合を決める分類条件を一箇所に置く。
区分で変わる判断は、その判断の変更理由を持つ責務に業務の名前を持つ操作として置き、場合ごとの分岐をその内側に閉じる。独立した責務の判断（送料、請求書の表示、特典）は区分の型へ集めず、それぞれの責務が区分を引数に受けて持つ。
網羅検査は宣言した場合を扱うことだけを保証するので、分類条件の重なりと抜けは境界値のテストで確かめる。

- 強さ: 既定
- 前提: 業務の意味を持つ区分のうち、判断が二箇所以上で変わるか、場合が増えうるもの。業務の分類を表さない技術的な条件分岐は対象外。
- 引き換え: 区分の型と、場合ごとの分岐を持つ操作が増える。
- 詳細化する: [illegal-states-unrepresentable](./illegal-states-unrepresentable.md)
- 判定:
  - 同じ区分による分岐が、呼び出し側の複数の箇所に裸の値（文字列、数値）で書かれている。
  - 区分の分岐に既定の枝があり、場合の追加が型検査に現れない。
  - 区分の型に、変更理由の異なる複数の責務の判断が集まっている。

### 例

会員区分を文字列で受けて呼び出し側で分岐すると、綴りの誤りと区分の追加が既定の枝へ静かに流れ、同じ分岐が各所に複製される。

```ts
function checkoutTotal(subtotal: Money, tier: string, parcel: Parcel): Money {
  if (tier === "gold") return subtotal;
  return subtotal.plus(standardShippingFee(parcel));
}
```

区分を直和にし、分類条件を `memberTierOf` に、区分で変わる送料の判断を `shippingFee` に置く。
`checkoutTotal` は区分の名前も数も知らず、区分を足すと `shippingFee` の不足を型検査が指す。

```ts
type MemberTier = { kind: "gold" } | { kind: "silver" } | { kind: "basic" };

function memberTierOf(annualPurchase: Money): MemberTier { /* ... */ }

function shippingFee(tier: MemberTier, parcel: Parcel): Money {
  switch (tier.kind) {
    case "gold": return Money.zero;
    case "silver": return reducedShippingFee(parcel);
    case "basic": return standardShippingFee(parcel);
  }
}

function checkoutTotal(subtotal: Money, tier: MemberTier, parcel: Parcel): Money {
  return subtotal.plus(shippingFee(tier, parcel));
}
```
