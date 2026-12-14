## 業務の判断を副作用のない核に集め、入出力を外側の殻に置く

業務の計算、変換、判定は、入出力、永続化、時刻、乱数、外部通信を行わない関数に集め、要る値を引数で受け取って判断を値で返す。
殻は入力を読み、核を呼び、結果を書く。殻は核を呼べるが、核は殻を呼ばない。
ログ、計測、トレースの呼び出しも入出力であり、核に置かない。観測したい途中の事実は、核が判断の結果と一緒に値で返し、殻が記録する。
核と殻の境目の判断は [transitive-effect-classification](./transitive-effect-classification.md) が、効果の記述と実行は [effect-system](./effect-system.md) が詳細化する。
記録に付ける時刻をどの時計（アプリケーション、データストア、注入した時計）から採るかは [record-time-source](../time/record-time-source.md) が持つ。

- 強さ: 既定
- 前提: 業務の判断を持つ処理。判断がほとんどなく入出力を中継するだけの処理は対象外。
- 引き換え: 判断の途中で読み足しが要る処理は、核が次に読むものを値で返し、殻が読み足す形になって手順が長くなる。途中の事実を観測したい処理では、核の戻り値が増える。
- 判定:
  - 業務の判断の関数が、現在時刻の取得、乱数、永続化、外部通信、可変のグローバル状態の参照を行う。
  - 業務の判断の関数が、logger や meter を import するか引数に取る。
  - 核の単体テストに、実物の入出力かモックが要る。

### 例

判断の途中で時刻を取得して書き込むと、実行ごとに結果が変わり、テストに実物の依存が要る。

```ts
function expireIfStale(token: Token): void {
  if (token.expiresAt < Date.now()) repository.markExpired(token.id);
}
```

時刻を殻で取得し、核は判断を値で返す。

```ts
function decideExpiry(token: Token, now: Instant): "expire" | "keep" {
  return token.expiresAt < now ? "expire" : "keep";
}

function expireIfStale(token: Token, clock: Clock, repository: TokenRepository): void {
  if (decideExpiry(token, clock.now()) === "expire") repository.markExpired(token.id);
}
```
