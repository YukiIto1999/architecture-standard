# consistency

consistency が守るのは、書き込みの判断と不変条件と結果が、成立した事実と食い違わないことである。これが壊れると、残高を超える出金や上限を超える予約のような事実に反する書き込みが成立し、一つの業務操作の一部だけが残り、確定を返した書き込みが切り替えで消えるか、成功と返した結果が実際にはコミットされていない。最適化するのは、同時に守る不変条件を一つの集約と一つの不可分な書き込みに閉じ、それ以外を別々の書き込みに分けて、待ちと失敗の範囲を小さく保つことである。
判断の土台は、書き込みの判断を正本か正本と同じコミットで更新した導出データだけで下し、集約へのすべての書き込みの経路が同じ検証と競合制御を通り、コミットの結果をコミット済み、未コミット、結果不明の三つで返すことである。

- 対象: 書き込みの判断、不変条件、結果を、どのデータに基づき、どの単位で確定するか（事実の正本と導出データの分け方は data、保存の形と制約は persistence、遅れて更新されるコピーから読ませる経路の保証は caching、コミットの後に外部へ及ぼす副作用は messaging、重複の判別は idempotency、補償と停止をまたぐ進行は workflow、実行の所有とキャンセルは concurrency）
- 前提: 常に

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 同時に守る不変条件を、どこが所有し、どの単位の書き込みで守るか。 | [同時に守る不変条件は、一つの集約が所有し、一つの不可分な書き込みに閉じる](./aggregate-integrity.md) | 必須 | 常に |
| コミットの結果を、どう分けて呼び出し側へ返すか。 | [コミットの結果は、コミット済み、未コミット、結果不明に分けて返し、分からない結果を成功や未実行に丸めない](./commit-outcome.md) | 必須 | 常に |
| 同時に書かれうる集約で、同時の更新をどう制御し、衝突をどう返すか。 | [同時に書かれうる集約は、一つの競合制御をすべての書き込み経路に適用し、同時の更新を失わせずに競合として返す](./concurrent-write-conflicts.md) | 必須 | `同時更新: あり` |
| 一つだけが書いてよい状態の保持者をどう決め、古い保持者の書き込みをどう拒むか。 | [正しさのための排他は自作の合意で決めず、書き込み先が単調に増える番号で古い保持者の書き込みを拒む](./fenced-exclusive-writes.md) | 必須 | `同時更新: あり` |
| 外部の状態や時刻に依存する検証結果を、どの範囲で判断の保証として使うか。 | [外部の状態や時刻に依存する検証結果は、有効範囲の内でだけ保証として使い、外では使う時点で確かめ直す](./observation-validity.md) | 必須 | 常に |
| プライマリを切り替えるレプリケーションで、確定を返した書き込みを失う幅をどう決め、二つのプライマリの書き込みをどう防ぐか。 | [プライマリを切り替えるレプリケーションでは、確定を返した書き込みを失ってよい幅を約束から決め、二つのプライマリが同時に書き込みを受けないようにする](./replicated-failover.md) | 必須 | `永続データ: 作り直せない` |
| 集約へ書き込む経路の検証を、どう揃えるか。 | [集約へ書き込むすべての経路は、同じ書き込み経路と同じ検証を通る](./single-write-path.md) | 必須 | 常に |
| 一つの業務操作の書き込みと、それに伴う記録を、いくつのコミットに分けてよいか。 | [一つの業務操作の書き込みと、それに伴う記録を一つのコミットにまとめ、コミットの前の状態を成功として返さない](./state-event-atomicity.md) | 必須 | `永続データ: 作り直せる / 作り直せない` |
| 書き込みの判断が読む導出データが事実に追いついていることを、どう確かめるか。 | [書き込みの判断が読む導出データは、事実と同じコミットで更新し、反映した事実のバージョンを確かめてから使う](./versioned-state-copy.md) | 必須 | `永続データ: 作り直せない` |
| 書き込みの可否を、どのデータを読んで判断するか。 | [書き込みの可否は、正本か、正本と一緒に更新された導出データだけで判断する](./write-decisions-on-current-facts.md) | 必須 | 常に |
| コミットの範囲と条件を、どのコンポーネントが決めるか。 | [コミットの範囲と条件は use-case が決め、domain とストアはトランザクションを扱わない](./application-owned-transactions.md) | 既定 | 常に |
| 互いに連絡が切れうる複数の場所で同じ対象の書き込みを受けるとき、衝突をどう解くか。 | [複数の場所で同じ対象を書かせるなら、衝突を時刻の後勝ちで解かず、値の意味に応じたマージか利用者への提示で解く](./multi-site-write-conflicts.md) | 既定 | `同時更新: あり` |

### 手段

