# PostgreSQL

## 用途

永続化する事実の正本を、関係と制約で保つデータストア。

## 採用

PostgreSQL を既定とする。
前提は `同時に書く主体: 複数`、`正本の所在: 系の中`。
同時に書く主体が一つの系（個人用の CLI や desktop が一つのプロセスで開く状態）には非適用で、ローカルのファイルか組み込みのデータストア（SQLite など）で足りる。

事実の正本のデータストアはプロジェクトで一つにし、コンテキストや用途ごとに別の製品を足さない。
正本から作り直せる派生のデータ（検索の index など）は正本ではないので、この限りでない。
driver の API（トランザクションの型、エラーの分類）は languages の採用ファイル（[sqlx](../../languages/rust/sqlx.md)、[Npgsql](../../languages/csharp/npgsql.md)）が持つ。

## 判断基準

- 外部キー、一意、NOT NULL、検査の制約と、列ごとの権限で、関係の意図と書き込みの範囲を宣言できる。
- トランザクション単位の advisory lock は、表の権限なしに取れる（行ロックの `SELECT ... FOR UPDATE` は、選んだ各表の少なくとも一列への `UPDATE` 権限を要する）。
- 制約の違反は SQLSTATE と違反した制約の名前を返し、driver はそれを取り出せる。
- worker の queue の backend を同じデータストアで賄い、外部の broker を置かずに済む。

## 撤回の契機

- PostgreSQL のライセンスかリリースの方針の変更。
- 下の手段が頼る機能（トランザクション単位の advisory lock、`GENERATED ALWAYS AS ... STORED`、列ごとの権限）の廃止。

## 手段

### 事実の関係には、業務の role へ追記の権限だけを与える

業務の書き込みの role には、事実の関係への `INSERT` と `SELECT` だけを与え、`UPDATE` と `DELETE` を与えない。
保存形式の移行で行を書き換える権限は、移行だけの role に移行の間だけ与え、終わったら取り上げる。

- 実現する: [append-only-facts](../../norms/facts/append-only-facts.md)
- 判定:
  - 業務の role が、事実の関係への `UPDATE` か `DELETE` の権限を持つ。
  - 移行の role の書き換えの権限が、移行の後も残っている。

### 保持期限の削除は、消せる行だけを示すビューと、そのビューへの削除だけを許す role で行う

消せる行の条件（閉じた期間の始まりの行で、保持期限を過ぎたもの）を一つのビューに置き、削除の role にはそのビューへの `DELETE` だけを与える。
終わり、取り消し、訂正の行は、始まりの行への `ON DELETE CASCADE` の外部キーで一緒に消し、どの role にも直接は消させない。

- 実現する: [retention-deletion](../../norms/facts/retention-deletion.md)
- 判定:
  - 削除の role が、基の関係への `DELETE` の権限を持つ。
  - 終わりや取り消しの関係を、始まりの行と別の文か別の role で消している。

### 記録の時刻は clock_timestamp() を列の既定値にし、時刻から決まる値は生成列に持つ

記録の時刻（と、活動と記録が一致する業務の活動の時刻）の列は `DEFAULT clock_timestamp()` にし、業務の role の `INSERT` の権限からその列を外す。
`now()` と `CURRENT_TIMESTAMP` はトランザクションの開始の時刻なので、鍵を待った書き込みに、待つ間にコミットされた行より前の時刻を付ける。
その時刻から規則で決まる値（適用の始まりの日など）は `GENERATED ALWAYS AS (...) STORED` の列に持ち、規則の改定は、改定より前の行が同じ値になる式へ `ALTER COLUMN ... SET EXPRESSION` で置き換える。
識別子を採番する identity の列も、業務の role の `INSERT` の権限から外す（列への `INSERT` の権限があれば `OVERRIDING SYSTEM VALUE` で値を指定できる）。

- 実現する: [record-time-source](../../norms/time/record-time-source.md)
- 判定:
  - 時刻の列の既定値が `now()`、`CURRENT_TIMESTAMP`、`statement_timestamp()` のいずれかである。
  - 業務の role が、時刻の列か identity の列へ値を指定して挿入できる。
  - 時刻から決まる値を、書き込みの経路が計算して渡している。

