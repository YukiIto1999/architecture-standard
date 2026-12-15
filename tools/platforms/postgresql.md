# PostgreSQL

## 用途

永続化する事実の正本を、テーブルと制約で保つデータストア。

## 採用

PostgreSQL を既定とする。
前提は `同時更新: あり`、`正本の所在: システム内`。
`同時更新: なし` のシステム（個人用の CLI や desktop が一つのプロセスで開く状態）には非適用で、ローカルのファイルか組み込みのデータストア（SQLite など）で足りる。

正本の製品を一つにすることと、別の製品を足す条件は [one-datastore-per-role](../../norms/persistence/one-datastore-per-role.md) で定める。
ドライバーの API（トランザクションの型、エラーの分類）は languages の採用ファイル（[sqlx](../../languages/rust/sqlx.md)、[Npgsql](../../languages/csharp/npgsql.md)）が持つ。

現行の設定（2026-12-15 確認、PostgreSQL 19、SQLx 0.9.1、grate 2.3.0）: 夏時間の遷移で存在しない現地時刻には遷移前のオフセットを、二回ある時刻には遷移後のオフセットを当てる（文書の付録 B.2）。`uuidv7()` は 18 で加わり、`uuid_extract_timestamp()` は UUIDv7 から時刻を取り出す。`CREATE INDEX CONCURRENTLY` はトランザクションの中で実行できず、パーティションの親には使えず、失敗すると INVALID のインデックスを残す（推奨の復旧は、削除して作り直すか `REINDEX INDEX CONCURRENTLY` を実行すること）。一つの Query メッセージに並べた複数の文は暗黙のトランザクションで実行される。SQLx は先頭が `-- no-transaction` のマイグレーションをトランザクションの外で実行し、grate の `--transaction` の既定は `false` である。ロジカルデコーディングのスロットをストリーミングレプリケーション接続の `CREATE_REPLICATION_SLOT` で作ると、以後のすべての変更がストリームに入る時点のスナップショットを書き出し、`SET TRANSACTION SNAPSHOT` でその時点の状態を読める（文書の 47.2.5）。スロットの位置はチェックポイントでだけ永続化されるので、クラッシュの後は前の位置へ戻って最近の変更を再送することがある。スロットはコンシューマーがいなくても、必要な WAL とカタログ行の削除を止める（文書の 47.2.2）。パーティションテーブルの一意制約と主キーは、パーティションキーに式を含まず、パーティションキーの列をすべて含むときだけ作れる。各パーティションのインデックスはパーティション内の一意性しか守らないからである（文書の 5.13.2.3）。

## 判断基準

- 外部キー、一意、NOT NULL、CHECK の各制約と列ごとの権限で、テーブルの意図と書き込みの範囲を宣言できる。
- トランザクション単位の勧告的ロックは、テーブルの権限なしに取れる（行ロックの `SELECT ... FOR UPDATE` には、選んだ各テーブルの少なくとも一列に対する `UPDATE` 権限が必要である）。
- 制約の違反は SQLSTATE と違反した制約の名前を返し、ドライバーはそれを取り出せる。
- worker のキューのバックエンドを同じデータストアで賄え、外部のブローカーを置かずに済む。
- ドキュメント形式の値は `jsonb` の列で、木構造と階層は `WITH RECURSIVE` のクエリで、全文検索は `tsvector` のインデックスで同じデータストアに保持できる。そのため、データの形を理由にドキュメント、グラフ、検索の製品を足さずに済む。これは製品の数の判断であり、どの値をテーブルと列に分け、どの値を `jsonb` の一列に置くかは別に決める。独立に検索、更新、制約する値はテーブルと列に置いて制約で守り、まとめて検証してまとめて読み書きする値だけを `jsonb` に置く（[normalization](../../norms/persistence/normalization.md)）。関係の探索そのものが主な操作で、再帰クエリでは足りないと計測で示したときだけ、正本から作り直せる導出データとして別の製品を足す（[one-datastore-per-role](../../norms/persistence/one-datastore-per-role.md)）。

## 撤回の契機

- PostgreSQL のライセンスかリリースの方針の変更。
- 下の手段が頼る機能（トランザクション単位の勧告的ロック、`GENERATED ALWAYS AS ... STORED`、列ごとの権限）の廃止。

## 手段

### 事実のテーブルには、業務のロールへ追記の権限だけを与える

