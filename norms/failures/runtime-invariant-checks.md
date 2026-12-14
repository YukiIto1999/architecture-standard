## 型で消せない前提と不変条件は依る地点で実行時に確かめ、破れは製品の版でも欠陥として止める

型と検証付きの構築で表せる前提は、型で消す（[illegal-states-unrepresentable](../types/illegal-states-unrepresentable.md)、[parse-at-boundary](../types/parse-at-boundary.md)）。型で表せずに残る前提（引数どうしの関係、到達しないはずの分岐、状態を変えた後に成り立つはずの関係、呼び出しの順序）は、それに依る地点で実行時に確かめ、破れたら欠陥として送出か異常終了で止める（[typed-expected-failures](./typed-expected-failures.md)）。
破れを記録だけして続けると、壊れた状態が保存や外部効果へ進み、原因から離れた所で別の誤りとして現れる。止めるのは破れた operation で、外への応答は [public-error-shape](../apis/public-error-shape.md) に従う。
確かめは製品の版にも残す。開発の版でだけ動く確かめに回すのは、確かめの費用が問題になると計測で示したものに限る（[optimize-after-measurement](../scope/optimize-after-measurement.md)）。
破れの報告には、破れた条件と、それを破った実際の値を含め、記録から原因へ進めるようにする。secret の値は含めない。secret を持ちうる値は封じた型のまま報告に入れ、型が中身を伏せる（[sealed-secret-type](../secrets/sealed-secret-type.md)）。
信頼境界の外から届いた値の不正は欠陥でなく想定内の失敗なので（[value-origin-classification](./value-origin-classification.md)）、この確かめで止めない。

- 強さ: 既定
- 前提: 型で表せない前提か不変条件に依る処理。
- 引き換え: 確かめの実行の費用と、破れで止まる operation が増えることを受け入れる。止まった operation の利用者には、業務の結果でなく汎用のエラーが返る。
- 詳細化する: [typed-expected-failures](./typed-expected-failures.md)
- 判定:
  - 型で表せない前提に依る処理が、前提を確かめずに進むか、到達しないはずの分岐で既定の値を返して続けている。
  - 前提の破れを、記録するか握りつぶして処理を続けている。
  - 製品の版で無効になる確かめだけで前提を守っていて、その理由の計測が無い。
  - 信頼境界の外から届いた値の不正を、前提の確かめで欠陥として止めている。
  - 破れの報告に、破れた条件か実際の値が無い。
  - 破れの報告に、封じた型から取り出した secret の値が入っている。

### 例

```text
allocate(total: Money, weights: NonEmptyList<Weight>): List<Money>
  parts = ...
  ensure sum(parts) == total,
         "allocation lost or added amount: total={total} sum={sum(parts)} parts={parts}"
  return parts
```

端数の配り方で部分の合計が元の金額とずれる誤りは、型では表せない。配分の計算の直後に合計を確かめ、ずれた値を報告に含めて止める。確かめずに進むと、ずれた金額が請求に保存され、合計の食い違いが後の締めで別の誤りとして現れる。
