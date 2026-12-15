# privacy

privacy は、本人以外の個人情報を何の目的と根拠で扱い、どこまで持ち、誰へ渡し、いつ消し、漏れたらどうするかを決める規範のグループである。
目的と根拠を先に決め、目的に必要な範囲だけを保持し、期限が来たときか請求を受けたときに、すべてのコピーから消せるようにする。
[security](../security/README.md) の下位にある。

法令の個々の条文はプロジェクトが適用する法令に照らして解釈する。ただし、どの法令がどの処理に適用されるかを決めて記録すること（[processing-register](./processing-register.md)）、法令が求める影響評価（[statutory-impact-assessment](./statutory-impact-assessment.md)）、本人の請求に応えられる仕組み（[data-subject-requests](./data-subject-requests.md)）、端末からの送信の選択（[device-transmission-choice](./device-transmission-choice.md)）、外部へ渡す先の確認（[third-party-processing](./third-party-processing.md)）、公開前の匿名性の確認（[anonymity-before-release](./anonymity-before-release.md)）、漏えい時の報告の準備（[breach-response](./breach-response.md)）は、このグループの規範として求める。
保持期限を過ぎた事実の消し方は [retention-deletion](../facts/retention-deletion.md) が定める。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [個人に由来するデータを匿名として外へ出す前に、受け手が使える補助の情報と出した物の組み合わせで本人を識別できないことを判定する](./anonymity-before-release.md) | 必須 | `個人情報: 含む` のシステムで、個人に由来するデータを、個人情報としての扱いを外してシステムの外か本人以外へ出すもの（公開の統計、外部への提供、学習用のデータの配布）。 |
| [個人情報の漏えいに備え、報告の要否の判定、当局への報告、本人への通知の期限と担当を前もって決める](./breach-response.md) | 必須 | `個人情報: 含む` のシステム。 |
| [本人の識別子から全ての置き場を検索できるようにし、開示、訂正、消去、利用の停止の請求に期限内に応える](./data-subject-requests.md) | 必須 | `個人情報: 含む` のシステムで、本人以外の個人情報を保存するもの。 |
| [利用者の端末から第三者へ送らせる処理は、送信の目的ごとに、表示で足りるか、同意を得るまで止めるかを決め、拒否と撤回で以後の送信を止める](./device-transmission-choice.md) | 必須 | `個人情報: 含む` か `法令や契約の要求: あり` のシステムで、利用者の端末に第三者へ情報を送らせるスクリプトや SDK を載せるもの。 |
| [個人情報は目的に要る項目だけを持ち、観測には識別子で載せる](./minimize-personal-data.md) | 必須 | `個人情報: 含む` のシステムで、本人以外の個人情報を扱うもの。 |
| [個人情報の処理ごとに、目的、根拠、項目、渡す先、期限、適用する法令を要求の段階で記録する](./processing-register.md) | 必須 | `個人情報: 含む` のシステムで、本人以外の個人情報を扱うもの。 |
| [個人情報には保持の期限を定め、全てのコピーから消せる形で保存する](./retention-and-erasure.md) | 必須 | `個人情報: 含む` のシステムで、本人以外の個人情報を保存するもの。 |
| [法令が影響評価を求める処理は評価を終えてから始め、対策の後も高いリスクが残るなら当局との事前協議を経て始める](./statutory-impact-assessment.md) | 必須 | `個人情報: 含む`、`法令や契約の要求: あり` のシステムで、適用する法令が処理の前に影響評価を求める処理（GDPR が適用される処理のうち高いリスクを生じうるもの）を持つもの。 |
| [個人情報を外部へ渡す先ごとに、委託か提供か、所在の国、保持と二次利用の条件を確かめてから送る](./third-party-processing.md) | 必須 | `個人情報: 含む` のシステムで、個人情報を外部の事業者へ渡すか、利用者の端末から第三者へ情報を送らせるもの。 |
| [消去の義務がある値は、残す行に置かず、それを主キーで指す別のテーブルに置く](./erasable-values-apart.md) | 既定 | `個人情報: 含む`、`永続データ: 作り直せない`、`保存義務: あり`。 |
| [本人以外の個人情報を読む経路は、誰がどの本人のどの項目をいつ読んだかを、漏えいの調査に使える形で前もって記録する](./personal-data-access-records.md) | 既定 | `個人情報: 含む`、`権限の差: あり` のシステムで、利用者か運用者が本人以外の個人情報を読む経路を持つもの。 |
| [本人へのリスクが高い処理は、作る前に影響を評価し、リスクと対策を記録する](./privacy-impact-assessment.md) | 既定 | `個人情報: 含む` のシステムで、本文に挙げるような本人へのリスクが高い処理を持つもの。 |

### 手段

- [breach-response](./breach-response.md)
  - [本人以外の個人情報を読む経路は、誰がどの本人のどの項目をいつ読んだかを、漏えいの調査に使える形で前もって記録する](./personal-data-access-records.md)（norms/privacy/personal-data-access-records.md）
- [minimize-personal-data](./minimize-personal-data.md)
  - [操作の入力は本文を既定にし、GET の結果を変える読み取りの条件はクエリに置く](../../structure/contracts/http.md#操作の入力は本文を既定にしget-の結果を変える読み取りの条件はクエリに置く)（structure/contracts/http.md）
  - [開発用の依存サービスは、本番のデータと本番の資格情報なしに起動と初期化ができる形にする](../../tools/build/devenv.md#開発用の依存サービスは本番のデータと本番の資格情報なしに起動と初期化ができる形にする)（tools/build/devenv.md）
- [retention-and-erasure](./retention-and-erasure.md)
  - [消去の義務がある値は、残す行に置かず、それを主キーで指す別のテーブルに置く](./erasable-values-apart.md)（norms/privacy/erasable-values-apart.md）
  - [状態を扱う管理操作は application が制御し、この層は port の I/O だけを実装する](../../structure/core/infrastructure.md#状態を扱う管理操作は-application-が制御しこの層は-port-の-io-だけを実装する)（structure/core/infrastructure.md）

<!-- generated:end -->
