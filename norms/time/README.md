# time

time は、時刻、日付、時刻帯、暦をどう持ち、どう計算するかを決める規範の群である。
活動の時刻、記録の時刻、適用の始まりを別の値にし、記録の時刻は一つの時計で採る。
起きた瞬間は瞬間の型で、将来の現地の予定は現地の日時と地域の名で、暦の日付は日付だけの値で持つ。
時刻の規則のデータは依存として追い、日付の加算と営業日の規則と暦のデータは一箇所に置く。
系の間で渡す時刻の形は [unambiguous-values](../contracts/unambiguous-values.md) が持つ。

状態の一回を事実の対で表すことは [fact-state-time-relations](../facts/fact-state-time-relations.md)、時刻や外部の状態に依存する検証結果の有効範囲は [observation-validity](../consistency/observation-validity.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [将来の現地の時刻で決めた予定は、現地の日時と地域の名を正本にし、瞬間はその時点の規則から導く](./future-local-times.md) | 必須 | 系が、現地の時刻で決めた将来の予定を保存するか、系の間で渡す。 |
| [日付の加算と区切りの規則は一箇所に置き、曖昧な場合の解き方と暦のデータを決めて入力にする](./calendar-arithmetic.md) | 既定 | 系が、日付の加算や営業日の計算で期限、締めの日、請求の日を決める。 |
| [暦の日付は日付だけの値として持ち、どの地域の暦の日かを業務の規則で決める](./calendar-dates.md) | 既定 | 系が、暦の日付を保存するか、瞬間から業務の日付を決めて締めや集計や期限に使う。 |
| [起きた瞬間は瞬間の型で持ち、入力の offset や現地の表示が要るなら別の値として持つ](./past-instants.md) | 既定 | 系が、起きた出来事の時刻を保存し、比べるか並べる。 |
| [記録の時刻は一つの時計で、書き込みの経路が値を渡せない形で、行を書く時点の時刻にする](./record-time-source.md) | 既定 | `永続データ: 作り直せない`。 |
| [活動の時刻、記録の時刻、適用の始まりを別の値にし、業務事実には活動の時刻を一つだけ持たせる](./time-axes.md) | 既定 | `永続データ: 作り直せない`、`保持の義務: あり`。 |
| [時刻の規則のデータは依存として追い、系の中の写しの版を揃える](./tz-rules-updates.md) | 既定 | 系が、時刻の規則を使って瞬間と現地の時刻を変換する。 |

### 手段

- [future-local-times](./future-local-times.md)
  - [起きた瞬間は timestamptz に、将来の現地の予定は timestamp と地域の名の text の列の組に持つ](../../tools/platforms/postgresql.md#起きた瞬間は-timestamptz-に将来の現地の予定は-timestamp-と地域の名の-text-の列の組に持つ)（tools/platforms/postgresql.md）
- [past-instants](./past-instants.md)
  - [起きた瞬間は timestamptz に、将来の現地の予定は timestamp と地域の名の text の列の組に持つ](../../tools/platforms/postgresql.md#起きた瞬間は-timestamptz-に将来の現地の予定は-timestamp-と地域の名の-text-の列の組に持つ)（tools/platforms/postgresql.md）
- [record-time-source](./record-time-source.md)
  - [記録の時刻は clock_timestamp() を列の既定値にし、時刻から決まる値は生成列に持つ](../../tools/platforms/postgresql.md#記録の時刻は-clock_timestamp-を列の既定値にし時刻から決まる値は生成列に持つ)（tools/platforms/postgresql.md）
- [tz-rules-updates](./tz-rules-updates.md)
  - [時刻の規則の写しは OS の tz database に揃えるか、PostgreSQL の更新を規則の更新として追う](../../tools/platforms/postgresql.md#時刻の規則の写しは-os-の-tz-database-に揃えるかpostgresql-の更新を規則の更新として追う)（tools/platforms/postgresql.md）

<!-- generated:end -->
