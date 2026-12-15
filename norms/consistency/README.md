# consistency

consistency は、書き込みの判断と不変条件と結果を、どのデータに基づき、どの単位で確定するかを決める規範のグループである。
同時に守る不変条件は一つの集約が所有して一つの不可分な書き込みに閉じ、集約へのすべての書き込みの経路は同じ検証と競合制御を通る。
書き込みの判断は、正本か、正本と同じコミットで更新した導出データだけに基づいて下す。
コミットの結果は、コミット済み、未コミット、結果不明に分けて返す。
正本をレプリケーションする構成、遅れて更新されるコピーから読ませる構成、複数の場所や複数のプロセスが書く構成では、読み手に対する保証、切り替えで失うデータの範囲、排他に使う番号、衝突の解決方法を決める。

事実の正本と導出データの語は [facts](../facts/README.md)、テーブルと制約の形は [persistence](../persistence/README.md) が扱う。
コミットの後に外部へ及ぼす副作用は [messaging](../messaging/README.md)、重複の判別は [idempotency](../idempotency/README.md)、補償は [workflow](../workflow/README.md) が扱い、このグループはそれらの記録を同じコミットに含める点だけを扱う。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [同時に守る不変条件は、一つの集約が所有し、一つの不可分な書き込みに閉じる](./aggregate-integrity.md) | 必須 | システムが不変条件を持つ状態を書き込む。 |
| [コミットの結果は、コミット済み、未コミット、結果不明に分けて返し、分からない結果を成功や未実行に丸めない](./commit-outcome.md) | 必須 | システムがデータベースのコミットを呼ぶ。 |
| [正しさのための排他は自作の合意で決めず、書き込み先が単調に増える番号で古い保持者の書き込みを拒む](./fenced-exclusive-writes.md) | 必須 | `同時更新: あり`。 |
| [外部の状態や時刻に依存する検証結果は、有効範囲の内でだけ保証として使い、外では使う時点で確かめ直す](./observation-validity.md) | 必須 | 観測した性質を、業務の確定か外部への副作用の判断に使う。 |
| [プライマリを切り替えるレプリケーションでは、確定を返した書き込みを失ってよい幅を約束から決め、二つのプライマリが同時に書き込みを受けないようにする](./replicated-failover.md) | 必須 | `永続データ: 作り直せない`。 |
| [集約へ書き込むすべての経路は同じ検証と競合制御を通り、同時の更新は失わせずに競合として返す](./single-write-path.md) | 必須 | システムが不変条件を持つ集約か、同時に書かれうる行を書き込む。 |
| [一つの業務操作の書き込みと、それに伴う記録を一つのコミットにまとめ、コミットの前の状態を成功として返さない](./state-event-atomicity.md) | 必須 | `永続データ: 作り直せる / 作り直せない`。 |
| [書き込みの判断が読む導出データは、事実と同じコミットで更新し、反映した事実のバージョンを確かめてから使う](./versioned-state-copy.md) | 必須 | `永続データ: 作り直せない`。 |
| [書き込みの可否は、正本か、正本と一緒に更新された導出データだけで判断する](./write-decisions-on-current-facts.md) | 必須 | システムが書き込みの可否を、正本の外に保存した値で判断する。 |
| [コミットの範囲と条件は use-case が決め、domain とストアはトランザクションを扱わない](./application-owned-transactions.md) | 既定 | システムが、業務の判断を持つコンポーネントと、データストアを読み書きするコンポーネントを分け、その間に業務操作を組むコンポーネントを置く。 |
| [複数の場所で同じ対象を書かせるなら、衝突を時刻の後勝ちで解かず、値の意味に応じたマージか利用者への提示で解く](./multi-site-write-conflicts.md) | 既定 | `同時更新: あり`。 |
| [遅れて更新されるコピーから読む経路では、読み手に保証する一貫性を経路ごとに決め、コピーが反映した正本の位置で守る](./replica-read-guarantees.md) | 既定 | システムが、正本とは別に遅れて更新されるコピーから利用者へ読ませる経路を持つ。 |

### 手段

