# authentication

authentication は、信頼境界で資格情報を検証して要求している主体（認証主体）を特定し、セッションをどう持つかを決める規範の群である。認証を identity provider に任せるか、自前で持つならパスワード、推測の上限、多要素、回復をどう扱うか、配る系の最初の管理者をどう確立するか、サービス間の呼び出し元をどう特定するかも、ここで決める。
[security](../security/README.md) の下位にある。

主体に操作と対象を許すかは [authorization](../authorization/README.md)、資格情報の保管と寿命は [secrets](../secrets/README.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [アカウントの回復は認証と同じ強さで確かめ、回復したことを本人へ知らせる](./account-recovery.md) | 必須 | `利用者: 限られた組織の人 / 不特定` の系で、利用者の認証を自前で持つもの。 |
| [ブラウザのセッションは推測できない cookie で持ち、状態の変更は偽造を拒む](./browser-session.md) | 必須 | サーバーが配るページ（Web の frontend）の利用者を、サーバーが認証する系。 |
| [資格情報は信頼境界ごとに一箇所で検証してから主体を特定する](./credential-to-subject.md) | 必須 | 資格情報を受け取る系（HTTP の要求、CLI が受け取る token、worker が受け取るメッセージの署名など）。 |
| [推測できる値の失敗はアカウントの認証器ごとに数えて上限でその認証器を止め、上限の手前は遅延と追加の確認で抑える](./guessing-limits.md) | 必須 | `利用者: 限られた組織の人 / 不特定` の系で、推測できる値（パスワード、一度だけの符号、回復の符号）を自前で検証するもの。 |
| [identity provider での logout の後にセッションが使える期間を限る](./idp-logout-bounds-session.md) | 必須 | OIDC のクライアントが自分のセッションを持つ系。 |
| [配る系は、どの配置でも同じ初期の資格情報で認証できる状態を作らず、最初の管理者を配置ごとに確立する](./no-shared-initial-credentials.md) | 必須 | `成果物の流通: 主体の外へ配る` の系で、配置した先で利用者か機械を認証する入口を持つもの。 |
| [OIDC のクライアントは、認可コードと PKCE で token を得て ID Token を検証し、使う token だけを持つ](./oidc-client.md) | 必須 | OIDC か OAuth 2.0 のクライアントになる系。 |
| [パスワードは長さの下限と漏洩した値の照合で受け、文字種の規則と定期の変更を課さない](./password-rules.md) | 必須 | `利用者: 限られた組織の人 / 不特定` の系で、利用者のパスワードを自前で検証するもの。 |
| [要求から受け取るリダイレクトの先は、同じ origin の相対パスか許す先の一覧に限る](./redirect-destinations.md) | 必須 | `到達範囲: 組織のネットワーク / インターネット` の系で、リダイレクトの先を要求（query、本文、cookie、ヘッダー）から受け取るもの。 |
| [セッションには無操作の期限と絶対の期限を置き、長さは操作の影響と端末の共有で決める](./session-lifetime.md) | 必須 | `利用者: 限られた組織の人 / 不特定` の系で、認証の後に利用者のセッション（cookie のセッション、refresh token の連なり）を持つもの。 |
| [利用者の認証は identity provider に任せ、自前で持つなら資格情報の全寿命を引き受ける](./delegate-authentication.md) | 既定 | `利用者: 限られた組織の人 / 不特定` の系で、利用者を認証するもの。 |
| [多要素の認証を提供し、権限の大きい利用者にはフィッシングに耐える要素を求める](./multi-factor.md) | 既定 | `利用者: 限られた組織の人 / 不特定` の系で、利用者の認証を自前で持つもの。 |
| [悪用されると影響の大きい操作の直前に、本人であることを確かめ直す](./reconfirm-high-impact-operations.md) | 既定 | `利用者: 限られた組織の人 / 不特定` か `到達範囲: 組織のネットワーク / インターネット` の系で、認証済みのセッションが上のような操作を受け付けるもの。 |
| [業務の処理へは認証の型でなく、操作に要る業務の識別子を渡す](./subject-as-business-input.md) | 既定 | 資格情報を受け取る系で、業務の処理を認証と別の部品に置くもの。 |
| [サービス間の呼び出しは、基盤が発行する短命の workload の識別子で呼び出し元を特定する](./workload-identity.md) | 既定 | `呼び出し元: 別のプロセスか計算機がある` の系で、複数のサービス、ジョブ、プロセスがネットワーク越しに互いを呼ぶもの。 |

### 手段

- [browser-session](./browser-session.md)
  - [BFF は SessionStore の ITicketStore に token を置き、cookie にはセッションの識別子だけを載せる](../../languages/csharp/publication.md#bff-は-sessionstore-の-iticketstore-に-token-を置きcookie-にはセッションの識別子だけを載せる)（languages/csharp/publication.md）
  - [tower-sessions は cookie の属性を builder で明示し、absolute の期限と失効を自前で補う](../../languages/rust/publication.md#tower-sessions-は-cookie-の属性を-builder-で明示しabsolute-の期限と失効を自前で補う)（languages/rust/publication.md）
  - [Web BFF の frontend は認証の token を受け取らず、セッション cookie と CSRF のヘッダーで呼ぶ](../../languages/typescript/connection.md#web-bff-の-frontend-は認証の-token-を受け取らずセッション-cookie-と-csrf-のヘッダーで呼ぶ)（languages/typescript/connection.md）
  - [server が配るページの利用者を認証するなら、server に token を持つ BFF を置く](../../structure/skeleton.md#server-が配るページの利用者を認証するならserver-に-token-を持つ-bff-を置く)（structure/skeleton.md）
  - [BFF は token を server 側に置き、token broker は代理で API を呼ぶときだけ置く](../../structure/surfaces/server/layout.md#bff-は-token-を-server-側に置きtoken-broker-は代理で-api-を呼ぶときだけ置く)（structure/surfaces/server/layout.md）
- [credential-to-subject](./credential-to-subject.md)
  - [認証の middleware が ClaimsPrincipal から業務の識別子を一度だけ作り、route は識別子だけを adapter へ渡す](../../languages/csharp/publication.md#認証の-middleware-が-claimsprincipal-から業務の識別子を一度だけ作りroute-は識別子だけを-adapter-へ渡す)（languages/csharp/publication.md）
  - [axum は認証の middleware で主体を特定し、handler は認証主体と生成 DTO を保護を適用する入口へ渡す](../../languages/rust/publication.md#axum-は認証の-middleware-で主体を特定しhandler-は認証主体と生成-dto-を保護を適用する入口へ渡す)（languages/rust/publication.md）
  - [Tauri の IPC のコマンドは、認証主体と資格情報を引数に取らない](../../languages/rust/publication.md#tauri-の-ipc-のコマンドは認証主体と資格情報を引数に取らない)（languages/rust/publication.md）
  - [起動主体の資格情報は、console が触れるデータの持ち主によって検証の場所を決める](../../structure/surfaces/console/layout.md#起動主体の資格情報はconsole-が触れるデータの持ち主によって検証の場所を決める)（structure/surfaces/console/layout.md）
  - [host の信頼するコードでない側から届く要求は、同じプロセスでも composition の認証の境界と生成した dispatch の検証を通す](../../structure/surfaces/embedded/layout.md#host-の信頼するコードでない側から届く要求は同じプロセスでも-composition-の認証の境界と生成した-dispatch-の検証を通す)（structure/surfaces/embedded/layout.md）
  - [セッション cookie と access token は、authentication の一つの境界で検証する](../../structure/surfaces/server/layout.md#セッション-cookie-と-access-token-はauthentication-の一つの境界で検証する)（structure/surfaces/server/layout.md）
  - [組み立てと起動](../../structure/surfaces/worker/layout.md#組み立てと起動)（structure/surfaces/worker/layout.md）
- [idp-logout-bounds-session](./idp-logout-bounds-session.md)
  - [back-channel logout token は jsonwebtoken で検証し、Validation が見ない claim は claim の型で要求する](../../languages/rust/publication.md#back-channel-logout-token-は-jsonwebtoken-で検証しvalidation-が見ない-claim-は-claim-の型で要求する)（languages/rust/publication.md）
  - [BFF は token を server 側に置き、token broker は代理で API を呼ぶときだけ置く](../../structure/surfaces/server/layout.md#bff-は-token-を-server-側に置きtoken-broker-は代理で-api-を呼ぶときだけ置く)（structure/surfaces/server/layout.md）
- [oidc-client](./oidc-client.md)
  - [BFF は SessionStore の ITicketStore に token を置き、cookie にはセッションの識別子だけを載せる](../../languages/csharp/publication.md#bff-は-sessionstore-の-iticketstore-に-token-を置きcookie-にはセッションの識別子だけを載せる)（languages/csharp/publication.md）
  - [Chromium の拡張の認証は、配布物に secret を持たず、認可コードと PKCE と redirect の照合で受ける](../../languages/typescript/publication.md#chromium-の拡張の認証は配布物に-secret-を持たず認可コードと-pkce-と-redirect-の照合で受ける)（languages/typescript/publication.md）
  - [BFF は token を server 側に置き、token broker は代理で API を呼ぶときだけ置く](../../structure/surfaces/server/layout.md#bff-は-token-を-server-側に置きtoken-broker-は代理で-api-を呼ぶときだけ置く)（structure/surfaces/server/layout.md）
  - [認証のプロトコルの入口は、業務の操作でない匿名の入口として routes に宣言する](../../structure/surfaces/server/layout.md#認証のプロトコルの入口は業務の操作でない匿名の入口として-routes-に宣言する)（structure/surfaces/server/layout.md）
- [session-lifetime](./session-lifetime.md)
  - [tower-sessions は cookie の属性を builder で明示し、absolute の期限と失効を自前で補う](../../languages/rust/publication.md#tower-sessions-は-cookie-の属性を-builder-で明示しabsolute-の期限と失効を自前で補う)（languages/rust/publication.md）
- [reconfirm-high-impact-operations](./reconfirm-high-impact-operations.md)
  - [影響の大きい操作は、auth_time を見る認可の policy で守り、古ければ MaxAge か Prompt で再認証させる](../../languages/csharp/publication.md#影響の大きい操作はauth_time-を見る認可の-policy-で守り古ければ-maxage-か-prompt-で再認証させる)（languages/csharp/publication.md）
  - [確かめ直す操作は保護の宣言に印を付け、セッションに保存した認証時刻を middleware で照らす](../../languages/rust/publication.md#確かめ直す操作は保護の宣言に印を付けセッションに保存した認証時刻を-middleware-で照らす)（languages/rust/publication.md）
  - [影響の大きい操作は、認可の宣言と同じ場所で確かめ直しを印し、認証の時刻で確かめる](../../structure/surfaces/server/layout.md#影響の大きい操作は認可の宣言と同じ場所で確かめ直しを印し認証の時刻で確かめる)（structure/surfaces/server/layout.md）
- [subject-as-business-input](./subject-as-business-input.md)
  - [認証の middleware が ClaimsPrincipal から業務の識別子を一度だけ作り、route は識別子だけを adapter へ渡す](../../languages/csharp/publication.md#認証の-middleware-が-claimsprincipal-から業務の識別子を一度だけ作りroute-は識別子だけを-adapter-へ渡す)（languages/csharp/publication.md）
  - [axum は認証の middleware で主体を特定し、handler は認証主体と生成 DTO を保護を適用する入口へ渡す](../../languages/rust/publication.md#axum-は認証の-middleware-で主体を特定しhandler-は認証主体と生成-dto-を保護を適用する入口へ渡す)（languages/rust/publication.md）
  - [Tauri の IPC のコマンドは、認証主体と資格情報を引数に取らない](../../languages/rust/publication.md#tauri-の-ipc-のコマンドは認証主体と資格情報を引数に取らない)（languages/rust/publication.md）
  - [保護を宣言した操作は、宣言を適用する入口だけを surface と host へ渡す](../../structure/contracts/adapters.md#保護を宣言した操作は宣言を適用する入口だけを-surface-と-host-へ渡す)（structure/contracts/adapters.md）
  - [認証の型は core の外で業務の識別子へ写し、core の公開面には業務の識別子だけを渡す](../../structure/core/layout.md#認証の型は-core-の外で業務の識別子へ写しcore-の公開面には業務の識別子だけを渡す)（structure/core/layout.md）

<!-- generated:end -->
