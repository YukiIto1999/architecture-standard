## 具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る

どの詳細を使うかの選択と配線は、プロセスのエントリポイントの近くのコンポジションルートに集め、コンポジションルートには業務の判断を置かない。
コンポジションルートは配線をファクトリ関数（core やコンテキストを構築するエントリポイント）に分けて呼んでよい。ファクトリ関数は、設定のソースを読まないコンポジションルートの一部として扱う。
構成要素は依存を、型に現れて差し替えられる形（コンストラクターの引数、関数の引数、能力の型の要求）で、自分が使う分だけ受け取り、その場で探す解決（サービスロケーター、グローバル、単一インスタンスを静的に取得する API、名前による取り出し）を使わない。この性質を満たす形はどれも正しく、どれを使うかはプロジェクトの中で揃える（[consistent-patterns](../code/consistent-patterns.md)）が、他の形を禁止しない。
実行時に選ぶ依存は、目的の型だけを作る注入したファクトリで生成し、純粋なコアは依存でなく値を引数で受け取る（[effects-at-boundaries](../effects/effects-at-boundaries.md)）。

- 問い: 具体の詳細の選択と配線をどこで行い、構成要素は依存をどう受け取るか。
- 前提: 常に
- 範囲の注: 差し替える詳細を持つアプリケーションに適用される。ライブラリはコンポジションルートを持たず、利用者のコンポジションルートから依存を受け取る。
- 強さ: 既定
- トレードオフ: 配線の記述が一箇所に集まって長くなる。
- 判定:
  - コンポジションルートとそこから呼ばれるファクトリ関数の外で、詳細の具体型（adapter）を生成している、または DI コンテナを参照している。
  - 依存を型に現さず、実行箇所で探して取得している。
  - すべての依存を持つ一つの環境かコンテナを、その一部しか使わない構成要素が受け取っている。
  - 依存が型に現れる形の一つを禁じる検査か規約がある。
- 根拠: [stable-abstract-dependencies](./stable-abstract-dependencies.md)

### 例

シェルの構成要素は port をコンストラクターで受け取り、純粋な `priceOf` は値だけを受け取る。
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
