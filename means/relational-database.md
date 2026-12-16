# 関係データベース

## 属性はライフサイクルごとのテーブルに値がある行だけを置き、属性の列に NULL を許さない

エンティティのテーブルはキーの列だけを持つ。
属性は、常に一緒に作られ一緒に消える組ごとに、エンティティのキーを主キーにしたテーブルへ置き、その列はすべて `NOT NULL` にする。
属性が無いことは行が無いことで表し、一部の行にしか無い属性、後から付く属性、別の操作で変わる属性のために、既存のテーブルへ NULL を許す列を足さない。
型の階層は、共通の属性と同一性を上位のテーブルに置き、種類ごとの属性を、上位のキーを主キーにした種類ごとのテーブルに置く。

- 実現する: [normalization](../principles/data/normalization.md)、[relational-constraints](../concerns/persistence/relational-constraints.md)
- 判定:
  - 属性のテーブルに、NULL を許す列がある。
  - 種類ごとの属性が、一つのテーブルの NULL を許す列に並んでいる。
  - 値が無いことを、`0`、空文字、遠い未来の日付のような番兵の値で表している。

## 外部結合と集計が返す NULL と、NULL を含む比較の三値論理を、問い合わせごとに明示して扱う

列に NULL を許さなくても、外部結合の結合先が無い行と、空の集合への集計（`SUM`、`MAX` など。`COUNT` を除く）は NULL を返す。
NULL との比較は真にも偽にもならないので、NULL を含みうる値への等号の比較、`NOT IN` のサブクエリ、集計は、NULL の行を黙って除くか、結果の全体を NULL にする。
NULL を含みうる値を比べる問い合わせは、NULL の扱いを明示した形（`NOT EXISTS`、`IS [NOT] DISTINCT FROM`、`COALESCE` で業務の意味が一つに決まる値への置き換え）で書く。
一意制約は既定で NULL どうしを別の値とみなすので、NULL を含みうる列の組の一意制約で重複を防いだとしない。

- 実現する: [unambiguous-values](../principles/types/unambiguous-values.md)、[relational-constraints](../concerns/persistence/relational-constraints.md)
- 判定:
  - NULL を含みうるサブクエリの結果を、`NOT IN` で比べている。
  - 外部結合か空の集計が返す NULL を、0 や空と同じ意味として読み、区別を問い合わせに書いていない。
  - NULL を含みうる列の組の一意制約を、重複の防止の根拠にしている。

## 参照は外部キーで、一つの参照先だけを指す列に置き、ポリモーフィック関連は共通の上位のテーブルで置き換える

一つの参照は、一つの列か複合外部キーの列の組に置き、外部キーを付ける。
種類の列に応じて別々のテーブルを指すポリモーフィック関連は外部キーを置けないので、参照先に共通の上位のテーブルを置き、その主キーを外部キーで指す。
複数の値を区切った文字列か配列の列に詰めず、要素ごとの行を持つテーブルにする。
外部キーの検査をコミットの時点まで遅らせる遅延制約と、参照元の列を NULL にする削除の規則（`ON DELETE SET NULL`）は、要件がそれを求めるときだけ使う。参照の循環は、遅延制約で成り立たせない。

- 実現する: [relational-constraints](../concerns/persistence/relational-constraints.md)
- 判定:
  - 種類の列と識別子の列の組で、外部キーなしに別々のテーブルを指している。
  - 参照か値の並びが、区切った文字列か配列の列に詰められている。
  - 参照の循環を、遅延制約で成り立たせている。

## 木と階層は親を指す外部キーで持ち、閉包テーブルは計測の後に導出として足す

木と階層は、親の行を指す外部キー（隣接リスト）を正本にし、祖先と子孫は `WITH RECURSIVE` の問い合わせで読む。
再帰の問い合わせでは要件を満たせないと計測で示したときに、祖先と子孫の組を持つ閉包テーブルを、隣接リストから作り直せる導出データとして足す。
祖先の経路を区切った文字列の列（経路の列挙）は、親の存在を外部キーで守れないので正本にしない。

- 実現する: [relational-constraints](../concerns/persistence/relational-constraints.md)、[measured-physical-optimization](../concerns/persistence/measured-physical-optimization.md)
- 判定:
  - 親子の関係が、経路の文字列の列だけで表されている。
  - 閉包テーブルが、隣接リストから作り直せない正本になっている。

## ストアドプロシージャとトリガーを登録せず、制約、既定値、生成列、ビューの宣言だけを置く

利用者が定義するストアドプロシージャ、関数、トリガー、データベースの中の定時のジョブを登録しない。
マイグレーションに置く文は、テーブル、制約、インデックス、列の既定値、生成列、ビュー、組み込みの監査の機能の設定に限る。

- 実現する: [no-datastore-procedures](../concerns/persistence/no-datastore-procedures.md)
- 判定:
  - `CREATE FUNCTION`、`CREATE PROCEDURE`、`CREATE TRIGGER` がマイグレーションにある。

## 独立した属性をまとめる JSON の列は、計測の後にスキーマとバージョンを持たせて置く

一つの文書としてまとめて検証し、まとめて読み書きする値だけを JSON の列に置いてよい。
独立して検索、更新、制約する属性は列とテーブルに置き、JSON の列には置かない。
性能のために独立した属性を JSON の列へまとめるときは、文書にバージョンの項目を持たせて JSON Schema で検証し、正本の列とテーブルから作り直せる形にする。

- 実現する: [measured-physical-optimization](../concerns/persistence/measured-physical-optimization.md)、[normalization](../principles/data/normalization.md)
- 判定:
  - 独立して検索か制約する属性が、JSON の列の中にある。
  - 最適化として置いた JSON の列が、スキーマかバージョンを持たない。
