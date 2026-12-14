# tenancy

tenancy は、互いのデータを見てはならない顧客（tenant）を、配備、データ、計算のどの単位で分けるか、tenant をどう識別して読み書きに含めるか、tenant を受け入れてから外すまでをどう扱うかを決める規範の群である。
前提は `tenant: 複数` である。

tenant の中の誰に何を許すかは [authorization](../authorization/README.md)、tenant を含む関係の形は [persistence](../persistence/README.md) の [tenant-scoped-rows](../persistence/tenant-scoped-rows.md)、配備の単位の切り方は [architecture](../architecture/README.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [tenant は検証した資格情報から作り、全ての読み書きと非同期の仕事に含める](./tenant-isolation.md) | 必須 | `tenant: 複数` で、tenant が一つの配備かデータストアを共有する系。 |
| [tenant を分ける単位は、層ごとに分離の要求と費用で選び、選んだ形を tenant ごとに記録する](./tenancy-model.md) | 既定 | `tenant: 複数` の系。 |
| [tenant の受け入れ、停止、退去は、手作業でなく製品の操作として作る](./tenant-lifecycle.md) | 既定 | `tenant: 複数` で、tenant が契約で増減する系（複数の顧客に提供する SaaS など）。 |

### 手段

- [tenant-isolation](./tenant-isolation.md)
  - [tenant は問い合わせの引数として受け、すべての SQL の条件と一意制約に含める](../../languages/csharp/connection.md#tenant-は問い合わせの引数として受けすべての-sql-の条件と一意制約に含める)（languages/csharp/connection.md）
  - [tenant は repository の引数で受け、すべての query! の条件に含める](../../languages/rust/connection.md#tenant-は-repository-の引数で受けすべての-query-の条件に含める)（languages/rust/connection.md）
  - [tenant の行を持つ関係は、tenant を含む一意制約と複合外部キーで、他の tenant の行との衝突と参照を拒む](../persistence/tenant-scoped-rows.md)（norms/persistence/tenant-scoped-rows.md）
  - [顧客ごとに配備を分けて tenant を分けるなら、一つの配備に一つの顧客のシステムとデータストアを立てる](../../structure/deploy/layout.md#顧客ごとに配備を分けて-tenant-を分けるなら一つの配備に一つの顧客のシステムとデータストアを立てる)（structure/deploy/layout.md）
  - [非同期の仕事は、投入した要求で検証した tenant を payload に運び、実行時に別の値から決めない](../../structure/surfaces/worker/layout.md#非同期の仕事は投入した要求で検証した-tenant-を-payload-に運び実行時に別の値から決めない)（structure/surfaces/worker/layout.md）

<!-- generated:end -->
