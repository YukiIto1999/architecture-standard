# time

time は、時刻、日付、時刻帯、暦をどう持ち、どう計算するかを決める規範の群である。
活動の時刻、記録の時刻、適用の始まりを別の値にする。

状態の一回を事実の対で表すことは [fact-state-time-relations](../facts/fact-state-time-relations.md)、時刻や外部の状態に依存する検証結果の有効範囲は [observation-validity](../consistency/observation-validity.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [活動の時刻、記録の時刻、適用の始まりを別の値にし、業務事実には活動の時刻を一つだけ持たせる](./time-axes.md) | 既定 | `永続データ: 作り直せない`、`保持の義務: あり`。 |

### 手段

- [time-axes](./time-axes.md)
  - [記録の時刻は clock_timestamp() を列の既定値にし、時刻から決まる値は生成列に持つ](../../tools/platforms/postgresql.md#記録の時刻は-clock_timestamp-を列の既定値にし時刻から決まる値は生成列に持つ)（tools/platforms/postgresql.md）

<!-- generated:end -->