業務の書き込み用ロールには、事実のテーブルへの `INSERT` と `SELECT` だけを与え、`UPDATE` と `DELETE` を与えない。
スキーマのマイグレーションで行を書き換える権限は、マイグレーション専用のロールにマイグレーションの間だけ与え、終わったら取り上げる。

- 実現する: [append-only-facts](../../norms/facts/append-only-facts.md)
- 判定:
  - 業務のロールが、事実のテーブルへの `UPDATE` か `DELETE` の権限を持つ。
  - マイグレーション用ロールの書き換えの権限が、マイグレーションの後も残っている。

### 保持期限の削除は、消せる行だけを示すビューと、そのビューへの削除だけを許すロールで行う

消せる行の条件（閉じた期間の始まりの行で、保持期限を過ぎたもの）を一つのビューに置き、削除用のロールにはそのビューへの `DELETE` だけを与える。
終わり、取り消し、訂正の行は、始まりの行への `ON DELETE CASCADE` の外部キーで一緒に消し、どのロールにも直接は消させない。

- 実現する: [retention-deletion](../../norms/facts/retention-deletion.md)
- 判定:
  - 削除用のロールが、基底テーブルへの `DELETE` の権限を持つ。
  - 終わりや取り消しのテーブルを、始まりの行と別の文か別のロールで消している。

### 記録の時刻は clock_timestamp() を列の既定値にし、時刻から決まる値は生成列に持つ

記録の時刻（と、活動と記録が一致する業務の活動の時刻）の列は `DEFAULT clock_timestamp()` にし、業務のロールの `INSERT` の権限からその列を外す。
`now()` と `CURRENT_TIMESTAMP` はトランザクション開始の時刻なので、ロックを待った書き込みに、待つ間にコミットされた行より前の時刻を付ける。
その時刻から規則で決まる値（適用の始まりの日など）は `GENERATED ALWAYS AS (...) STORED` の列に持ち、規則の改定は、改定より前の行が同じ値になる式へ `ALTER COLUMN ... SET EXPRESSION` で置き換える。
識別子を採番する識別列（`GENERATED AS IDENTITY`）も、業務のロールの `INSERT` の権限から外す（列への `INSERT` の権限があれば `OVERRIDING SYSTEM VALUE` で値を指定できる）。

- 実現する: [record-time-source](../../norms/time/record-time-source.md)
- 判定:
  - 時刻の列の既定値が `now()`、`CURRENT_TIMESTAMP`、`statement_timestamp()` のいずれかである。
  - 業務のロールが、時刻の列か識別列へ値を指定して挿入できる。
  - 時刻から決まる値を、書き込みの経路が計算して渡している。

### 起きた瞬間は `timestamptz` に、将来の現地の予定は `timestamp` とタイムゾーン名の `text` の列の組に持つ

起きた瞬間の列は `timestamptz` にし、`timestamp`（タイムゾーンを持たない型）に瞬間を入れない。
`timestamptz` は入力のオフセットとタイムゾーン名を保存せず UTC に正規化して持つので、入力のオフセットやタイムゾーン名が必要なら別の列に持つ。
将来の現地の予定は、現地の日時を `timestamp` の列に、タイムゾーン名を `text` の列に持ち、瞬間はクエリのときに導く。瞬間をインデックスに使うなら、導いた瞬間と規則のバージョンを導出データの列に持ち、規則の更新で作り直す。
`timestamp AT TIME ZONE` は、夏時間の始まりで存在しない現地時刻を遷移前のオフセットで、夏時間の終わりで二回ある時刻を遷移後のオフセットで黙って解決し、候補が無いことも二つあることも知らせない。この解決方法は予定の種類を考慮しない。
そこで瞬間を導く処理は一つの関数（SQL の関数か、アプリケーションの時刻レイヤーの一箇所）に置き、遷移前と遷移後のオフセットでそれぞれ瞬間を作り、タイムゾーン名で現地の日時へ戻して元と一致する候補を数える。候補が一つならそれを使い、無いか二つなら、予定の種類ごとに決めた解決方法（遷移の後へ進める、二回目を採る、予定を拒んで利用者に選ばせる）を適用する。`AT TIME ZONE` の結果をそのまま使うのは、決めた解決方法がそれと一致する予定の種類に限る。

