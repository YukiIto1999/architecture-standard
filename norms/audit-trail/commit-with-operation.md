## 証跡を書けない操作を成功させず、状態を変えない操作の証跡は応答の前に残す

状態を変える操作の証跡は、その操作の書き込みに伴う記録の一つで、どう同じコミットに含めるか、別のデータストアに置くときに何で同じ保証を満たすかは [state-event-atomicity](../consistency/state-event-atomicity.md) に従う。ここでは、証跡に特有の二点を決める。
証跡は観測でないので、[non-invasive-observation](../observability/non-invasive-observation.md) は効かない。証跡を書けなければ、操作を成功として返さない（状態を変える操作はコミットせず、状態を変えない操作は結果を返さない）。
状態を変えない操作（閲覧、拒否）の証跡には伴う書き込みがないので、応答を返す前にコミットする。応答の後に書くと、見せた記録の無い閲覧が残りうる。

- 強さ: 必須
- 前提: [append-accountable-operations](./append-accountable-operations.md) の前提が成り立つ系で、記録を求められた操作。
- 守るもの: 法令と個人情報、契約。証跡の書き込みの失敗を握りつぶすと、行われた操作の記録が欠ける。
- 引き換え: 証跡の書き込みの失敗が、業務の失敗になる。
- 詳細化する: [state-event-atomicity](../consistency/state-event-atomicity.md)
- 判定:
  - 証跡の書き込みの失敗を握りつぶし、操作を成功として返している。
  - 閲覧か拒否の証跡を、応答を返した後に書いている。