### 起きた瞬間は timestamptz に、将来の現地の予定は timestamp と地域の名の text の列の組に持つ

起きた瞬間の列は `timestamptz` にし、`timestamp`（time zone を持たない型）に瞬間を入れない。
`timestamptz` は入力の offset と地域の名を保存せず UTC に正規化して持つので、入力の offset や地域の名が要るなら別の列に持つ。
将来の現地の予定は、現地の日時を `timestamp` の列に、地域の名を `text` の列に持ち、瞬間は問い合わせのときに導く。瞬間を索引に使うなら、導いた瞬間と規則の版を控えの列に持ち、規則の更新で作り直す。
`timestamp AT TIME ZONE` は、夏時間の始まりで存在しない現地の時刻を遷移の前の offset で、夏時間の終わりで二回ある時刻を遷移の後の offset で黙って解き、候補が無いことも二つあることも知らせない。この解き方は予定の種類を見ない。
そこで瞬間を導く処理は一つの関数（SQL の関数か、アプリケーションの時刻の層の一箇所）に置き、遷移の前と後の offset でそれぞれ瞬間を作り、地域の名で現地の日時へ戻して元と一致する候補を数える。候補が一つならそれを使い、無いか二つなら、予定の種類ごとに決めた解き方（遷移の後へ進める、二回目を採る、予定を拒んで利用者に選ばせる）を適用する。`AT TIME ZONE` の結果をそのまま使うのは、決めた解き方がそれと一致する予定の種類に限る。

- 実現する: [past-instants](../../norms/time/past-instants.md)、[future-local-times](../../norms/time/future-local-times.md)
- 判定:
  - 起きた瞬間の列が `timestamp` である。
  - 将来の現地の予定が、`timestamptz` の列だけで保存されている。
  - 将来の現地の予定から、候補の数を調べずに `AT TIME ZONE` だけで瞬間を導いている。
  - 瞬間を導く式が、問い合わせやビューごとに書き写されている。

### 時刻の規則の写しは OS の tz database に揃えるか、PostgreSQL の更新を規則の更新として追う

PostgreSQL は、`--with-system-tzdata` で構築されていなければ、自分に同梱した tz database の写しを使う。
使う写しを構成ごとに確かめ、同梱の写しなら PostgreSQL の minor 版の更新を規則の更新として追い、アプリケーションの実行環境の写しと版を比べる。

- 実現する: [tz-rules-updates](../../norms/time/tz-rules-updates.md)
- 判定:
  - データストアがどの tz database の写しを使い、どの版かが分からない。
  - データストアとアプリケーションの実行環境で、tz database の版が違ったまま変換している。

### 期間の閉じた時刻はビューに置き、到来の判定は statement_timestamp() で行う

期間ごとの閉じた時刻を返すビューを一つ置き、予定の終わりの到来と保持期限の経過は、判定の時点を `statement_timestamp()` にして判定する。
そのビューを読む文は、集約の鍵を取る文と別の命令で送り、鍵を待った後の時刻で判定する。

- 実現する: [period-state-views](../../norms/facts/period-state-views.md)
- 判定:
  - 期間の判定条件が、ビューを使わず問い合わせごとに書き写されている。
  - 判定の時点が `now()` か `CURRENT_TIMESTAMP` であるか、鍵を取る文と同じ命令でビューを読んでいる。

### 集約の鍵はトランザクション単位の advisory lock で値の昇順に取り、鍵の後の検証は READ COMMITTED で読む

集約の鍵は、use-case のスコープが持つトランザクションの中で、検証より前に `pg_advisory_xact_lock(bigint)`（排他）か `pg_advisory_xact_lock_shared(bigint)`（共有）で取る。
鍵の値は、bigint の上位の bit に集約の種類、範囲を限った下位の bit に識別子を置いて導き、識別子が範囲を超えたら鍵を作らない。
多数の鍵は、昇順に並べた配列を `unnest` で展開する一つの `SELECT` で、文の中で並べ替えずに取る。
鍵を待った後の検証は READ COMMITTED のトランザクションの別の文で読む（REPEATABLE READ 以上は最初の文のスナップショットを使い続け、待つ間のコミットを読めない）。
鍵はコミットかロールバックで解放されるので、store は解放の処理を持たない。

