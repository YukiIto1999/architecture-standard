# authentication

authentication は、要求の主体（利用者、ワークロード、送信元）をどう確かめ、確かめた結果をどれだけ保つかを決める規範のグループである。信頼境界で資格情報を検証して要求している主体（認証主体）を特定し、セッションをどう管理するかを扱う。認証を ID プロバイダーに任せるか、自前で実装するならパスワード、推測の上限、多要素、回復をどう扱うか、配布するシステムの最初の管理者をどう確立するか、サービス間の呼び出し元と Webhook の送信元をどう確かめるかも、ここで決める。

主体に操作と対象を許可するかは [authorization](../authorization/README.md)、資格情報の保管と寿命は [secrets](../secrets/README.md)、守る資産と想定する攻撃者は [threats](../threats/README.md) が扱う。

- 対象: 要求の主体の確かめ方と、確かめた結果の保ち方
- 前提: `利用者: 特定の人 / 不特定多数` か `呼び出し元: 別プロセスか別マシン`

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [アカウントの回復は認証と同じ強さで確かめ、回復したことを本人へ知らせる](./account-recovery.md) | 必須 | `利用者: 特定の人 / 不特定多数` のシステムで、利用者の認証を自前で実装するもの。 |
| [Webhook は、送信元、改ざん、再送を受信側が確認できる署名を付けて送り、受信時は本文を解釈する前に署名を検証する](./authenticated-webhooks.md) | 必須 | Webhook（外部の宛先へ送る、通知のための HTTP リクエスト）を送信または受信するシステム。 |
| [ブラウザのセッションは推測できない Cookie で管理し、状態の変更では偽造された要求を拒む](./browser-session.md) | 必須 | サーバーが配信するページ（Web のフロントエンド）の利用者を、サーバーが認証するシステム。 |
| [資格情報は信頼境界ごとに一箇所で検証してから主体を特定する](./credential-to-subject.md) | 必須 | 資格情報を受け取るシステム（HTTP の要求、CLI が受け取るトークン、ワーカーが受け取るメッセージの署名など）。 |
| [推測できる値の失敗はアカウントの認証器ごとに数えて上限でその認証器を止め、上限の手前は遅延と追加の確認で抑える](./guessing-limits.md) | 必須 | `利用者: 特定の人 / 不特定多数` のシステムで、推測できる値（パスワード、ワンタイムコード、回復コード）を自前で検証するもの。 |
| [ID プロバイダーでのログアウトの後にセッションが使える期間を限る](./idp-logout-bounds-session.md) | 必須 | OIDC のクライアントが自分のセッションを持つシステム。 |
| [配るシステムは、どの配置でも同じ初期の資格情報で認証できる状態を作らず、最初の管理者を配置ごとに確立する](./no-shared-initial-credentials.md) | 必須 | `配布: する` のシステムで、配置した先で利用者か機械を認証するエンドポイントを持つもの。 |
| [OIDC のクライアントは、認可コードと PKCE でトークンを得て ID Token を検証し、使うトークンだけを保持する](./oidc-client.md) | 必須 | OIDC か OAuth 2.0 のクライアントになるシステム。 |
| [パスワードは長さの下限と漏えいした値の照合で受け、文字種の規則と定期の変更を課さない](./password-rules.md) | 必須 | `利用者: 特定の人 / 不特定多数` のシステムで、利用者のパスワードを自前で検証するもの。 |
| [セッションには無操作タイムアウトと絶対的な期限を設け、長さは操作の影響と端末の共有の有無で決める](./session-lifetime.md) | 必須 | `利用者: 特定の人 / 不特定多数` のシステムで、認証の後に利用者のセッション（Cookie のセッション、リフレッシュトークンの連鎖）を保持するもの。 |
| [利用者の認証は ID プロバイダーに任せ、自前で持つなら資格情報のライフサイクル全体を引き受ける](./delegate-authentication.md) | 既定 | `利用者: 特定の人 / 不特定多数` のシステムで、利用者を認証するもの。 |
| [多要素の認証を提供し、権限の大きい利用者にはフィッシングに耐える要素を求める](./multi-factor.md) | 既定 | `利用者: 特定の人 / 不特定多数` のシステムで、利用者の認証を自前で持つもの。 |
| [悪用されると影響の大きい操作の直前に、本人であることを確かめ直す](./reconfirm-high-impact-operations.md) | 既定 | `利用者: 特定の人 / 不特定多数` か `アクセス元: 組織内ネットワーク / インターネット` のシステムで、認証済みのセッションが上のような操作を受け付けるもの。 |
| [業務の処理へは認証の型でなく、操作に要る業務の識別子を渡す](./subject-as-business-input.md) | 既定 | 資格情報を受け取るシステムで、業務の処理を認証とは別のコンポーネントに置くもの。 |
| [サービス間の呼び出しでは、基盤が発行する短命のワークロードの識別子で呼び出し元を特定する](./workload-identity.md) | 既定 | `呼び出し元: 別プロセスか別マシン` のシステムで、複数のサービス、ジョブ、プロセスがネットワーク越しに互いを呼び出すもの。 |

