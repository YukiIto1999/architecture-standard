## 状態の行き来の履歴が要る対象は、状態の列を更新せず、始まりと終わりの事実の対で表す

状態の行き来を残す対象は、状態の列を更新せず、始まりの行と、それを主キーで指す終わりの業務事実の対（期間）で表し、今の状態はその対から導く。いつ何が起きたかが失われず、状態の列と事実が食い違う組が生じない。状態の列を同じコミットで更新する導出データとして置くのは、[versioned-state-copy](../../concerns/consistency/versioned-state-copy.md) の条件を満たす場合に限る。

形の既定は次のとおり。一回だけ起きる業務事実と取り消せない終わりは、指す行のキーを主キーにし、一度だけであることを主キーで守る。繰り返し起きる業務事実と取り消せる終わりは代理キーを主キーにし、取り消されていないものが一つまでであることは、書き込みの経路が集約のロックを取った状態で確かめる。期間に属する行の外部キーは、それが成り立つ最も内側の期間の始まりの行を指す。繰り返す期間の回どうしは参照させず、重なりは範囲を書き換える制約でなく書き込みの経路が確かめる（範囲を書き換えると事実を書き換えることになり、[retained-facts-unchanged](../../concerns/retention/retained-facts-unchanged.md) を破る）。

- 強さ: 既定
- 前提: `永続データ: 作り直せない`、`保存義務: あり`。状態の行き来（停止と解除、所属と脱退、退会）の履歴が、残さなければならない記録に当たる対象。履歴を残す義務がない状態は、状態の列を更新してよい。
- トレードオフ: 今の状態を読むたびに導出が要り、判定の定義を一箇所に保つ必要がある（[period-state-views](./period-state-views.md)）。
- 詳細化する: [retained-facts-unchanged](../../concerns/retention/retained-facts-unchanged.md)
- 判定:
  - 履歴を契約が求める状態が、状態の列や削除フラグの更新で表されている。
  - 繰り返し起きる業務事実のテーブルに対象の識別子だけの一意制約があり、二回目を拒む。
  - 停止、退会、消去のように発生回数、取り消せるか、消去の義務が違う遷移が、一つの削除操作にまとめられている。
  - 繰り返す期間の重なりを、始まりの行の範囲を書き換える制約で拒んでいる。

### 例

```sql
CREATE TABLE users (id BIGINT PRIMARY KEY, display_name VARCHAR(100) NOT NULL, is_deleted BOOLEAN NOT NULL);
```

退会と停止の時刻の保持を契約が求めるなら、退会は利用者のキーを、解除は停止のキーを主キーにして指す。

```sql
CREATE TABLE users (id BIGINT PRIMARY KEY);
CREATE TABLE user_withdrawals (user_id BIGINT PRIMARY KEY REFERENCES users (id), occurred_at TIMESTAMP WITH TIME ZONE NOT NULL);
CREATE TABLE user_suspensions (id BIGINT PRIMARY KEY, user_id BIGINT NOT NULL REFERENCES users (id), occurred_at TIMESTAMP WITH TIME ZONE NOT NULL);
CREATE TABLE user_reinstatements (suspension_id BIGINT PRIMARY KEY REFERENCES user_suspensions (id), occurred_at TIMESTAMP WITH TIME ZONE NOT NULL);
```
