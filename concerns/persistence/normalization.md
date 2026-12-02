## 可変属性は変更、保持、消去の単位ごとに関係へ分け、業務事実の行には正本を指す識別子だけを持たせる

業務事実の行は活動自身の値と正本を指す識別子だけを持ち、可変属性や現在関係の値を写さない。可変属性は、変更、保持、消去の単位が同じものを一つの関係にまとめ、単位が違うものを分ける。変更の単位は一つの業務の操作が一緒に受け付ける属性の組で数え、値が変わる現実の理由（改姓、転居）ごとには分けない。独立に検索、更新、制約する属性は意味ごとの列に置き、一体に検証し一体に読み書きする不可分な値や文書は、JSON の一列に置いてよい。

- 強さ: 既定
- 前提: `永続データ: 作り直せる / 作り直せない`。関係データベースに置くデータ。文書やファイルに保存する系には [one-source-per-fact](../../principles/data/one-source-per-fact.md) だけが効く。
- 引き換え: 結合が増える。変わる値の写しを参照動作（更新の連鎖）で合わせる形は、一致を強制しても二箇所の宣言であり、写しが事実の行にあれば事実を書き換えるので、この費用の代わりにはならない。
- 詳細化する: [one-source-per-fact](../../principles/data/one-source-per-fact.md)
- 判定:
  - 業務事実の行に、顧客名のような可変属性の写しがある。
  - 単位の違う属性が一つの関係や一つの JSON 文書にあり、片方だけを消せない。
  - 単位が同じ属性が、関係を増やすためだけに分けられている。

### 例

表示名とふりがなは同じ操作で作られ、変わり、消えるので一つの関係にまとめる。パスワードの変更や失効という別の操作で変わる認証情報は分ける。

```sql
CREATE TABLE user_profiles (user_id BIGINT PRIMARY KEY REFERENCES users (id), display_name VARCHAR(100) NOT NULL, kana_name VARCHAR(100) NOT NULL);
CREATE TABLE user_credentials (user_id BIGINT PRIMARY KEY REFERENCES users (id), password_hash VARCHAR(255) NOT NULL);
```
