# failures

failures は、処理の結末を呼び出し側が取り違えない形で表すために、想定内の失敗、欠陥、取り消しをどう分けて表すかを決める規範の群である。
想定内の失敗は、その operation で起きうるものだけを戻り値の型に現す。
欠陥と取り消しは失敗の型に混ぜず、失敗と欠陥は値の出所で分ける。
独立した検証の失敗はまとめて返す。

終了の分類、取り消し、期限の意味は [concurrency](../concurrency/README.md) が定め、この群はそれを型でどう表すかだけを持つ。
外へ返すエラーの形は [public-error-shape](../apis/public-error-shape.md) が持つ。

## 規範

- [想定内の失敗は戻り値の型に現し、欠陥とは分ける](./total-functions.md) — 既定
- [想定内の失敗は、その operation で起きうるものだけを型に現す](./typed-expected-failures.md) — 既定
- [失敗の種類で後の処理を決める operation では、欠陥と取り消しを失敗の型に混ぜず、別の結果として返す](./failure-defect-cancellation.md) — 必須
- [失敗と欠陥は、値の出所で分ける](./value-origin-classification.md) — 既定
- [独立した検証の失敗はすべて返し、依存する段は先の失敗で止める](./validation-accumulation.md) — 既定