- 実現する: [past-instants](../../norms/time/past-instants.md)、[future-local-times](../../norms/time/future-local-times.md)
- 判定:
  - 起きた瞬間の列が `timestamp` である。
  - 将来の現地の予定が、`timestamptz` の列だけで保存されている。
  - 将来の現地の予定から、候補の数を調べずに `AT TIME ZONE` だけで瞬間を導いている。
  - 瞬間を導く式が、クエリやビューごとに書き写されている。

### 時刻の規則のコピーは OS の tz データベースに揃えるか、PostgreSQL の更新を規則の更新として追う

PostgreSQL は、`--with-system-tzdata` でビルドされていなければ、同梱の tz データベースのコピーを使う。
どのコピーを使うかを構成ごとに確かめ、同梱のコピーなら PostgreSQL のマイナーバージョンの更新を規則の更新として追い、アプリケーションの実行環境のコピーとバージョンを比べる。

- 実現する: [tz-rules-updates](../../norms/time/tz-rules-updates.md)
- 判定:
  - データストアがどの tz データベースのコピーを使い、どのバージョンかが分からない。
  - データストアとアプリケーションの実行環境で、tz データベースのバージョンが違ったまま変換している。

### 期間の閉じた時刻はビューに置き、到来の判定は statement_timestamp() で行う

期間ごとの閉じた時刻を返すビューを一つ置き、予定の終わりの到来と保持期限の経過は、判定の時点を `statement_timestamp()` にして判定する。
そのビューを読む文は、集約のロックを取る文と別のコマンドで送り、ロックを待った後の時刻で判定する。

- 実現する: [period-state-views](../../norms/facts/period-state-views.md)
- 判定:
  - 期間の判定条件が、ビューを使わずクエリごとに書き写されている。
  - 判定の時点が `now()` か `CURRENT_TIMESTAMP` であるか、ロックを取る文と同じコマンドでビューを読んでいる。

### 集約のロックはトランザクション単位の勧告的ロックで値の昇順に取り、ロック取得後の検証は READ COMMITTED で読む

集約のロックは、use-case のスコープが管理するトランザクションの中で、検証より前に `pg_advisory_xact_lock(bigint)`（排他）か `pg_advisory_xact_lock_shared(bigint)`（共有）で取る。
ロックのキーは、`bigint` の上位ビットに集約の種類を、範囲を限った下位ビットに識別子を置いて導き、識別子が範囲を超えたらキーを作らない。
多数のロックは、昇順に並べた配列を `unnest` で展開する一つの `SELECT` で、文の中で並べ替えずに取る。
ロックを待った後の検証は、READ COMMITTED のトランザクションの別の文で読む（REPEATABLE READ 以上は最初の文のスナップショットを使い続けるため、待つ間のコミットを読めない）。
ロックはコミットかロールバックで解放されるので、ストアは解放の処理を持たない。

- 実現する: [single-write-path](../../norms/consistency/single-write-path.md)
- 判定:
  - ロックのために `SELECT ... FOR UPDATE` を使うか、事実のテーブルへの `UPDATE` 権限を業務のロールに与えている。
  - 識別子が下位ビットの範囲を超えてもキーを作っている。
  - ロックを取る前の読み取りか、REPEATABLE READ 以上のスナップショットで検証している。

### 競合は条件付き UPDATE の影響行数と、名前を付けた制約の違反だけで判別する

バージョンで衝突を検出する行は、`UPDATE ... SET version = version + 1 WHERE id = $1 AND version = $2` のように期待するバージョンを比べて同じ文でバージョンを進め、影響行数 0 を競合にする。
追記する事実のテーブルは `(集約の識別子, version)` の名前付き一意制約で、一回だけ起きる事実は名前付き主キーで重複を拒み、SQLSTATE `23505` で違反した制約の名前が一致するときだけ競合にする。

- 実現する: [single-write-path](../../norms/consistency/single-write-path.md)
- 判定:
  - `23505` を制約の名前を見ずに競合へマッピングしている。
  - 条件付きの `UPDATE` の影響行数 0 を成功として扱っている。

### SQLSTATE 40001 と 40P01 はトランザクションの全体を最初から再実行する

