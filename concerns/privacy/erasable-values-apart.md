## 消去の義務がある値は、残す行に置かず、それを主キーで指す別のテーブルに置く

消去の義務がある値は、消去の後も残すキーの行や業務事実の行に置かず、それらを主キーで指す別のテーブルに置く。残す行を書き換えずに値だけを消せるので、事実の保持と消去の義務が衝突しない。人を表すリソースのキーの行にはキー以外の値を置かず、氏名や連絡先は別のテーブルに置く。業務事実に伴う消去対象の値（注文の受取人の氏名と住所）は、業務事実の行を主キーで指す別のテーブルに置く。消去の後に対象への操作を拒むなど、消去が現在の状態に影響する場合は、消去を業務事実として残し、その事実で判定する。消去と同じコミットに含めるものは [state-event-atomicity](../consistency/state-event-atomicity.md) が扱う。

- 強さ: 既定
- 前提: `個人情報: 含む`、`永続データ: 作り直せない`、`保存義務: あり`。個人情報を消す義務（退会の後の消去、本人の請求による消去）が、残す行と同じ対象に掛かるシステム。
- トレードオフ: テーブルと結合が増える。消去で消える記録に一意制約を置き、記録の有無が期間と一致することを使って期間内の一意性を表す形（退会で消えるメールアドレスの一意性など）は、正本を一箇所に置く既定より宣言で守る既定を優先する場合として認める。
- 実現する: [retention-and-erasure](./retention-and-erasure.md)
- 判定:
  - 消去の義務がある値が、消去の後も残す行の列にあり、消すために事実の行を書き換えるかキーの行ごと消す必要がある。
  - 消去で消える値の有無が、期間が開いているかの判定や参照の条件に使われている。
  - 消去の経路が、消去対象のテーブルの外の行を消せる。

### 例

```sql
CREATE TABLE users (id BIGINT PRIMARY KEY);
CREATE TABLE user_profiles (user_id BIGINT PRIMARY KEY REFERENCES users (id), display_name VARCHAR(100) NOT NULL);
CREATE TABLE orders (id BIGINT PRIMARY KEY, user_id BIGINT NOT NULL REFERENCES users (id), occurred_at TIMESTAMP WITH TIME ZONE NOT NULL);
CREATE TABLE order_recipients (order_id BIGINT PRIMARY KEY REFERENCES orders (id), name VARCHAR(100) NOT NULL, address VARCHAR(400) NOT NULL);
```