- [aggregate-integrity](./aggregate-integrity.md)
  - [コミットの範囲と条件は use-case が決め、domain とストアはトランザクションを扱わない](./application-owned-transactions.md)（norms/consistency/application-owned-transactions.md）
  - [テーブル間の関係の意図は制約で表し、制約で表せない不変条件だけを書き込みの経路で守る](../persistence/relational-constraints.md)（norms/persistence/relational-constraints.md）
  - [集約ごとに一つのファイルを置き、他の集約は識別子で指す](../../structure/core/domain.md#集約ごとに一つのファイルを置き他の集約は識別子で指す)（structure/core/domain.md）
  - [一つの集約に属さない業務の規則は、domain の純粋な関数に置き、use-case はその結果で手順を進める](../../structure/core/domain.md#一つの集約に属さない業務の規則はdomain-の純粋な関数に置きuse-case-はその結果で手順を進める)（structure/core/domain.md）
  - [同じコンテキストの集約を同時に変える業務操作はその use-case に置き、複数のコンテキストの判断を要する操作は分割を見直す](../../structure/core/layout.md#同じコンテキストの集約を同時に変える業務操作はその-use-case-に置き複数のコンテキストの判断を要する操作は分割を見直す)（structure/core/layout.md）
- [commit-outcome](./commit-outcome.md)
  - [CommitAsync の失敗は、PostgresException であることだけで未コミットにしない](../../languages/csharp/connection.md#commitasync-の失敗はpostgresexception-であることだけで未コミットにしない)（languages/csharp/connection.md）
  - [SQLx のコミットの失敗と制約違反を、エラーの種類だけでコミットの結果や競合に変換しない](../../languages/rust/connection.md#sqlx-のコミットの失敗と制約違反をエラーの種類だけでコミットの結果や競合に変換しない)（languages/rust/connection.md）
  - [コミットの範囲の抽象は application が port として宣言し、infrastructure が実装する](../../structure/core/application.md#コミットの範囲の抽象は-application-が-port-として宣言しinfrastructure-が実装する)（structure/core/application.md）
- [single-write-path](./single-write-path.md)
  - [競合は名前を付けた制約の違反と、条件付き UPDATE の影響行数 0 だけで返す](../../languages/csharp/connection.md#競合は名前を付けた制約の違反と条件付き-update-の影響行数-0-だけで返す)（languages/csharp/connection.md）
  - [SQLx のコミットの失敗と制約違反を、エラーの種類だけでコミットの結果や競合に変換しない](../../languages/rust/connection.md#sqlx-のコミットの失敗と制約違反をエラーの種類だけでコミットの結果や競合に変換しない)（languages/rust/connection.md）
  - [更新の操作は関心の単位で分けた部分ごとに受け、取得と対になる全項目上書きの操作を作らない](../../structure/contracts/canonical.md#更新の操作は関心の単位で分けた部分ごとに受け取得と対になる全項目上書きの操作を作らない)（structure/contracts/canonical.md）
  - [同時の更新の衝突は、ETag と条件付きの要求で見分ける](../../structure/contracts/http.md#同時の更新の衝突はetag-と条件付きの要求で見分ける)（structure/contracts/http.md）
  - [複数の主体が同時に書く状態は、core の infrastructure のストアを通じて共有のデータストアに置く](../../structure/skeleton.md#複数の主体が同時に書く状態はcore-の-infrastructure-のストアを通じて共有のデータストアに置く)（structure/skeleton.md）
  - [集約のロックはトランザクション単位の勧告的ロックで値の昇順に取り、ロック取得後の検証は READ COMMITTED で読む](../../tools/platforms/postgresql.md#集約のロックはトランザクション単位の勧告的ロックで値の昇順に取りロック取得後の検証は-read-committed-で読む)（tools/platforms/postgresql.md）
  - [競合は条件付き UPDATE の影響行数と、名前を付けた制約の違反だけで判別する](../../tools/platforms/postgresql.md#競合は条件付き-update-の影響行数と名前を付けた制約の違反だけで判別する)（tools/platforms/postgresql.md）
  - [SQLSTATE 40001 と 40P01 はトランザクションの全体を最初から再実行する](../../tools/platforms/postgresql.md#sqlstate-40001-と-40p01-はトランザクションの全体を最初から再実行する)（tools/platforms/postgresql.md）
- [state-event-atomicity](./state-event-atomicity.md)
  - [SQLx の Transaction はスコープの port の実装に閉じ込め、一つの業務操作を同じ Transaction に書く](../../languages/rust/connection.md#sqlx-の-transaction-はスコープの-port-の実装に閉じ込め一つの業務操作を同じ-transaction-に書く)（languages/rust/connection.md）
  - [コミットの範囲と条件は use-case が決め、domain とストアはトランザクションを扱わない](./application-owned-transactions.md)（norms/consistency/application-owned-transactions.md）
  - [コミットの範囲の抽象は application が port として宣言し、infrastructure が実装する](../../structure/core/application.md#コミットの範囲の抽象は-application-が-port-として宣言しinfrastructure-が実装する)（structure/core/application.md）
- [write-decisions-on-current-facts](./write-decisions-on-current-facts.md)
  - [更新と参照の use-case を分け、書き込みの判断はコミットの範囲にある正本か同じコミットで更新する導出データだけを読む](../../structure/core/application.md#更新と参照の-use-case-を分け書き込みの判断はコミットの範囲にある正本か同じコミットで更新する導出データだけを読む)（structure/core/application.md）
- [application-owned-transactions](./application-owned-transactions.md)
  - [Npgsql の型は infrastructure のスコープの実装に閉じ、use-case が AcquireRelease でスコープを開いてコミットする](../../languages/csharp/connection.md#npgsql-の型は-infrastructure-のスコープの実装に閉じuse-case-が-acquirerelease-でスコープを開いてコミットする)（languages/csharp/connection.md）
  - [SQLx の Transaction はスコープの port の実装に閉じ込め、一つの業務操作を同じ Transaction に書く](../../languages/rust/connection.md#sqlx-の-transaction-はスコープの-port-の実装に閉じ込め一つの業務操作を同じ-transaction-に書く)（languages/rust/connection.md）
  - [コミットの範囲の抽象は application が port として宣言し、infrastructure が実装する](../../structure/core/application.md#コミットの範囲の抽象は-application-が-port-として宣言しinfrastructure-が実装する)（structure/core/application.md）
  - [ストアはレコードの型と domain との間のマッピングを担い、use-case が制御するコミットの中で書き込む](../../structure/core/infrastructure.md#ストアはレコードの型と-domain-との間のマッピングを担いuse-case-が制御するコミットの中で書き込む)（structure/core/infrastructure.md）

<!-- generated:end -->