既定の分離レベルは READ COMMITTED で、アプリケーションが読んだ値から計算して書く更新の喪失と、別々の行を読んだ書き込みのずれを防がない。上のロックか条件付きの `UPDATE` で防がない書き込みは、`SERIALIZABLE` で実行する。
`40001`（`serialization_failure`）と `40P01`（`deadlock_detected`）で中止したトランザクションは、競合として返さず、読み取りを含むトランザクションの全体を、前の試行で読んだ値を使わずに最初から再実行する。再実行の回数は use-case のスコープで数え、上限を超えたら未コミットの失敗として返す。

- 実現する: [single-write-path](../../norms/consistency/single-write-path.md)
- 判定:
  - `40001` か `40P01` を競合か欠陥として呼び出し側へ返している。
  - 再実行が、失敗した文だけか、前の試行の読み取りの結果を使って行われている。

### 重複の判定は一意制約への INSERT ... ON CONFLICT DO NOTHING で行う

適用済みの記録は、キーを主キーか一意制約にしたテーブルへ `INSERT ... ON CONFLICT DO NOTHING RETURNING` で書き、行が返らなければ重複として初回の結果を読む。
記録の挿入と副作用の書き込みは、同じトランザクションでコミットする。

- 実現する: [idempotent-operations](../../norms/idempotency/idempotent-operations.md)
- 判定:
  - 記録の有無を `SELECT` してから `INSERT` している。
  - 適用済みの記録と副作用を、別のトランザクションでコミットしている。

### 冪等キーの範囲の列はすべて NOT NULL にし、範囲とキーの組を一意制約にする

操作、要求者の範囲、テナント（`テナント: 複数` のとき）、キーの列をすべて `NOT NULL` にし、その組に一意制約を置く。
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

### 代理キーは識別列で採番し、外部に公開するキーか外部で採番するキーは `uuidv7()` を既定値にし、作成時刻を隠す対象には別に乱数の公開識別子を置く

代理キーの既定は `bigint GENERATED ALWAYS AS IDENTITY` の列にする。
システムの外に見せるキーと、保存先の外で採番するキーは `uuid` の列にし、データストアで採番するなら既定値を `uuidv7()` にする（PostgreSQL 18 から）。
`gen_random_uuid()` は乱数だけの UUID（バージョン 4）を返すので、主キーの既定値にしない。
`uuid_extract_timestamp()` で UUIDv7 から作成時刻を取り出せるので、外部に公開した UUIDv7 は誰にでも作成時刻を伝える。作成時刻を公開してはならない対象は、主キーを識別列にして外部に公開せず、公開する識別子は `gen_random_uuid()` を既定値にした別の `uuid` 列に一意制約付きで置く。外部キーは主キーを参照し、公開識別子はエンドポイントで主キーに変換する。

- 実現する: [resource-identity](../../norms/persistence/resource-identity.md)
- 判定:
  - 主キーの既定値が `gen_random_uuid()` である。
  - 作成の時刻を隠す対象を除き、システムの外に見せる主キーが識別列の連番である。
  - 作成の時刻を見せてはならない対象の、外に見せる識別子が UUIDv7 か連番である。

### 稼働中のテーブルを変更する文には `lock_timeout` を付け、制約は NOT VALID で追加してから VALIDATE し、インデックスは CONCURRENTLY で作成して、失敗後は INVALID のインデックスを削除してから作り直す

稼働中のテーブルを変更する移行の文は、`SET lock_timeout` でロック待ちの時間に上限を付け、超えたら中止して後で再試行する。テーブルのロックを待つ文の後ろに、そのテーブルを読み書きするすべての文が並ぶからである。
既存の行があるテーブルへ外部キーと検査制約を追加するときは、`ADD CONSTRAINT ... NOT VALID` で新しい行にだけ適用して直ちにコミットし、既存の行の検査は別の文の `VALIDATE CONSTRAINT` で行う。`VALIDATE CONSTRAINT` はテーブルに `SHARE UPDATE EXCLUSIVE` のロックだけを取り、並行する更新を止めない。
インデックスは `CREATE INDEX CONCURRENTLY` で作成する。この文はトランザクションの中で実行できず、一つのクエリ文字列に並べた複数の文も暗黙のトランザクションで実行されるので、トランザクションを張らない移行にこの一文だけを置く。SQLx はファイル先頭の `-- no-transaction` で、grate は `--transaction` を付けない実行（既定）で、その移行をトランザクションの外で実行する。
パーティションの親には `CONCURRENTLY` を使えない。親に `CREATE INDEX ... ON ONLY` でインデックスを作成し（INVALID のまま作られる）、各パーティションに `CREATE INDEX CONCURRENTLY` でインデックスを作成し、`ALTER INDEX ... ATTACH PARTITION` で親のインデックスに接続する。すべてのパーティションを接続すると親のインデックスが有効になる。
`CONCURRENTLY` が途中で失敗（ロック待ちのタイムアウト、デッドロック、一意性違反）すると、INVALID のインデックスが残る。このインデックスはクエリに使われないのに更新のコストだけがかかり、一意インデックスなら一意性も強制し続ける。同じ移行を再実行する前に `pg_index.indisvalid` でインデックスの状態を調べ、INVALID なら `DROP INDEX CONCURRENTLY` で削除してから作り直す。`CREATE INDEX CONCURRENTLY IF NOT EXISTS` は INVALID のインデックスも既存として飛ばすので、再試行の手段にしない。

