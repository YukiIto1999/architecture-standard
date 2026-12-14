# privacy

privacy は、本人以外の個人情報をどこまで持ち、いつ消し、漏れたらどうするかを決める規範の群である。
目的に要る範囲だけで持ち、期限か請求ですべての写しから消せるようにする。
[security](../security/README.md) の下位にある。

同意、目的外利用、第三者提供、本人からの開示の請求など、法令が定める義務の判定は、プロジェクトが適用する法令に照らして行う。
保持期限を過ぎた事実の消し方は [retention-deletion](../facts/retention-deletion.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [個人情報は目的に要る項目だけを持ち、観測には識別子で載せる](./minimize-personal-data.md) | 必須 | `個人情報: 含む` の系で、本人以外の個人情報を扱うもの。 |
| [個人情報には保持の期限を定め、全ての写しから消せる形に置く](./retention-and-erasure.md) | 必須 | `個人情報: 含む` の系で、本人以外の個人情報を保存するもの。 |
| [消去の義務がある値は、残す行に置かず、それを主キーで指す別の関係に置く](./erasable-values-apart.md) | 既定 | `個人情報: 含む`、`永続データ: 作り直せない`、`保持の義務: あり`。 |

### 手段

- [minimize-personal-data](./minimize-personal-data.md)
  - [操作の入力は body を既定にし、GET の結果を変える読み取りの条件は query に置く](../../structure/contracts/http.md#操作の入力は-body-を既定にしget-の結果を変える読み取りの条件は-query-に置く)（structure/contracts/http.md）
  - [開発用の依存サービスは、本番のデータと本番の資格情報なしに起動と初期化ができる形にする](../../tools/build/devenv.md#開発用の依存サービスは本番のデータと本番の資格情報なしに起動と初期化ができる形にする)（tools/build/devenv.md）
- [retention-and-erasure](./retention-and-erasure.md)
  - [消去の義務がある値は、残す行に置かず、それを主キーで指す別の関係に置く](./erasable-values-apart.md)（norms/privacy/erasable-values-apart.md）
  - [状態を扱う管理操作は application が制御し、この層は port の I/O だけを実装する](../../structure/core/infrastructure.md#状態を扱う管理操作は-application-が制御しこの層は-port-の-io-だけを実装する)（structure/core/infrastructure.md）

<!-- generated:end -->
