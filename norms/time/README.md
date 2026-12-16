# time

time は、時刻、日付、タイムゾーン、暦をどう保持し、どう計算するかを決める規範のグループである。
活動の時刻、記録の時刻、適用開始の時刻を別の値にし、記録の時刻は一つの時計から取る。
起きた瞬間は瞬間の型で、将来の現地の予定は現地の日時とタイムゾーン名で、暦の日付は日付だけの値で保持する。
タイムゾーン規則のデータは依存として追跡し、日付の加算、営業日の規則、暦のデータは一箇所に置く。
法令が求める時間の記録は客観的な記録から作り、上限ごとに数える時間と期間を規則として集計する。
システム間で受け渡す時刻の形式は [unambiguous-values](../contracts/unambiguous-values.md) が扱う。

状態の 1 回分を事実の対で表すことは [fact-state-time-relations](../facts/fact-state-time-relations.md) が、時刻や外部の状態に依存する検証結果の有効範囲は [observation-validity](../consistency/observation-validity.md) が扱う。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [将来の現地の時刻で決めた予定は、現地の日時と地域の名を正本にし、瞬間はその時点の規則から導く](./future-local-times.md) | 必須 | システムが、現地の時刻で決めた将来の予定を保存するか、システムの間で渡す。 |
| [日付の加算と区切りの規則は一箇所に置き、曖昧な場合の解き方と暦のデータを決めて入力にする](./calendar-arithmetic.md) | 既定 | システムが、日付の加算や営業日の計算で期限、締め日、請求日を決める。 |
| [暦の日付は日付だけの値として保持し、どの地域の暦の日かを業務の規則で決める](./calendar-dates.md) | 既定 | システムが、暦の日付を保存するか、瞬間から業務の日付を決めて締めや集計や期限に使う。 |
| [起きた瞬間は瞬間の型で持ち、入力のオフセットや現地の表示が要るなら別の値として持つ](./past-instants.md) | 既定 | システムが、起きた出来事の時刻を保存し、比べるか並べる。 |
| [記録の時刻は一つの時計で、書き込みの経路が値を渡せない形で、行を書く時点の時刻にする](./record-time-source.md) | 既定 | `永続データ: 作り直せない`。 |
| [法令が求める時間の記録は客観的な記録から作り、種類ごとに分けて記録し、上限ごとに数える時間と期間を規則として集計する](./statutory-time-records.md) | 既定 | `法令や契約の要求: あり` のシステムのうち、法令が時間の記録か集計を求めるシステム（労働時間の把握と時間外の労働の上限、運転者の荷待ちと荷役の時間の報告）。 |
| [活動の時刻、記録の時刻、適用の始まりを別の値にし、業務事実には活動の時刻を一つだけ持たせる](./time-axes.md) | 既定 | `永続データ: 作り直せない`、`保存義務: あり`。 |
| [時刻の規則のデータは依存として追い、システムの中のコピーのバージョンを揃える](./tz-rules-updates.md) | 既定 | システムが、時刻の規則を使って瞬間と現地の時刻を変換する。 |

### 手段

- [future-local-times](./future-local-times.md)
  - [起きた瞬間は `timestamptz` に、将来の現地の予定は `timestamp` とタイムゾーン名の `text` の列の組に持つ](../../tools/platforms/postgresql.md#起きた瞬間は-timestamptz-に将来の現地の予定は-timestamp-とタイムゾーン名の-text-の列の組に持つ)（tools/platforms/postgresql.md）
- [past-instants](./past-instants.md)
  - [起きた瞬間は `timestamptz` に、将来の現地の予定は `timestamp` とタイムゾーン名の `text` の列の組に持つ](../../tools/platforms/postgresql.md#起きた瞬間は-timestamptz-に将来の現地の予定は-timestamp-とタイムゾーン名の-text-の列の組に持つ)（tools/platforms/postgresql.md）
- [record-time-source](./record-time-source.md)
  - [記録の時刻は clock_timestamp() を列の既定値にし、時刻から決まる値は生成列に持つ](../../tools/platforms/postgresql.md#記録の時刻は-clock_timestamp-を列の既定値にし時刻から決まる値は生成列に持つ)（tools/platforms/postgresql.md）
- [tz-rules-updates](./tz-rules-updates.md)
  - [時刻の規則のコピーは OS の tz データベースに揃えるか、PostgreSQL の更新を規則の更新として追う](../../tools/platforms/postgresql.md#時刻の規則のコピーは-os-の-tz-データベースに揃えるかpostgresql-の更新を規則の更新として追う)（tools/platforms/postgresql.md）

<!-- generated:end -->
