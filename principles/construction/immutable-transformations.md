## 値は不変に扱い、処理を入力から出力を返す変換の合成で組む

状態の変化は新しい値の生成として表し、共有された値を書き換えない。
処理は、入力から出力を返す変換をデータ依存に沿って合成して組み、前段の出力が保証する性質が後段の前提を満たすところだけをつなぐ。変換の段ごとに class、フレームワーク、queue を設けず、関数の合成で表せる処理はその形に保つ。
並行に走る枝の寿命と合流は concerns の [structured-concurrency](../../concerns/concurrency/structured-concurrency.md) が持つ。

- 強さ: 既定
- 前提: 業務の意味を持つ値、プロセスや契約の境界を越える値、共有される値。所有者が一つで外へ漏れない局所の可変（関数の内の累積、大きな buffer、計測で根拠を示した hot path）は対象外。
- 引き換え: 値を生成する費用。構造の共有で丸ごとの複製を避けられる。
- 判定:
  - 引数で受けた共有のオブジェクトや配列を、破壊的に更新している。
  - 読み取り専用で渡すデータに、書き換えられるコレクションを露出している。
  - 型が合うことだけを理由に、後段の前提を満たさない出力を連ねている。

### 例

共有の配列を書き換えると、呼び出し側の `order` まで変わる。

```ts
function addLine(order: Order, line: OrderLine): void { order.lines.push(line); }
```

新しい値を返せば、呼び出し側の `order` は変わらない。

```ts
function addLine(order: Order, line: OrderLine): Order {
  return { ...order, lines: [...order.lines, line] };
}
```