- 実現する: [schema-change-cutover](../../norms/migration/schema-change-cutover.md)
- 判定:
  - 稼働中のテーブルへの `ALTER TABLE` と `CREATE INDEX` が、`lock_timeout` なしに実行される。
  - 既存の行があるテーブルへの制約の追加が、一つの文で全件を検査している。
  - 稼働中のテーブルのインデックスを、`CONCURRENTLY` なしに作成している（パーティションの親に `ON ONLY` で作成するインデックスを除く）。
  - `CREATE INDEX CONCURRENTLY` が、トランザクションを張る移行か、ほかの文と同じ移行に置かれている。
  - パーティションの親へ、`ON ONLY` と子ごとのインデックスを使わずにインデックスを作成している。
  - `indisvalid` が `false` のインデックスが残ったまま、移行を完了としている。

### テナントの行を持つテーブルは、一意制約と外部キーにテナントの列を含める

一意制約は `UNIQUE (tenant_id, ...)`、外部キーは `FOREIGN KEY (tenant_id, parent_id) REFERENCES parent (tenant_id, id)` の形にし、参照先にも `(tenant_id, id)` の一意制約を置く。

- 実現する: [tenant-scoped-rows](../../norms/persistence/tenant-scoped-rows.md)
- 判定:
  - テナントの行を持つテーブルの一意制約か外部キーに、テナントの列が無い。

### パーティション化したテーブルで一意性を守る値は、パーティションキーの列をすべて含める

宣言的パーティショニングのテーブルには、パーティションキーの列をすべて含む一意制約と主キーしか置けない。
パーティションキーを選ぶ前に、一意性を守る値（主キー、外部に公開する識別子、冪等キー）がパーティションキーを含むかを確かめる。含まない値の一意性を守るなら、その値に一意制約を置いたパーティション化しないテーブルへ同じトランザクションで書き込み、アプリケーションの検査だけで守らない。

- 実現する: [partition-key-choice](../../norms/persistence/partition-key-choice.md)
- 判定:
  - パーティション化したテーブルで、パーティションキーを含まない値の一意性を、アプリケーションの検査だけで守っている。

### ロジカルデコーディングによる取り込みは、スロットの作成時にエクスポートしたスナップショットで既存の行を読み、適用した位置をレプリカへの適用と同じトランザクションで記録する

ロジカルデコーディングで変更を取り込むときは、スロットをストリーミングレプリケーションの接続で `CREATE_REPLICATION_SLOT` によって作成し、エクスポートされたスナップショットを `SET TRANSACTION SNAPSHOT` で使って既存の行を読む。これで既存の行の読み取りと、スロットが送る変更の開始点が同じ時点に揃う。
取り込み先は、適用した変更の LSN をレプリカへの適用と同じトランザクションで記録し、再開時にはその LSN からの開始を要求して、記録より前の変更を飛ばす。スロットはクラッシュの後に前の位置から送り直すことがあるからである。
使わなくなったスロットは削除し、スロットが保持している WAL の量を監視する。スロットが無効になって必要な WAL を失ったら、既存の行の読み取りからやり直す。

- 実現する: [change-capturing-ingestion](../../norms/pipelines/change-capturing-ingestion.md)
- 判定:
  - 既存の行の読み取りが、スロットの作成時にエクスポートしたスナップショットを使っていない。
  - 適用した LSN を記録していないか、レプリカへの適用と別のトランザクションで記録している。
  - コンシューマーのいないスロットが残っている。
