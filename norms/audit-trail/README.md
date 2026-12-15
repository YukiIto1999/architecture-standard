# audit-trail

audit-trail は、説明責任のための証跡をどう残すかを決める規範のグループである。
説明責任がある操作について、誰が、何に、いつ、何をして、どうなったかを、後から改ざんも欠落もなく示せるようにする。

証跡は観測データ（[observability](../observability/README.md)）でなく業務の記録であり、その構造（主体、対象、操作、時刻、結果）もこのグループで決める。
証跡に載せてよい個人情報と保持の期限は [privacy](../privacy/README.md)、拒否のうち証跡に残すものは [opaque-denial](../authorization/opaque-denial.md) と接する。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [説明責任を負う操作は、消えない証跡として追記する](./append-accountable-operations.md) | 必須 | `法令や契約の要求: あり` のシステムで、その要求が操作の記録（誰が、何に、いつ、何をしたか）を求めるもの。 |
| [証跡を書けない操作を成功させず、状態を変えない操作の証跡は応答の前に残す](./commit-with-operation.md) | 必須 | [append-accountable-operations](./append-accountable-operations.md) の前提が成り立つシステムで、記録を求められた操作。 |

<!-- generated:end -->
