# tenancy

tenancy は、互いのデータを見てはならない顧客（テナント）を、デプロイ、データ、計算のどの単位で分けるか、テナントをどう識別して読み書きに含めるか、テナントを受け入れてから外すまでをどう扱うかを決める規範のグループである。
テナントの行を持つテーブルは、テナントを含む一意制約と複合外部キーで他のテナントの行との衝突と参照を拒む（[tenant-scoped-rows](./tenant-scoped-rows.md)）。
前提は `テナント: 複数` である。

テナントの中の誰に何を許すかは [authorization](../authorization/README.md)、テーブルの形の一般の規範は [persistence](../persistence/README.md)、デプロイの単位の切り方は [architecture](../../principles/architecture/README.md) が扱う。

- 対象: 顧客の単位の分け方、識別、受け入れから外すまで
- 前提: `テナント: 複数`

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [テナントは検証した資格情報から決め、全ての読み書きと非同期のジョブに含める](./tenant-isolation.md) | 必須 | `テナント: 複数` で、テナントが一つのデプロイかデータストアを共有するシステム。 |
| [テナントを分ける単位は、層ごとに分離の要求とコストで選び、選んだ形をテナントごとに記録する](./tenancy-model.md) | 既定 | `テナント: 複数` のシステム。 |
| [テナントのオンボーディング、停止、オフボーディングは、手作業でなく製品の操作として作る](./tenant-lifecycle.md) | 既定 | `テナント: 複数` で、テナントが契約で増減するシステム（複数の顧客に提供する SaaS など）。 |
| [テナントの行を持つテーブルは、テナントを含む一意制約と複合外部キーで、他のテナントの行との衝突と参照を拒む](./tenant-scoped-rows.md) | 既定 | `テナント: 複数`。 |

### 手段

- [tenant-isolation](./tenant-isolation.md)
  - [テナントの行を持つテーブルは、テナントを含む一意制約と複合外部キーで、他のテナントの行との衝突と参照を拒む](./tenant-scoped-rows.md)（concerns/tenancy/tenant-scoped-rows.md）
  - [テナントは問い合わせの引数として受け、すべての SQL の条件と一意制約に含める](../../means/csharp/connection.md#テナントは問い合わせの引数として受けすべての-sql-の条件と一意制約に含める)（means/csharp/connection.md）
  - [テナントはリポジトリの引数で受け、すべての `query!` の条件に含める](../../means/rust/connection.md#テナントはリポジトリの引数で受けすべての-query-の条件に含める)（means/rust/connection.md）
  - [顧客ごとにデプロイを分けてテナントを分けるなら、一つのデプロイに一つの顧客のシステムとデータストアを立てる](../../means/skeleton/deploy/layout.md#顧客ごとにデプロイを分けてテナントを分けるなら一つのデプロイに一つの顧客のシステムとデータストアを立てる)（means/skeleton/deploy/layout.md）
  - [非同期のジョブは、投入時のリクエストで検証したテナントをペイロードで運び、実行時に別の値から決めない](../../means/skeleton/surfaces/worker/layout.md#非同期のジョブは投入時のリクエストで検証したテナントをペイロードで運び実行時に別の値から決めない)（means/skeleton/surfaces/worker/layout.md）
- [tenant-scoped-rows](./tenant-scoped-rows.md)
  - [テナントの行を持つテーブルは、一意制約と外部キーにテナントの列を含める](../../means/postgresql.md#テナントの行を持つテーブルは一意制約と外部キーにテナントの列を含める)（means/postgresql.md）

<!-- generated:end -->
