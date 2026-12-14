# persistence

persistence は、保存の形（関係、制約、キー、問い合わせの数、物理の最適化）をどう決めるかの規範の群で、[facts](../facts/README.md) の判断を関係データベースの形に詳細化する。
関係の意図はデータ層が拒める形にし、消すべき値を残さない分け方にする。
データを分ける語（リソース、業務事実、可変属性、定義、期間、控え）は facts が定める。

一つのコミットに何を含め、書き込みの経路をどう閉じるかは [consistency](../consistency/README.md)、稼働中の構造の切替は [migration](../migration/README.md)、短命な控えは [caching](../caching/README.md)、個人情報の保持と消去の契約は [privacy](../privacy/README.md)、tenant の分離は [tenant-isolation](../authorization/tenant-isolation.md) が持つ。
データストアの採用とその製品での実現は [tools/platforms/postgresql](../../tools/platforms/postgresql.md) と [tools/platforms/valkey](../../tools/platforms/valkey.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [一つの読み取りとコミットの問い合わせ数を件数によらない上限に収め、関連する値はまとめて読む](./bounded-query-count.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |
| [定義は移行だけが変え、業務の書き込みには参照させるだけにする](./definitions-by-migration.md) | 既定 | `永続データ: 作り直せない`。 |
| [外部キーと判定の索引は設計の時点で置き、論理設計を崩す物理の最適化は計測した箇所にだけ入れる](./measured-physical-optimization.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |
| [書き込みの振る舞いはアプリケーションに置き、データストアには宣言だけを置く](./no-datastore-procedures.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |
| [可変属性は変更、保持、消去の単位ごとに関係へ分け、業務事実の行には正本を指す識別子だけを持たせる](./normalization.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |
| [関係の意図は制約で表し、制約で表せない不変条件だけを書き込みの経路で守る](./relational-constraints.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |
| [リソースの単位と同一性を業務の言葉で決めてから、生成した後に変えないキーを置く](./resource-identity.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |
| [tenant の行を持つ関係は、tenant を含む一意制約と複合外部キーで、他の tenant の行との衝突と参照を拒む](./tenant-scoped-rows.md) | 既定 | `tenant: 複数`。 |

### 手段

- [tenant-scoped-rows](./tenant-scoped-rows.md)
  - [tenant の行を持つ関係は、一意制約と外部キーに tenant の列を含める](../../tools/platforms/postgresql.md#tenant-の行を持つ関係は一意制約と外部キーに-tenant-の列を含める)（tools/platforms/postgresql.md）

<!-- generated:end -->
