## 意味と規則を持つ値は、その規則を所有する型に閉じ、型の内部の形は保証で決めない

計算、比較、単位、端数、正規化の規則を持つ値と、取り違えても型検査を通ってしまう値は専用の型にし、規則を型の操作として一箇所に置く。
値型は生成時に不変条件を検証して不変に保ち、利用側に計算式や比較を書き直させない。値型には値自身の意味に属する操作だけを置き、値引きの方針や請求の可否のように別の役割が変える判断を集めない。
求めるのは、意味と制約を一つの型が守り、呼び出し側から規則が読めることであり、型の内部の形（項目の数、一つの値を包むかどうか）は読みやすさと効率で決める。保証を増やさない薄い包みを作らない。

- 強さ: 既定
- 前提: 値が次のどれかに当たる。モデルや契約の境界を越えて受け渡される。規則（計算、比較、単位、端数）を持つ。同じ構造で意味の違う値と取り違えうる（単価と数量、顧客 ID と注文 ID）。不変条件が複雑で寿命が長い。一つのモデルが private に持つ値と、フィールドに制約があるだけの値は対象外で、そのモデルの構築と更新が制約を守る。
- 引き換え: 型と変換が増える。同じ規則が複数の箇所に現れたときに型へ集めるかは、[no-speculation](../construction/no-speculation.md) の知識の一致で決める。
- 判定:
  - 同じ値の計算式や比較が、利用側の複数の箇所に書かれている。
  - 意味の違う同じ構造の値（数値の単価と数量）が、入れ替えても型検査を通る。
  - 検証、正規化、区別、操作のどれも担わない、別名か一つの値の包みだけの型がある。

### 例

裸の数値で渡すと、数量と税率を入れ替えた呼び出しも型検査を通り、端数の扱いは関数の本体にしか現れない。

```ts
function lineTotal(unitPrice: number, quantity: number, taxPercent: number): number { /* ... */ }
const total = lineTotal(unitPrice, taxPercent, quantity);
```

金額の型が検証と計算と比較を持てば、取り違えた呼び出しも金額どうしの乗算も型検査が拒む。

```ts
const percentBase = 100n;

class Money {
  private constructor(private readonly yen: bigint) {}
  static ofYen(yen: bigint): Money | Error { return yen < 0n ? new Error("negative amount") : new Money(yen); }
  times(quantity: Quantity): Money { return new Money(this.yen * quantity.count); }
  withTax(rate: TaxRate): Money { return new Money((this.yen * (percentBase + rate.percent)) / percentBase); }
  isAtLeast(threshold: Money): boolean { return this.yen >= threshold.yen; }
}

const total = unitPrice.times(quantity).withTax(taxRate);
```
