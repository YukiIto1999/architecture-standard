## 関係の意図は制約で表し、制約で表せない不変条件だけを書き込みの経路で守る

外部キー、一意、NOT NULL、検査で関係の意図を表し、迂回できる規約でなくデータ層が違反を拒む形にする。制約で表せない不変条件（関係をまたぐ排他、件数の下限、期間が今開いていること）だけを書き込みの経路で守り、その経路の競合制御に割り当てる（[single-write-path](../consistency/single-write-path.md)）。制約で表すために写しや循環を足さない。だから参照は一方向にし、コミットの時まで検査を遅らせる制約と、参照元の列を空にする削除規則を既定では使わない。守るためだけの記録や仕組みは、それが書き込みの経路から除ける規則より複雑さを増やすなら足さない。同じものに属することは、共通の不変のキーを含む複合外部キーで守る。定義を指す外部キーには連鎖削除を付けない。

一つの参照は、一つの列（か複合外部キーの列の組）に一つの参照先として置く。
複数の値を区切った文字列か配列で一つの列に詰めると、要素ごとの外部キー、一意、索引を置けないので、要素ごとの行を持つ関係にする。
一つの列が種類の列に応じて別々の表を指す形（多態の関連）は外部キーを置けないので、参照先ごとに nullable な外部キーの列を置いて検査でちょうど一つが埋まることを課すか、参照先に共通の上位の関係を置いてそれを指す。
型の階層（部分型）は、共通の属性と同一性を上位の関係に、種類ごとの属性を上位のキーを主キーにした種類ごとの関係に置き、種類ごとの属性を一つの関係の nullable な列に並べない。
木と階層は、親を指す外部キー（隣接リスト）で持つ。祖先の経路を文字列に詰める形は親の存在を制約で守れないので正本にしない。
祖先と子孫の読み取りは再帰の問い合わせで行い、それが足りないと計測で示したときに、祖先と子孫の組の関係（閉包の表）を隣接リストから作り直せる導出として足す（[measured-physical-optimization](./measured-physical-optimization.md)）。

- 強さ: 既定
- 前提: `永続データ: 作り直せる / 作り直せない`。関係データベースに置くデータ。制約を持たない保存（文書やファイル）では、書き込みの経路がすべての条件を守る。
- 引き換え: 制約の種類だけでは表せない条件が書き込みの経路に残り、経路を一つに閉じる費用を負う。書き込みの経路が渡す値（操作者の識別子など）の正しさに依存する条件は、制約を置いても経路の正しさに依存したままである。
- 実現する: [aggregate-integrity](../consistency/aggregate-integrity.md)
- 判定:
  - 外部キーや一意で表せる関係が、アプリケーションの規約だけで守られている。
  - 表どうしの参照が循環している。
  - 連鎖削除が、同じ集約の従属する行（終わりや訂正の事実、可変属性、現在関係）の外へ付いている。
  - 関係をまたぐ不変条件が、どの書き込みの経路の競合制御にも割り当てられていない。
  - 複数の参照か値が、区切った文字列か配列で一つの列に詰められている。
  - 種類の列と識別子の列の組で、外部キーなしに別々の表を指している。
  - 木と階層の親子が、経路の文字列だけで表されている。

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
