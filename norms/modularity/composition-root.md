## 具体の選択は組立点だけが行い、構成要素は依存を型に現れる形で受け取る

どの詳細を使うかの選択と配線は、プロセスの入口の近くの組立点に集め、組立点には業務の判断を置かない。
組立点は配線を構築関数（core やコンテキストの構築入口）に分けて呼んでよく、構築関数は設定源を読まない組立点の一部として扱う（[structure/core/composition](../../structure/core/composition.md)）。
構成要素は依存を型に現れ、差し替えられる形（構成子の引数、関数の引数、能力の型の要求）で受け取り、その場で探す解決（service locator、グローバル、単一インスタンスの静的な取得口）を使わない。この性質を満たす形はどれも正しく、どれを使うかはプロジェクトの中で揃える（[consistent-patterns](../code/consistent-patterns.md)）が、他の形を禁止しない。
実行時に選ぶ依存は、目的の型だけを作る注入したファクトリで生成し、純粋な核は依存でなく値を引数で受け取る（[effects-at-boundaries](../effects/effects-at-boundaries.md)）。

- 強さ: 既定
- 前提: 系が差し替える詳細を持つアプリケーションである。ライブラリは組立点を持たず、利用者の組立点から依存を受け取る。
- 引き換え: 配線の記述が一箇所に集まって長くなる。
- 実現する: [stable-abstract-dependencies](./stable-abstract-dependencies.md)
- 判定:
  - 組立点とそこから呼ばれる構築関数の外で、詳細の具体型（adapter）を生成している、または DI コンテナを参照している。
  - 依存を型に現さず、実行箇所で探して取得している。
  - 依存が型に現れる形の一つを、他の形を使ったことだけを理由に違反として扱っている。

### 例

殻の構成要素は port を構成子で受け、純粋な `priceOf` は値だけを受ける。
具体型を知るのは `main` だけである。

```ts
class QuotePrice {
  constructor(private rates: RateRepository) {}
  async run(sku: SkuId): Promise<Price> { return priceOf(await this.rates.find(sku)); }
}

function main() {
  const rates = new PostgresRateRepository(connection);
  serve(new QuoteController(new QuotePrice(rates)));
}
```