- [aggregate-integrity](./aggregate-integrity.md)
  - [集約ごとに一つのファイルを置き、他の集約は識別子で指す](../../means/skeleton/core/domain.md#集約ごとに一つのファイルを置き他の集約は識別子で指す)（means/skeleton/core/domain.md）
  - [一つの集約に属さない業務の規則は、domain の純粋な関数に置き、use-case はその結果で手順を進める](../../means/skeleton/core/domain.md#一つの集約に属さない業務の規則はdomain-の純粋な関数に置きuse-case-はその結果で手順を進める)（means/skeleton/core/domain.md）
  - [同じコンテキストの集約を同時に変える業務操作はその use-case に置き、複数のコンテキストの判断を揃える調整を port、ワークフロー、composition に置かない](../../means/skeleton/core/layout.md#同じコンテキストの集約を同時に変える業務操作はその-use-case-に置き複数のコンテキストの判断を揃える調整を-portワークフローcomposition-に置かない)（means/skeleton/core/layout.md）
- [commit-outcome](./commit-outcome.md)
  - [CommitAsync の失敗は、PostgresException であることだけで未コミットにしない](../../means/csharp/connection.md#commitasync-の失敗はpostgresexception-であることだけで未コミットにしない)（means/csharp/connection.md）
  - [SQLx のコミットの失敗と制約違反を、エラーの種類だけでコミットの結果や競合に変換しない](../../means/rust/connection.md#sqlx-のコミットの失敗と制約違反をエラーの種類だけでコミットの結果や競合に変換しない)（means/rust/connection.md）
  - [コミットの範囲の抽象は application が port として宣言し、infrastructure が実装する](../../means/skeleton/core/application.md#コミットの範囲の抽象は-application-が-port-として宣言しinfrastructure-が実装する)（means/skeleton/core/application.md）
- [concurrent-write-conflicts](./concurrent-write-conflicts.md)
  - [競合は名前を付けた制約の違反と、条件付き UPDATE の影響行数 0 だけで返す](../../means/csharp/connection.md#競合は名前を付けた制約の違反と条件付き-update-の影響行数-0-だけで返す)（means/csharp/connection.md）
  - [同時の更新の衝突は、ETag と条件付きの要求で見分ける](../../means/http.md#同時の更新の衝突はetag-と条件付きの要求で見分ける)（means/http.md）
  - [集約のロックはトランザクション単位の勧告的ロックで値の昇順に取り、ロック取得後の検証は READ COMMITTED で読む](../../means/postgresql.md#集約のロックはトランザクション単位の勧告的ロックで値の昇順に取りロック取得後の検証は-read-committed-で読む)（means/postgresql.md）
  - [競合は条件付き UPDATE の影響行数と、名前を付けた制約の違反だけで判別する](../../means/postgresql.md#競合は条件付き-update-の影響行数と名前を付けた制約の違反だけで判別する)（means/postgresql.md）
  - [SQLSTATE 40001 と 40P01 はトランザクションの全体を最初から再実行する](../../means/postgresql.md#sqlstate-40001-と-40p01-はトランザクションの全体を最初から再実行する)（means/postgresql.md）
  - [SQLx のコミットの失敗と制約違反を、エラーの種類だけでコミットの結果や競合に変換しない](../../means/rust/connection.md#sqlx-のコミットの失敗と制約違反をエラーの種類だけでコミットの結果や競合に変換しない)（means/rust/connection.md）
  - [複数の主体が同時に書く状態は、core の infrastructure のストアを通じて共有のデータストアに置く](../../means/skeleton/README.md#複数の主体が同時に書く状態はcore-の-infrastructure-のストアを通じて共有のデータストアに置く)（means/skeleton/README.md）
  - [更新の操作は関心の単位で分けた部分ごとに受け、取得と対になる全項目上書きの操作を作らない](../../means/skeleton/contracts/canonical.md#更新の操作は関心の単位で分けた部分ごとに受け取得と対になる全項目上書きの操作を作らない)（means/skeleton/contracts/canonical.md）
- [state-event-atomicity](./state-event-atomicity.md)
  - [SQLx の Transaction はスコープの port の実装に閉じ込め、一つの業務操作を同じ Transaction に書く](../../means/rust/connection.md#sqlx-の-transaction-はスコープの-port-の実装に閉じ込め一つの業務操作を同じ-transaction-に書く)（means/rust/connection.md）
  - [コミットの範囲の抽象は application が port として宣言し、infrastructure が実装する](../../means/skeleton/core/application.md#コミットの範囲の抽象は-application-が-port-として宣言しinfrastructure-が実装する)（means/skeleton/core/application.md）
- [write-decisions-on-current-facts](./write-decisions-on-current-facts.md)
  - [更新と参照の use-case を分け、書き込みの判断はコミットの範囲にある正本か同じコミットで更新する導出データだけを読む](../../means/skeleton/core/application.md#更新と参照の-use-case-を分け書き込みの判断はコミットの範囲にある正本か同じコミットで更新する導出データだけを読む)（means/skeleton/core/application.md）
- [application-owned-transactions](./application-owned-transactions.md)
  - [Npgsql の型は infrastructure のスコープの実装に閉じ、use-case が AcquireRelease でスコープを開いてコミットする](../../means/csharp/connection.md#npgsql-の型は-infrastructure-のスコープの実装に閉じuse-case-が-acquirerelease-でスコープを開いてコミットする)（means/csharp/connection.md）
  - [SQLx の Transaction はスコープの port の実装に閉じ込め、一つの業務操作を同じ Transaction に書く](../../means/rust/connection.md#sqlx-の-transaction-はスコープの-port-の実装に閉じ込め一つの業務操作を同じ-transaction-に書く)（means/rust/connection.md）
  - [コミットの範囲の抽象は application が port として宣言し、infrastructure が実装する](../../means/skeleton/core/application.md#コミットの範囲の抽象は-application-が-port-として宣言しinfrastructure-が実装する)（means/skeleton/core/application.md）
  - [ストアはレコードの型と domain との間のマッピングを担い、use-case が制御するコミットの中で書き込む](../../means/skeleton/core/infrastructure.md#ストアはレコードの型と-domain-との間のマッピングを担いuse-case-が制御するコミットの中で書き込む)（means/skeleton/core/infrastructure.md）

<!-- generated:end -->
