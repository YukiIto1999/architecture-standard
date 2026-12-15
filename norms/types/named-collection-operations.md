## 規則を持つ集合は、その規則と業務の問いを所有する型に閉じる

集合全体の制約（同じ商品の明細を重ねない）がある集合や、業務の名前で呼ぶ集計、絞り込み、並べ替えを伴う集合は一つの型にする。制約は構築と更新で守り、集計は業務の問いの名前が付いた操作として公開する。
呼び出し側は、内部の配列を取り出して同じ集計を書き直さない。型の内部の書き方（ループか高水準の操作の連鎖か）は読みやすさと効率で決める。書き方を変えるだけでは規則の置き場は変わらない。

- 強さ: 既定
- 前提: 集合が、集合全体の制約を持つか、同じ集計や絞り込みを二箇所以上で要する。一箇所でしか使わない集計と、業務の意味を持たない一時の配列は対象外。
- トレードオフ: 型が一つ増え、外への出力（保存、表示、送信）では配列へ戻す変換が要る。
- 詳細化する: [meaning-in-types](./meaning-in-types.md)
- 判定:
  - 同じ絞り込みや集計が、集合の外の複数の箇所に書かれている。
  - 集合全体の制約が、要素の型の検証だけで済まされている。
  - 集合の型が、内部の配列を書き換えられる形で公開している。

### 例

明細の集合を型にし、同じ商品を重ねない制約を構築で検査し、課税対象の合計を業務の問いの名前で公開する。

```ts
class OrderLines {
  private constructor(private readonly lines: readonly OrderLine[]) {}

  static of(lines: readonly OrderLine[]): OrderLines | Error {
    const products = new Set(lines.map((line) => line.productId.value));
    return products.size === lines.length ? new OrderLines([...lines]) : new Error("duplicated product");
  }

  taxableTotal(): Money {
    return this.lines.filter((line) => line.isTaxable()).reduce((sum, line) => sum.plus(line.amount), Money.zero);
  }
}
```
