## 型で消せない前提と不変条件は、それに依存する地点で実行時に確かめ、違反はリリースビルドでも欠陥として止める

型と検証付きの構築で表せる前提は、型で消す（[illegal-states-unrepresentable](../types/illegal-states-unrepresentable.md)、[parse-at-boundary](../types/parse-at-boundary.md)）。型で表せずに残る前提（引数どうしの関係、到達しないはずの分岐、状態を変えた後に成り立つはずの関係、呼び出しの順序）は、それに依存する地点で実行時に確かめ、違反したら欠陥として例外のスローか異常終了で止める（[typed-expected-failures](./typed-expected-failures.md)）。
違反を記録するだけで処理を続けると、壊れた状態が保存や外部への副作用へ進み、原因から離れた所で別の誤りとして現れる。止めるのは違反が起きた操作で、外への応答は [public-error-shape](../../concerns/apis/public-error-shape.md) に従う。
確認はリリースビルドにも残す。デバッグビルドでだけ動く確認に回すのは、確認のコストが問題になると計測で示したものに限る（[optimize-after-measurement](../scope/optimize-after-measurement.md)）。
違反の報告には、違反した条件と実際の値を含め、記録から原因をたどれるようにする。シークレットの値は含めない。シークレットを含みうる値は封じた型のまま報告に入れ、型に中身を伏せさせる（[sealed-secret-type](../../concerns/secrets/sealed-secret-type.md)）。
信頼境界の外から届いた値の不正は欠陥でなく想定内の失敗なので（[value-origin-classification](./value-origin-classification.md)）、この確認では止めない。

- 強さ: 既定
- 前提: 型で表せない前提か不変条件に依存する処理。
- トレードオフ: 確認を実行するコストと、違反で止まる操作が増えることを受け入れる。止まった操作の利用者には、業務の結果でなく汎用のエラーが返る。
- 詳細化する: [typed-expected-failures](./typed-expected-failures.md)
- 判定:
  - 型で表せない前提に依存する処理が、前提を確かめずに進むか、到達しないはずの分岐で既定の値を返して続けている。
  - 前提の違反を、記録するだけか握りつぶして処理を続けている。
  - リリースビルドで無効になる確認だけで前提を守っていて、その理由となる計測が無い。
  - 信頼境界の外から届いた値の不正を、前提の確認で欠陥として止めている。
  - 違反の報告に、違反した条件か実際の値が無い。
  - 違反の報告に、封じた型から取り出したシークレットの値が入っている。

### 例

```text
allocate(total: Money, weights: NonEmptyList<Weight>): List<Money>
  parts = ...
  ensure sum(parts) == total,
         "allocation lost or added amount: total={total} sum={sum(parts)} parts={parts}"
  return parts
```

端数の配り方によって部分の合計が元の金額とずれる誤りは、型では表せない。配分を計算した直後に合計を確かめ、ずれた値を報告に含めて止める。確かめずに進むと、ずれた金額が請求に保存され、後の締めで合計の食い違いが別の誤りとして現れる。
