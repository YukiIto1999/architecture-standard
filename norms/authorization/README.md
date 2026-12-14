# authorization

authorization は、認証主体と資格情報のスコープに対して、操作と対象へのアクセスを誰に許し、どこで判定するかを決める規範の群である。
[security](../security/README.md) の下位にあり、既定の拒否と tenant の分離はここに置く。

主体の特定は [authentication](../authentication/README.md) が持つ。
拒否のうち、説明責任のために記録が要るものは [audit-trail](../audit-trail/README.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [業務の不変条件を、認可のポリシーだけに置かない](./business-rule-separation.md) | 必須 | `権限の差: あり` の系で、主体の識別子を参照する業務の規則（自己承認の禁止、担当者だけが完了できる遷移など）を要件に持つもの。 |
| [判定できない要求と、保護の定めのない入口は拒否する](./default-deny.md) | 必須 | `到達範囲: 組織のネットワーク / インターネット` か `呼び出し元: 別のプロセスか計算機がある` の系で、保護する操作を持つもの。 |
| [認可は保護対象に触れる前に、操作と個々の対象の両方で評価する](./evaluate-at-entry.md) | 必須 | `権限の差: あり` か `tenant: 複数` か、資格情報にスコープがある系。 |
| [一覧と検索は、許された行だけを問い合わせの条件で絞る](./filter-collections.md) | 必須 | `権限の差: あり` か `tenant: 複数` の系で、主体ごとに見える行が異なる一覧と検索（tenant、所有者、共有の関係）。 |
| [拒否の応答に、内部の情報と対象の存在を漏らさない](./opaque-denial.md) | 必須 | `到達範囲: 組織のネットワーク / インターネット` か `外の利用側: いる` の系で、認可の拒否を返すもの。 |
| [tenant は検証した資格情報から作り、全ての読み書きと非同期の仕事に含める](./tenant-isolation.md) | 必須 | `tenant: 複数` で、tenant が一つの配備かデータストアを共有する系。 |
| [認可は入口ごとの宣言として表し、保護入口で強制する](./declarative-access-guards.md) | 既定 | `権限の差: あり` の系で、公開する入口か呼び出し元の種類が複数あるもの。 |

### 手段

- [default-deny](./default-deny.md)
  - [認証を認可の前に置き、宣言のない endpoint を FallbackPolicy で拒否する](../../languages/csharp/publication.md#認証を認可の前に置き宣言のない-endpoint-を-fallbackpolicy-で拒否する)（languages/csharp/publication.md）
  - [認可は入口ごとの宣言として表し、保護入口で強制する](./declarative-access-guards.md)（norms/authorization/declarative-access-guards.md）
  - [認証のプロトコルの入口は、業務の操作でない匿名の入口として routes に宣言する](../../structure/surfaces/server/layout.md#認証のプロトコルの入口は業務の操作でない匿名の入口として-routes-に宣言する)（structure/surfaces/server/layout.md）
  - [即時に効かせる取り消しは、関係の削除を engine へ書き終えてから完了を返し、保護する操作を HIGHER_CONSISTENCY で確かめる](../../tools/platforms/openfga.md#即時に効かせる取り消しは関係の削除を-engine-へ書き終えてから完了を返し保護する操作を-higher_consistency-で確かめる)（tools/platforms/openfga.md）
- [evaluate-at-entry](./evaluate-at-entry.md)
  - [認証を認可の前に置き、宣言のない endpoint を FallbackPolicy で拒否する](../../languages/csharp/publication.md#認証を認可の前に置き宣言のない-endpoint-を-fallbackpolicy-で拒否する)（languages/csharp/publication.md）
  - [Chromium の拡張の認証は、配布物に secret を持たず、認可コードと PKCE と redirect の照合で受ける](../../languages/typescript/publication.md#chromium-の拡張の認証は配布物に-secret-を持たず認可コードと-pkce-と-redirect-の照合で受ける)（languages/typescript/publication.md）
  - [認可は入口ごとの宣言として表し、保護入口で強制する](./declarative-access-guards.md)（norms/authorization/declarative-access-guards.md）
  - [cursor は続きの位置だけを表し、続きの要求も同じ認可を通す](../../structure/contracts/canonical.md#cursor-は続きの位置だけを表し続きの要求も同じ認可を通す)（structure/contracts/canonical.md）
  - [入口の横断の処理は reverse proxy か gateway の宣言に置いて業務の判断を持たせず、サービスメッシュは各サービスで揃えきれなくなるまで置かない](../../structure/deploy/layout.md#入口の横断の処理は-reverse-proxy-か-gateway-の宣言に置いて業務の判断を持たせずサービスメッシュは各サービスで揃えきれなくなるまで置かない)（structure/deploy/layout.md）
  - [認可は公開入口で強制する](../../structure/skeleton.md#認可は公開入口で強制する)（structure/skeleton.md）
  - [viewer は client で描画し、初回の表示か検索の索引が要件になったときだけ server で描画する](../../structure/surfaces/viewer/layout.md#viewer-は-client-で描画し初回の表示か検索の索引が要件になったときだけ-server-で描画する)（structure/surfaces/viewer/layout.md）
  - [即時に効かせる取り消しは、関係の削除を engine へ書き終えてから完了を返し、保護する操作を HIGHER_CONSISTENCY で確かめる](../../tools/platforms/openfga.md#即時に効かせる取り消しは関係の削除を-engine-へ書き終えてから完了を返し保護する操作を-higher_consistency-で確かめる)（tools/platforms/openfga.md）
- [filter-collections](./filter-collections.md)
  - [一覧は許された識別子を問い合わせの条件へ渡すか、関係を問い合わせの側に写して絞る](../../tools/platforms/openfga.md#一覧は許された識別子を問い合わせの条件へ渡すか関係を問い合わせの側に写して絞る)（tools/platforms/openfga.md）
- [tenant-isolation](./tenant-isolation.md)
  - [tenant は問い合わせの引数として受け、すべての SQL の条件と一意制約に含める](../../languages/csharp/connection.md#tenant-は問い合わせの引数として受けすべての-sql-の条件と一意制約に含める)（languages/csharp/connection.md）
  - [tenant は repository の引数で受け、すべての query! の条件に含める](../../languages/rust/connection.md#tenant-は-repository-の引数で受けすべての-query-の条件に含める)（languages/rust/connection.md）
  - [tenant の行を持つ関係は、tenant を含む一意制約と複合外部キーで、他の tenant の行との衝突と参照を拒む](../persistence/tenant-scoped-rows.md)（norms/persistence/tenant-scoped-rows.md）
  - [顧客ごとに配備を分けて tenant を分けるなら、一つの配備に一つの顧客のシステムとデータストアを立てる](../../structure/deploy/layout.md#顧客ごとに配備を分けて-tenant-を分けるなら一つの配備に一つの顧客のシステムとデータストアを立てる)（structure/deploy/layout.md）
  - [非同期の仕事は、投入した要求で検証した tenant を payload に運び、実行時に別の値から決めない](../../structure/surfaces/worker/layout.md#非同期の仕事は投入した要求で検証した-tenant-を-payload-に運び実行時に別の値から決めない)（structure/surfaces/worker/layout.md）
- [declarative-access-guards](./declarative-access-guards.md)
  - [axum は認証の middleware で主体を特定し、handler は認証主体と生成 DTO を保護を適用する入口へ渡す](../../languages/rust/publication.md#axum-は認証の-middleware-で主体を特定しhandler-は認証主体と生成-dto-を保護を適用する入口へ渡す)（languages/rust/publication.md）
  - [保護を宣言した操作は、宣言を適用する入口だけを surface と host へ渡す](../../structure/contracts/adapters.md#保護を宣言した操作は宣言を適用する入口だけを-surface-と-host-へ渡す)（structure/contracts/adapters.md）
  - [公開入力の構築は受け取った項目を domain の検証付きの constructor へ通し、保護の適用点を公開入口に持つ](../../structure/core/application.md#公開入力の構築は受け取った項目を-domain-の検証付きの-constructor-へ通し保護の適用点を公開入口に持つ)（structure/core/application.md）
  - [認可は公開入口で強制する](../../structure/skeleton.md#認可は公開入口で強制する)（structure/skeleton.md）

<!-- generated:end -->
