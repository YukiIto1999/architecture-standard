# effect

effect は、処理の結末を呼び出し側が取り違えない形で表すことを扱う。想定内の失敗は型に現れ、欠陥と取り消しは失敗の型に混ざらず、外へ返すエラーは内部の詳細を含まない。想定内の失敗を戻り値の型に現し欠陥と分けることは [total-functions](../../principles/construction/total-functions.md)、純粋な核と効果の殻の分離は [effects-at-boundaries](../../principles/separation/effects-at-boundaries.md) が持ち、effect はそれらを operation の利用側への公開面と、核と殻の境目の判断で詳細化する。終了の分類、取り消し、期限、資源の解放の意味は [concurrency](../concurrency/README.md) が定め、effect はそれを型でどう表すかだけを持つ。効果システムは必須の機構ではなく、前提が成り立つときの既定のやり方である。

## 語

| 語 | 意味 |
|---|---|
| 実行境界 | host やランタイムが効果を呼び出して実行する入口（プロセスの main、要求の handler、UI の event handler、listener など）。配線を一箇所に集める組立点（[composition-root](../../principles/separation/composition-root.md)）とは別の語で、一つのプロセスに実行境界は複数ありうる |

## 規範

| 規範 | 強さ |
|---|---|
| [処理が核に属するかは、推移的な呼び出し先の実際の効果で決める](./transitive-effect-classification.md) | 既定 |
| [想定内の失敗は、その operation で起きうるものだけを型に現す](./typed-expected-failures.md) | 既定 |
| [失敗の種類で後の処理を決める operation では、欠陥と取り消しを失敗の型に混ぜず、別の結果として返す](./failure-defect-cancellation.md) | 必須 |
| [失敗と欠陥は、値の出所で分ける](./value-origin-classification.md) | 既定 |
| [信頼境界の外へ返すエラーは内部の詳細を含めず、詳細はサーバー側の記録に残す](./public-error-shape.md) | 必須 |
| [独立した検証の失敗はすべて返し、依存する段は先の失敗で止める](./validation-accumulation.md) | 既定 |
| [効果システムを採るなら、効果は遅延した記述にして実行境界でだけ実行する](./effect-system.md) | 既定 |
