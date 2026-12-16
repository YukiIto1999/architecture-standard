## 記録の組の間の関係の意図は制約で表し、制約で表せない不変条件だけを書き込みの経路で守る

参照、一意、値の必須、値の条件の制約で関係の意図を表し、迂回できる規約ではなくデータストアが違反を拒む形にする。制約で表せない不変条件（組をまたぐ排他、件数の下限、期間が現在開いていること）だけを書き込みの経路で守り（[single-write-path](../consistency/single-write-path.md)）、同時に書かれうるならその経路の競合制御に割り当てる（[concurrent-write-conflicts](../consistency/concurrent-write-conflicts.md)）。制約で表すためにコピーや循環を足さない。そのため参照は一方向にし、コミット時まで検査を遅らせる制約と、参照先の削除で参照元の欄を値の無い状態にする削除規則を既定では使わない。守るためだけの記録や仕組みは、それによって書き込みの経路から除ける規則よりも複雑さを増やすなら足さない。同じものに属することは、共通の不変のキーを含む複合の参照で守る。定義を指す参照には連鎖削除を付けない。

一つの参照は、一つの欄（か複合の参照の欄の組）に一つの参照先として置く。
複数の値を区切った文字列か配列で一つの欄に詰めると、要素ごとの参照、一意、索引の制約を置けないので、要素ごとの行を持つ組にする。
一つの欄が種類の欄に応じて別々の組を指す形は参照の制約を置けない。参照先に共通の上位の組を置き、それを指す。
型の階層（サブタイプ）は、共通の属性と同一性を上位の組に置き、種類ごとの属性を、上位のキーを自分のキーにした種類ごとの組に置く。種類ごとの属性を、一つの組の値の無い状態を許す欄に並べない。
木と階層は、親を指す参照（隣接リスト）で持つ。祖先の経路を文字列に詰める形は親の存在を制約で守れないので正本にしない。
祖先と子孫の読み取りは再帰の問い合わせで行い、それでは足りないと計測で示したときに、祖先と子孫の組を持つ記録を、隣接リストから作り直せる導出データとして足す（[measured-physical-optimization](./measured-physical-optimization.md)）。

- 問い: 記録の組の間の関係の意図を、データストアの制約と書き込みの経路のどちらで守るか。
- 前提: `永続データ: 作り直せる / 作り直せない`
- 範囲の注: 参照や一意の制約を持てるデータストアに置くデータに当たる。制約を持たない保存（文書やファイル）では、書き込みの経路がすべての条件を守る。
- 強さ: 既定
- トレードオフ: 制約の種類だけでは表せない条件が書き込みの経路に残り、経路を一つに閉じるコストがかかる。書き込みの経路が渡す値（操作者の識別子など）の正しさに依存する条件は、制約を置いても経路の正しさに依存したままである。
- 判定:
  - 参照や一意の制約で表せる関係が、アプリケーションの規約だけで守られている。
  - 組どうしの参照が循環している。
  - 連鎖削除が、同じ集約の従属する行（終わりや訂正の事実、可変属性、現在の関係）の外へ付いている。
  - 組をまたぐ不変条件が、どの書き込みの経路の競合制御にも割り当てられていない。
  - 複数の参照か値が、区切った文字列か配列で一つの欄に詰められている。
  - 種類の欄と識別子の欄の組で、参照の制約なしに別々の組を指している。
  - 木と階層の親子が、経路の文字列だけで表されている。
- 根拠: [aggregate-integrity](../consistency/aggregate-integrity.md)

### 例

所属に付けるロールが同じ組織のものであることを、組織のキーを含む複合外部キーで守る。

```sql
CREATE TABLE memberships (id BIGINT PRIMARY KEY, organization_id BIGINT NOT NULL REFERENCES organizations (id), UNIQUE (id, organization_id));
CREATE TABLE organization_roles (id BIGINT PRIMARY KEY, organization_id BIGINT NOT NULL REFERENCES organizations (id), UNIQUE (id, organization_id));
CREATE TABLE membership_roles (
  membership_id BIGINT NOT NULL, role_id BIGINT NOT NULL, organization_id BIGINT NOT NULL,
  PRIMARY KEY (membership_id, role_id),
  FOREIGN KEY (membership_id, organization_id) REFERENCES memberships (id, organization_id) ON DELETE CASCADE,
  FOREIGN KEY (role_id, organization_id) REFERENCES organization_roles (id, organization_id) ON DELETE CASCADE
);
```
