# persistence

persistence は、保存の形をどう決めるかの規範の群である。
関係データベースでは、キー、制約、欠けた値、文字列の比べ方、問い合わせの数、物理の最適化と分割を、ファイルでは、内容の置き換えと複数の書き手の排他を扱い、どのデータストアの製品をいくつ持つかもここで決める。
[facts](../facts/README.md) の判断を保存の形に詳細化し、関係の意図はデータ層が拒める形にし、消すべき値を残さない分け方にする。
データを分ける語（リソース、業務事実、可変属性、定義、期間、控え）は facts が定める。

一つのコミットに何を含め、書き込みの経路をどう閉じるかは [consistency](../consistency/README.md)、稼働中の構造の切替は [migration](../migration/README.md)、短命な控えは [caching](../caching/README.md)、個人情報の保持と消去の契約は [privacy](../privacy/README.md)、tenant の分離は [tenant-isolation](../authorization/tenant-isolation.md) が持つ。
データストアの採用とその製品での実現は [tools/platforms/postgresql](../../tools/platforms/postgresql.md) と [tools/platforms/valkey](../../tools/platforms/valkey.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [ファイルの内容を置き換えるときは、同じファイルシステムの一時ファイルへ書いて永続化してから、名前の置き換えで差し替える](./atomic-file-replacement.md) | 必須 | 系が、状態をファイルに置いて書き換える。 |
| [複数のプロセスが同じファイルを書きうるなら、書き手を一つのプロセスに集めるか、すべての書き手が同じ種類のロックを置き換えをまたいで残るファイルに取る](./shared-file-locking.md) | 必須 | 系の複数のプロセスが、同じファイルを書きうる。 |
| [一つの読み取りとコミットの問い合わせ数を件数によらない上限に収め、関連する値はまとめて読む](./bounded-query-count.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |
| [定義は移行だけが変え、業務の書き込みには参照させるだけにする](./definitions-by-migration.md) | 既定 | `永続データ: 作り直せない`。 |
| [外部キーと判定の索引は設計の時点で置き、論理設計を崩す物理の最適化は計測した箇所にだけ入れる](./measured-physical-optimization.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |
| [書き込みの振る舞いはアプリケーションに置き、データストアには宣言だけを置く](./no-datastore-procedures.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |
| [可変属性は変更、保持、消去の単位ごとに関係へ分け、業務事実の行には正本を指す識別子だけを持たせる](./normalization.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |
| [NULL を許す列は「値が無い」の一つの意味にだけ使い、無い理由を区別するなら理由を値か行の有無で持つ](./null-meaning.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |
| [正本のデータストアと共有する一時データの store は役割ごとに一つの製品にし、用途ごとに製品を足さない](./one-datastore-per-role.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |
| [データの分割は計測で一つの置き場の限界を示してから入れ、分割キーは主な問い合わせと一つのコミットが一つの区画に閉じる値から選ぶ](./partition-key-choice.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |
| [関係の意図は制約で表し、制約で表せない不変条件だけを書き込みの経路で守る](./relational-constraints.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |
| [リソースの単位と同一性を業務の言葉で決めてから、生成した後に変えないキーを置く](./resource-identity.md) | 既定 | `永続データ: 作り直せる / 作り直せない`。 |
| [文字列の同一と並びの規則は、比べる目的ごとに決め、保存先と比べるコードで同じ規則にする](./string-equality.md) | 既定 | 系が、文字列を識別子の一意、検索、並び、ファイルの名前に使う。 |
| [tenant の行を持つ関係は、tenant を含む一意制約と複合外部キーで、他の tenant の行との衝突と参照を拒む](./tenant-scoped-rows.md) | 既定 | `tenant: 複数`。 |

### 手段

- [partition-key-choice](./partition-key-choice.md)
  - [分割の表で一意を守る値は、分割キーの列をすべて含める](../../tools/platforms/postgresql.md#分割の表で一意を守る値は分割キーの列をすべて含める)（tools/platforms/postgresql.md）
- [resource-identity](./resource-identity.md)
  - [代理キーは identity の列で採番し、外に見せるか外で採番するキーは uuidv7() を既定値にし、作成の時刻を隠す対象には別の乱数の公開の識別子を置く](../../tools/platforms/postgresql.md#代理キーは-identity-の列で採番し外に見せるか外で採番するキーは-uuidv7-を既定値にし作成の時刻を隠す対象には別の乱数の公開の識別子を置く)（tools/platforms/postgresql.md）
- [tenant-scoped-rows](./tenant-scoped-rows.md)
  - [tenant の行を持つ関係は、一意制約と外部キーに tenant の列を含める](../../tools/platforms/postgresql.md#tenant-の行を持つ関係は一意制約と外部キーに-tenant-の列を含める)（tools/platforms/postgresql.md）

<!-- generated:end -->