### 手段

- [browser-session](./browser-session.md)
  - [BFF は SessionStore の ITicketStore にトークンを保存し、Cookie にはセッションの識別子だけを載せる](../../means/csharp/publication.md#bff-は-sessionstore-の-iticketstore-にトークンを保存しcookie-にはセッションの識別子だけを載せる)（means/csharp/publication.md）
  - [tower-sessions は Cookie の属性をビルダーで明示し、絶対期限と失効を自前で補う](../../means/rust/publication.md#tower-sessions-は-cookie-の属性をビルダーで明示し絶対期限と失効を自前で補う)（means/rust/publication.md）
  - [server が配信するページの利用者を認証するなら、server にトークンを保持する BFF を置く](../../means/skeleton/README.md#server-が配信するページの利用者を認証するならserver-にトークンを保持する-bff-を置く)（means/skeleton/README.md）
  - [BFF はトークンをサーバー側に置き、トークンブローカーは利用者の代わりに API を呼ぶときだけ置く](../../means/skeleton/surfaces/server/layout.md#bff-はトークンをサーバー側に置きトークンブローカーは利用者の代わりに-api-を呼ぶときだけ置く)（means/skeleton/surfaces/server/layout.md）
  - [Web BFF のフロントエンドは認証のトークンを受け取らず、セッション Cookie と CSRF のヘッダーで呼ぶ](../../means/typescript/connection.md#web-bff-のフロントエンドは認証のトークンを受け取らずセッション-cookie-と-csrf-のヘッダーで呼ぶ)（means/typescript/connection.md）
- [credential-to-subject](./credential-to-subject.md)
  - [認証ミドルウェアが ClaimsPrincipal から業務の識別子を一度だけ作り、ルートは識別子だけを adapter へ渡す](../../means/csharp/publication.md#認証ミドルウェアが-claimsprincipal-から業務の識別子を一度だけ作りルートは識別子だけを-adapter-へ渡す)（means/csharp/publication.md）
  - [axum は認証のミドルウェアで主体を特定し、ハンドラーは認証主体と生成 DTO を保護を適用するエントリポイントへ渡す](../../means/rust/publication.md#axum-は認証のミドルウェアで主体を特定しハンドラーは認証主体と生成-dto-を保護を適用するエントリポイントへ渡す)（means/rust/publication.md）
  - [Tauri の IPC のコマンドは、認証主体と資格情報を引数に取らない](../../means/rust/publication.md#tauri-の-ipc-のコマンドは認証主体と資格情報を引数に取らない)（means/rust/publication.md）
  - [資格情報の検証は、core を埋め込む surface のコンポジションルートに一つ置き、ホストされる surface には置かない](../../means/skeleton/surfaces/README.md#資格情報の検証はcore-を埋め込む-surface-のコンポジションルートに一つ置きホストされる-surface-には置かない)（means/skeleton/surfaces/README.md）
  - [起動主体の資格情報は、console が触れるデータの持ち主によって検証の場所を決める](../../means/skeleton/surfaces/console/layout.md#起動主体の資格情報はconsole-が触れるデータの持ち主によって検証の場所を決める)（means/skeleton/surfaces/console/layout.md）
  - [host が信頼するコード以外から届く要求は、同じプロセスでも composition の認証の境界と生成したディスパッチの検証を通す](../../means/skeleton/surfaces/embedded/layout.md#host-が信頼するコード以外から届く要求は同じプロセスでも-composition-の認証の境界と生成したディスパッチの検証を通す)（means/skeleton/surfaces/embedded/layout.md）
  - [セッション Cookie とアクセストークンは、authentication の一つの境界で検証する](../../means/skeleton/surfaces/server/layout.md#セッション-cookie-とアクセストークンはauthentication-の一つの境界で検証する)（means/skeleton/surfaces/server/layout.md）
  - [組み立てと起動](../../means/skeleton/surfaces/worker/layout.md#組み立てと起動)（means/skeleton/surfaces/worker/layout.md）
- [idp-logout-bounds-session](./idp-logout-bounds-session.md)
  - [バックチャネルログアウトトークンは jsonwebtoken で検証し、Validation が見ないクレームはクレームの型で要求する](../../means/rust/publication.md#バックチャネルログアウトトークンは-jsonwebtoken-で検証しvalidation-が見ないクレームはクレームの型で要求する)（means/rust/publication.md）
  - [BFF はトークンをサーバー側に置き、トークンブローカーは利用者の代わりに API を呼ぶときだけ置く](../../means/skeleton/surfaces/server/layout.md#bff-はトークンをサーバー側に置きトークンブローカーは利用者の代わりに-api-を呼ぶときだけ置く)（means/skeleton/surfaces/server/layout.md）
- [oidc-client](./oidc-client.md)
  - [BFF は SessionStore の ITicketStore にトークンを保存し、Cookie にはセッションの識別子だけを載せる](../../means/csharp/publication.md#bff-は-sessionstore-の-iticketstore-にトークンを保存しcookie-にはセッションの識別子だけを載せる)（means/csharp/publication.md）
  - [BFF はトークンをサーバー側に置き、トークンブローカーは利用者の代わりに API を呼ぶときだけ置く](../../means/skeleton/surfaces/server/layout.md#bff-はトークンをサーバー側に置きトークンブローカーは利用者の代わりに-api-を呼ぶときだけ置く)（means/skeleton/surfaces/server/layout.md）
  - [認証プロトコルのエンドポイントは、業務の操作でない匿名のエンドポイントとして routes に宣言する](../../means/skeleton/surfaces/server/layout.md#認証プロトコルのエンドポイントは業務の操作でない匿名のエンドポイントとして-routes-に宣言する)（means/skeleton/surfaces/server/layout.md）
  - [Chromium の拡張の認証は、配布物にシークレットを含めず、認可コードと PKCE とリダイレクトの照合で受ける](../../means/typescript/publication.md#chromium-の拡張の認証は配布物にシークレットを含めず認可コードと-pkce-とリダイレクトの照合で受ける)（means/typescript/publication.md）
- [session-lifetime](./session-lifetime.md)
  - [tower-sessions は Cookie の属性をビルダーで明示し、絶対期限と失効を自前で補う](../../means/rust/publication.md#tower-sessions-は-cookie-の属性をビルダーで明示し絶対期限と失効を自前で補う)（means/rust/publication.md）
- [reconfirm-high-impact-operations](./reconfirm-high-impact-operations.md)
  - [影響の大きい操作は、`auth_time` を見る認可のポリシーで守り、古ければ MaxAge か Prompt で再認証させる](../../means/csharp/publication.md#影響の大きい操作はauth_time-を見る認可のポリシーで守り古ければ-maxage-か-prompt-で再認証させる)（means/csharp/publication.md）
  - [再確認が必要な操作は保護の宣言にマーカーを付け、セッションに保存した認証時刻をミドルウェアで照合する](../../means/rust/publication.md#再確認が必要な操作は保護の宣言にマーカーを付けセッションに保存した認証時刻をミドルウェアで照合する)（means/rust/publication.md）
  - [影響の大きい操作は、認可の宣言と同じ場所で再確認のマーカーを付け、認証の時刻で確かめる](../../means/skeleton/surfaces/server/layout.md#影響の大きい操作は認可の宣言と同じ場所で再確認のマーカーを付け認証の時刻で確かめる)（means/skeleton/surfaces/server/layout.md）
- [subject-as-business-input](./subject-as-business-input.md)
  - [認証ミドルウェアが ClaimsPrincipal から業務の識別子を一度だけ作り、ルートは識別子だけを adapter へ渡す](../../means/csharp/publication.md#認証ミドルウェアが-claimsprincipal-から業務の識別子を一度だけ作りルートは識別子だけを-adapter-へ渡す)（means/csharp/publication.md）
  - [axum は認証のミドルウェアで主体を特定し、ハンドラーは認証主体と生成 DTO を保護を適用するエントリポイントへ渡す](../../means/rust/publication.md#axum-は認証のミドルウェアで主体を特定しハンドラーは認証主体と生成-dto-を保護を適用するエントリポイントへ渡す)（means/rust/publication.md）
  - [Tauri の IPC のコマンドは、認証主体と資格情報を引数に取らない](../../means/rust/publication.md#tauri-の-ipc-のコマンドは認証主体と資格情報を引数に取らない)（means/rust/publication.md）
  - [保護を宣言した操作は、宣言を適用するエントリポイントだけを surface と host へ渡す](../../means/skeleton/contracts/adapters.md#保護を宣言した操作は宣言を適用するエントリポイントだけを-surface-と-host-へ渡す)（means/skeleton/contracts/adapters.md）
  - [認証の型は core の外で業務の識別子へ変換し、core の公開 API には業務の識別子だけを渡す](../../means/skeleton/core/layout.md#認証の型は-core-の外で業務の識別子へ変換しcore-の公開-api-には業務の識別子だけを渡す)（means/skeleton/core/layout.md）
  - [資格情報の検証は、core を埋め込む surface のコンポジションルートに一つ置き、ホストされる surface には置かない](../../means/skeleton/surfaces/README.md#資格情報の検証はcore-を埋め込む-surface-のコンポジションルートに一つ置きホストされる-surface-には置かない)（means/skeleton/surfaces/README.md）

<!-- generated:end -->
