## ログと計測の呼び出しは殻に置き、核は判断と途中の事実を値で返す

ログ、計測、トレースの呼び出しも入出力であり、業務の判断を持つ核に置かない。
観測したい途中の事実は、核が判断の結果と一緒に値で返し、殻が記録する。
利用者の端末で動く面（viewer、拡張）から届いた観測は、信頼境界の外からの入力として検証してから集計に使う。

- 強さ: 既定
- 前提: 業務の判断を核に集めている系（[effects-at-boundaries](../../principles/separation/effects-at-boundaries.md) が効く系）。
- 引き換え: 途中の事実を観測したい処理では、核の戻り値が増える。
- 詳細化する: [effects-at-boundaries](../../principles/separation/effects-at-boundaries.md)
- 判定:
  - 業務の判断の関数が、logger や meter を import するか引数に取る。
  - 端末から届いた観測の値を、検証せずに集計や業務の判断に使っている。

### 例

核にログを入れると、判断のテストにも観測の足場が要る。

```text
function decide(x) { log("deciding"); return x.ok ? a : b }
```

核は判断だけを返し、殻が観測を記録する。

```text
function decide(x) { return x.ok ? a : b }

function observeDecision(x) {
  result = decide(x)
  record("decision.completed", result)
  return result
}
```
