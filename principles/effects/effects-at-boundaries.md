## 業務の判断を副作用のないコアに集め、入出力を外側のシェルに置く

業務の計算、変換、判定は、入出力、永続化、時刻、乱数、外部通信を行わない関数に集め、必要な値を引数で受け取って判断を値で返す。
シェルは入力を読み、コアを呼び、結果を書く。シェルはコアを呼べるが、コアはシェルを呼ばない。
ログ、計測、トレースの呼び出しも入出力であり、コアに置かない。観測したい途中の事実は、コアが判断の結果と一緒に値で返し、シェルが記録する。
コアとシェルの境目の判断は [transitive-effect-classification](./transitive-effect-classification.md) が、副作用の記述と実行は [effect-system](./effect-system.md) が詳細化する。
記録に付ける時刻をどの時計（アプリケーション、データストア、注入した時計）から取るかは [record-time-source](../../concerns/time/record-time-source.md) が定める。

- 強さ: 既定
- 前提: 業務の判断を持つ処理。判断がほとんどなく入出力を中継するだけの処理は対象外。
- トレードオフ: 判断の途中で追加の読み取りが必要な処理は、コアが次に読むものを値で返し、シェルが読み取る形になって手順が長くなる。途中の事実を観測したい処理では、コアの戻り値が増える。
- 判定:
  - 業務の判断の関数が、現在時刻の取得、乱数、永続化、外部通信、可変のグローバル状態の参照を行う。
  - 業務の判断の関数が、ロガーやメーターをインポートするか引数に取る。
  - コアの単体テストに、実物の入出力かモックが必要になる。

### 例

判断の途中で時刻を取得して書き込むと、実行ごとに結果が変わり、テストに実物の依存が要る。

```ts
function expireIfStale(token: Token): void {
  if (token.expiresAt < Date.now()) repository.markExpired(token.id);
}
```

時刻をシェルで取得し、コアは判断を値で返す。

```ts
function decideExpiry(token: Token, now: Instant): "expire" | "keep" {
  return token.expiresAt < now ? "expire" : "keep";
}

function expireIfStale(token: Token, clock: Clock, repository: TokenRepository): void {
  if (decideExpiry(token, clock.now()) === "expire") repository.markExpired(token.id);
}
```