- 実現する: [single-write-path](../../norms/consistency/single-write-path.md)
- 判定:
  - 鍵のために `SELECT ... FOR UPDATE` を使うか、事実の関係への `UPDATE` 権限を業務の role に与えている。
  - 識別子が下位の bit の範囲を超えても鍵を作っている。
  - 鍵を取る前の読み取りか、REPEATABLE READ 以上のスナップショットで検証している。

### 競合は条件付き UPDATE の影響行数と、名前を付けた制約の違反だけで判別する

版で衝突を検出する行は、`UPDATE ... SET version = version + 1 WHERE id = $1 AND version = $2` のように期待する版を比べて同じ文で版を進め、影響行数 0 を競合にする。
追記する事実の関係は `(集約の識別子, version)` の名前を付けた一意制約で、一回だけ起きる事実は名前を付けた主キーで重複を拒み、SQLSTATE `23505` で違反した制約の名前が一致するときだけ競合にする。

- 実現する: [single-write-path](../../norms/consistency/single-write-path.md)
- 判定:
  - `23505` を制約の名前を見ずに競合へ写している。
  - 条件付きの `UPDATE` の影響行数 0 を成功として扱っている。

### SQLSTATE 40001 と 40P01 はトランザクションの全体を最初から再実行する

既定の分離レベルは READ COMMITTED で、アプリケーションが読んだ値から計算して書く更新の喪失と、別々の行を読んだ書き込みのずれを防がない。上の鍵か条件付きの `UPDATE` で防がない書き込みは、`SERIALIZABLE` で実行する。
`40001`（serialization_failure）と `40P01`（deadlock_detected）で中止したトランザクションは、競合として返さず、読み取りを含むトランザクションの全体を、前の試行で読んだ値を使わずに最初から再実行する。再実行の回数は use-case のスコープで数え、上限を超えたら未コミットの失敗として返す。

- 実現する: [single-write-path](../../norms/consistency/single-write-path.md)
- 判定:
  - `40001` か `40P01` を競合か欠陥として呼び出し側へ返している。
  - 再実行が、失敗した文だけか、前の試行の読み取りの結果を使って行われている。

### 重複の判定は一意制約への INSERT ... ON CONFLICT DO NOTHING で行う

適用済みの記録は、鍵を主キーか一意制約にした関係へ `INSERT ... ON CONFLICT DO NOTHING RETURNING` で書き、行が返らなければ重複として初回の結果を読む。
記録の挿入と効果の書き込みは、同じトランザクションでコミットする。

- 実現する: [idempotent-operations](../../norms/idempotency/idempotent-operations.md)
- 判定:
  - 記録の有無を `SELECT` してから `INSERT` している。
  - 適用済みの記録と効果を、別のトランザクションでコミットしている。

### 冪等の鍵の範囲の列はすべて NOT NULL にし、範囲と鍵の組を一意制約にする

操作、要求者の範囲、tenant（`tenant: 複数` のとき）、鍵の列をすべて `NOT NULL` にし、その組に一意制約を置く。
一意制約は既定で NULL を互いに異なる値とみなすので、範囲の列が NULL の行は重複を拒まれない。

```sql
CREATE TABLE applied_requests (
  operation text NOT NULL,
  requester_scope text NOT NULL,
  idempotency_key text NOT NULL,
  request_fingerprint bytea NOT NULL,
  response jsonb NOT NULL,
  CONSTRAINT applied_requests_scope_key UNIQUE (operation, requester_scope, idempotency_key)
);
```

- 実現する: [idempotency-key-scope](../../norms/idempotency/idempotency-key-scope.md)
- 判定:
  - 一意制約に入る範囲の列が NULL を許す。

### tenant の行を持つ関係は、一意制約と外部キーに tenant の列を含める

一意制約は `UNIQUE (tenant_id, ...)`、外部キーは `FOREIGN KEY (tenant_id, parent_id) REFERENCES parent (tenant_id, id)` の形にし、参照先にも `(tenant_id, id)` の一意制約を置く。

- 実現する: [tenant-scoped-rows](../../norms/persistence/tenant-scoped-rows.md)
- 判定:
  - tenant の行を持つ関係の一意制約か外部キーに、tenant の列が無い。
