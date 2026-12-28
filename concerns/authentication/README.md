# authentication

authentication が守るのは、要求が名乗る主体（利用者、ワークロード、送信元）と、実際に要求している主体との一致である。信頼境界の向こうから届く要求は、名乗った主体を証明する資格情報を伴うときだけ、その主体の要求として扱える。資格情報は推測、盗用、偽造、中継で他人の手に渡りうるので、認証の強さは、最も弱い経路（回復、初期の資格情報、長く生きるセッション）で決まる。
確かめた結果は、セッションとして保つ間も、盗まれれば他人に使われる。どれだけ強く確かめるかと、確かめた結果をどれだけ長く保つかを、操作の影響に釣り合わせる。

- 対象: 要求の主体の確かめ方と、確かめた結果の保ち方（主体に操作と対象を許可するかは authorization、資格情報の保管と寿命は secrets、守る資産と想定する攻撃者は threats）
- 前提: 常に

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 認証器を失った利用者に、どの強さの確かめでアカウントを取り戻させ、回復をどう知らせるか。 | [アカウントの回復は認証と同じ強さで確かめ、回復したことを本人へ知らせる](./account-recovery.md) | 必須 | `利用者: 特定の人 / 不特定多数` |
| 送る通知と受けた通知の送信元、改ざん、再送を、受信側がどう確かめられるようにするか。 | [Webhook は、送信元、改ざん、再送を受信側が確認できる署名を付けて送り、受信時は本文を解釈する前に署名を検証する](./authenticated-webhooks.md) | 必須 | 常に |
| サーバーが配信するページの利用者のセッションを、ブラウザへどんな形で渡し、偽造された要求をどう拒むか。 | [ブラウザのセッションはサーバー側に状態を置いて推測できない識別子だけを渡し、状態の変更では偽造された要求を拒む](./browser-session.md) | 必須 | 常に |
| 受け取った資格情報を、どこで何を検証してから要求の主体にするか。 | [資格情報は信頼境界ごとに一箇所で検証してから主体を特定する](./credential-to-subject.md) | 必須 | 常に |
| 推測できる値の検証の失敗を、どの単位で数え、どこで止めるか。 | [推測できる値の失敗はアカウントの認証器ごとに数えて上限でその認証器を止め、上限の手前は遅延と追加の確認で抑える](./guessing-limits.md) | 必須 | `利用者: 特定の人 / 不特定多数` |
| ID プロバイダーから戻るログインの応答を、何を確かめてから受け、どのトークンを保持するか。 | [ID プロバイダーから戻るログインの応答は、自分が始めた要求への、自分宛ての応答だと確かめてから受け、使うトークンだけを保持する](./idp-login-response.md) | 必須 | 常に |
| ID プロバイダーでログアウトした利用者のセッションが、手元でいつまで使えるのを許すか。 | [ID プロバイダーでのログアウトの後にセッションが使える期間を限る](./idp-logout-bounds-session.md) | 必須 | 常に |
| 配るシステムの最初の管理者とその資格情報を、配置ごとにどう確立するか。 | [配るシステムは、どの配置でも同じ初期の資格情報で認証できる状態を作らず、最初の管理者を配置ごとに確立する](./no-shared-initial-credentials.md) | 必須 | `配布: する` |
| 利用者が選ぶパスワードを、どんな条件で受け付け、いつ変更させるか。 | [パスワードは長さの下限と漏えいした値の照合で受け、文字種の規則と定期の変更を課さない](./password-rules.md) | 必須 | `利用者: 特定の人 / 不特定多数` |
| 認証したセッションを、最後の操作と認証の時刻からそれぞれどれだけ有効にするか。 | [セッションには無操作タイムアウトと絶対的な期限を設け、長さは操作の影響と端末の共有の有無で決める](./session-lifetime.md) | 必須 | `利用者: 特定の人 / 不特定多数` |
| 利用者の認証を ID プロバイダーに任せるか、自前で持つか。 | [利用者の認証は ID プロバイダーに任せ、自前で持つなら資格情報のライフサイクル全体を引き受ける](./delegate-authentication.md) | 既定 | `利用者: 特定の人 / 不特定多数` |
| 利用者の認証にどの要素を組み合わせさせ、権限の大きい利用者にどの要素を求めるか。 | [多要素の認証を提供し、権限の大きい利用者にはフィッシングに耐える要素を求める](./multi-factor.md) | 既定 | `利用者: 特定の人 / 不特定多数` |
| ログインした後のどの操作の直前に、本人であることを確かめ直すか。 | [悪用されると影響の大きい操作の直前に、本人であることを確かめ直す](./reconfirm-high-impact-operations.md) | 既定 | `利用者: 特定の人 / 不特定多数` か `アクセス元: 組織内ネットワーク / インターネット` |
| 業務の処理へ、認証の結果のうち何をどんな型で渡すか。 | [業務の処理へは認証の型でなく、操作に要る業務の識別子を渡す](./subject-as-business-input.md) | 既定 | 常に |
| サービスどうしの呼び出しで、呼び出し元が何で自身を示し、受け手が何で特定するか。 | [サービス間の呼び出しでは、基盤が発行する短命のワークロードの識別子で呼び出し元を特定する](./workload-identity.md) | 既定 | `呼び出し元: 別プロセスか別マシン` |

### 手段

- [account-recovery](./account-recovery.md)
  - [Login v2 でのパスワードの再設定は HidePasswordReset で止め、運用者が本人を確かめて認証器を登録し直させる](../../means/zitadel.md#login-v2-でのパスワードの再設定は-hidepasswordreset-で止め運用者が本人を確かめて認証器を登録し直させる)（means/zitadel.md）
- [authenticated-webhooks](./authenticated-webhooks.md)
  - [Webhook の ID と時刻をヘッダーで送るなら、本文と一緒に署名の対象に含める](../../means/http.md#webhook-の-id-と時刻をヘッダーで送るなら本文と一緒に署名の対象に含める)（means/http.md）
  - [Actions v2 の通知は、署名と時刻を確かめ、本文の instanceID、aggregateID、sequence を通知の ID にし、取りこぼしを API で補う](../../means/zitadel.md#actions-v2-の通知は署名と時刻を確かめ本文の-instanceidaggregateidsequence-を通知の-id-にし取りこぼしを-api-で補う)（means/zitadel.md）
- [browser-session](./browser-session.md)
  - [BFF は SessionStore の ITicketStore にトークンを保存し、Cookie にはセッションの識別子だけを載せる](../../means/csharp/publication.md#bff-は-sessionstore-の-iticketstore-にトークンを保存しcookie-にはセッションの識別子だけを載せる)（means/csharp/publication.md）
  - [セッションの Cookie は Secure、HttpOnly、SameSite=Strict、__Host- の接頭辞で発行し、発行するオリジンに HSTS を付ける](../../means/http.md#セッションの-cookie-は-securehttponlysamesitestrict__host--の接頭辞で発行し発行するオリジンに-hsts-を付ける)（means/http.md）
  - [Cookie で認証する状態の変更は、セッションに結び付けた CSRF トークンを専用のヘッダーで送らせて照合する](../../means/http.md#cookie-で認証する状態の変更はセッションに結び付けた-csrf-トークンを専用のヘッダーで送らせて照合する)（means/http.md）
  - [BFF はトークンをサーバー側に置き、トークンブローカーは利用者の代わりに API を呼ぶときだけ置く](../../means/skeleton/surfaces/server/layout.md#bff-はトークンをサーバー側に置きトークンブローカーは利用者の代わりに-api-を呼ぶときだけ置く)（means/skeleton/surfaces/server/layout.md）
  - [Web BFF のフロントエンドは認証のトークンを受け取らず、セッション Cookie と CSRF のヘッダーで呼ぶ](../../means/typescript/publication.md#web-bff-のフロントエンドは認証のトークンを受け取らずセッション-cookie-と-csrf-のヘッダーで呼ぶ)（means/typescript/publication.md）
  - [リフレッシュトークンの期限は、BFF のセッションの無操作と絶対の期限に揃える](../../means/zitadel.md#リフレッシュトークンの期限はbff-のセッションの無操作と絶対の期限に揃える)（means/zitadel.md）
- [credential-to-subject](./credential-to-subject.md)
  - [認証ミドルウェアが ClaimsPrincipal から業務の識別子を一度だけ作り、ルートは識別子だけを adapter へ渡す](../../means/csharp/publication.md#認証ミドルウェアが-claimsprincipal-から業務の識別子を一度だけ作りルートは識別子だけを-adapter-へ渡す)（means/csharp/publication.md）
  - [Tauri の IPC のコマンドは、認証主体と資格情報を引数に取らない](../../means/rust/publication.md#tauri-の-ipc-のコマンドは認証主体と資格情報を引数に取らない)（means/rust/publication.md）
  - [資格情報の検証は、core を埋め込む surface のコンポジションルートに一つ置き、ホストされる surface には置かない](../../means/skeleton/surfaces/README.md#資格情報の検証はcore-を埋め込む-surface-のコンポジションルートに一つ置きホストされる-surface-には置かない)（means/skeleton/surfaces/README.md）
  - [起動主体の資格情報は、console が触れるデータの持ち主によって検証の場所を決める](../../means/skeleton/surfaces/console/layout.md#起動主体の資格情報はconsole-が触れるデータの持ち主によって検証の場所を決める)（means/skeleton/surfaces/console/layout.md）
  - [host が信頼するコード以外から届く要求は、同じプロセスでも composition の認証の境界と生成したディスパッチの検証を通す](../../means/skeleton/surfaces/embedded/layout.md#host-が信頼するコード以外から届く要求は同じプロセスでも-composition-の認証の境界と生成したディスパッチの検証を通す)（means/skeleton/surfaces/embedded/layout.md）
  - [セッション Cookie とアクセストークンは、authentication の一つの境界で検証する](../../means/skeleton/surfaces/server/layout.md#セッション-cookie-とアクセストークンはauthentication-の一つの境界で検証する)（means/skeleton/surfaces/server/layout.md）
  - [組み立てと起動](../../means/skeleton/surfaces/worker/layout.md#組み立てと起動)（means/skeleton/surfaces/worker/layout.md）
  - [API が受けるアクセストークンは opaque のままにし、introspection で確かめる](../../means/zitadel.md#api-が受けるアクセストークンは-opaque-のままにしintrospection-で確かめる)（means/zitadel.md）
- [guessing-limits](./guessing-limits.md)
  - [失敗の上限は MaxPasswordAttempts と MaxOTPAttempts に置き、ロックは運用者が本人を確かめて解く](../../means/zitadel.md#失敗の上限は-maxpasswordattempts-と-maxotpattempts-に置きロックは運用者が本人を確かめて解く)（means/zitadel.md）
- [idp-login-response](./idp-login-response.md)
  - [BFF は SessionStore の ITicketStore にトークンを保存し、Cookie にはセッションの識別子だけを載せる](../../means/csharp/publication.md#bff-は-sessionstore-の-iticketstore-にトークンを保存しcookie-にはセッションの識別子だけを載せる)（means/csharp/publication.md）
  - [トークンは認可コードグラントと PKCE（S256）で得て、リダイレクト URI の完全一致と state を照合し、インプリシットグラントとパスワードグラントを使わない](../../means/oauth.md#トークンは認可コードグラントと-pkces256で得てリダイレクト-uri-の完全一致と-state-を照合しインプリシットグラントとパスワードグラントを使わない)（means/oauth.md）
  - [ネイティブアプリ、拡張、CLI のクライアントはパブリッククライアントとして登録し、クライアントシークレットを持たない](../../means/oauth.md#ネイティブアプリ拡張cli-のクライアントはパブリッククライアントとして登録しクライアントシークレットを持たない)（means/oauth.md）
  - [ID Token は署名、iss、aud、exp、nonce、at_hash を検証してから利用者を特定し、ログアウトの id_token_hint のためにだけ保持する](../../means/oidc.md#id-token-は署名issaudexpnonceat_hash-を検証してから利用者を特定しログアウトの-id_token_hint-のためにだけ保持する)（means/oidc.md）
  - [BFF はトークンをサーバー側に置き、トークンブローカーは利用者の代わりに API を呼ぶときだけ置く](../../means/skeleton/surfaces/server/layout.md#bff-はトークンをサーバー側に置きトークンブローカーは利用者の代わりに-api-を呼ぶときだけ置く)（means/skeleton/surfaces/server/layout.md）
  - [認証プロトコルのエンドポイントは、業務の操作でない匿名のエンドポイントとして routes に宣言する](../../means/skeleton/surfaces/server/layout.md#認証プロトコルのエンドポイントは業務の操作でない匿名のエンドポイントとして-routes-に宣言する)（means/skeleton/surfaces/server/layout.md）
  - [Chromium の拡張の認証は、Google には `getAuthToken`、ほかの発行者には `launchWebAuthFlow` と拡張 ID ごとのリダイレクトで受ける](../../means/typescript/publication.md#chromium-の拡張の認証はgoogle-には-getauthtokenほかの発行者には-launchwebauthflow-と拡張-id-ごとのリダイレクトで受ける)（means/typescript/publication.md）
- [idp-logout-bounds-session](./idp-logout-bounds-session.md)
  - [BFF のセッションの無操作と絶対の期限は、サーバー側のチケットの時刻で判定する](../../means/csharp/publication.md#bff-のセッションの無操作と絶対の期限はサーバー側のチケットの時刻で判定する)（means/csharp/publication.md）
  - [バックチャネルログアウトのトークンは events、署名、iss、aud、iat、exp と nonce の不在を検証し、iss と sid（無ければ sub）でセッションを失効させる](../../means/oidc.md#バックチャネルログアウトのトークンは-events署名issaudiatexp-と-nonce-の不在を検証しiss-と-sid無ければ-subでセッションを失効させる)（means/oidc.md）
  - [BFF はトークンをサーバー側に置き、トークンブローカーは利用者の代わりに API を呼ぶときだけ置く](../../means/skeleton/surfaces/server/layout.md#bff-はトークンをサーバー側に置きトークンブローカーは利用者の代わりに-api-を呼ぶときだけ置く)（means/skeleton/surfaces/server/layout.md）
  - [利用者を止めるときは、セッションの ID を控えてから無効化し、控えたセッションの終了と BFF での利用者単位の失効を続ける](../../means/zitadel.md#利用者を止めるときはセッションの-id-を控えてから無効化し控えたセッションの終了と-bff-での利用者単位の失効を続ける)（means/zitadel.md）
- [no-shared-initial-credentials](./no-shared-initial-credentials.md)
  - [最初の管理者は FIRSTINSTANCE の値で配置ごとに作り、公開されている既定のパスワードを使わない](../../means/zitadel.md#最初の管理者は-firstinstance-の値で配置ごとに作り公開されている既定のパスワードを使わない)（means/zitadel.md）
- [password-rules](./password-rules.md)
  - [パスワードの条件は長さだけにし、ハッシュを argon2id に替え、漏えいの照合と文字数の判定が無いことを逸脱として残す](../../means/zitadel.md#パスワードの条件は長さだけにしハッシュを-argon2id-に替え漏えいの照合と文字数の判定が無いことを逸脱として残す)（means/zitadel.md）
- [session-lifetime](./session-lifetime.md)
  - [BFF のセッションの無操作と絶対の期限は、サーバー側のチケットの時刻で判定する](../../means/csharp/publication.md#bff-のセッションの無操作と絶対の期限はサーバー側のチケットの時刻で判定する)（means/csharp/publication.md）
  - [リフレッシュトークンの期限は、BFF のセッションの無操作と絶対の期限に揃える](../../means/zitadel.md#リフレッシュトークンの期限はbff-のセッションの無操作と絶対の期限に揃える)（means/zitadel.md）
- [delegate-authentication](./delegate-authentication.md)
  - [利用者は iss と sub の組で特定し、email で特定しない](../../means/oidc.md#利用者は-iss-と-sub-の組で特定しemail-で特定しない)（means/oidc.md）
  - [方針の設定は既定のまま使わず、構成として宣言して適用し、動いている値と照合する](../../means/zitadel.md#方針の設定は既定のまま使わず構成として宣言して適用し動いている値と照合する)（means/zitadel.md）
- [multi-factor](./multi-factor.md)
  - [多要素は ID プロバイダーの方針で強制し、受け取った ID Token の amr か acr で方式を確かめる](../../means/oidc.md#多要素は-id-プロバイダーの方針で強制し受け取った-id-token-の-amr-か-acr-で方式を確かめる)（means/oidc.md）
  - [パスキー一つを多要素とみなすのは、利用者検証を required で求め、応答の UV フラグが立つときだけにする](../../means/webauthn.md#パスキー一つを多要素とみなすのは利用者検証を-required-で求め応答の-uv-フラグが立つときだけにする)（means/webauthn.md）
  - [鍵が端末から出ないことを求める利用者には、BE フラグと構成証明で同期できるパスキーを拒む](../../means/webauthn.md#鍵が端末から出ないことを求める利用者にはbe-フラグと構成証明で同期できるパスキーを拒む)（means/webauthn.md）
  - [多要素は ForceMFA で全員に求め、フィッシングに耐える認証は amr に user と mfa の両方があることで確かめる](../../means/zitadel.md#多要素は-forcemfa-で全員に求めフィッシングに耐える認証は-amr-に-user-と-mfa-の両方があることで確かめる)（means/zitadel.md）
- [reconfirm-high-impact-operations](./reconfirm-high-impact-operations.md)
  - [影響の大きい操作は、`auth_time` を見る認可のポリシーで守り、古ければ Prompt で再認証させる](../../means/csharp/publication.md#影響の大きい操作はauth_time-を見る認可のポリシーで守り古ければ-prompt-で再認証させる)（means/csharp/publication.md）
  - [影響の大きい操作の前は auth_time を見て、古ければ prompt=login で認証し直させ、戻った auth_time を確かめる](../../means/oidc.md#影響の大きい操作の前は-auth_time-を見て古ければ-promptlogin-で認証し直させ戻った-auth_time-を確かめる)（means/oidc.md）
  - [影響の大きい操作は、認可の宣言と同じ場所で再確認のマーカーを付け、認証の時刻で確かめる](../../means/skeleton/surfaces/server/layout.md#影響の大きい操作は認可の宣言と同じ場所で再確認のマーカーを付け認証の時刻で確かめる)（means/skeleton/surfaces/server/layout.md）
- [subject-as-business-input](./subject-as-business-input.md)
  - [認証ミドルウェアが ClaimsPrincipal から業務の識別子を一度だけ作り、ルートは識別子だけを adapter へ渡す](../../means/csharp/publication.md#認証ミドルウェアが-claimsprincipal-から業務の識別子を一度だけ作りルートは識別子だけを-adapter-へ渡す)（means/csharp/publication.md）
  - [Tauri の IPC のコマンドは、認証主体と資格情報を引数に取らない](../../means/rust/publication.md#tauri-の-ipc-のコマンドは認証主体と資格情報を引数に取らない)（means/rust/publication.md）
  - [保護を宣言した操作は、宣言を適用するエントリポイントだけを surface と host へ渡す](../../means/skeleton/contracts/adapters.md#保護を宣言した操作は宣言を適用するエントリポイントだけを-surface-と-host-へ渡す)（means/skeleton/contracts/adapters.md）
  - [認証の型は core の外で業務の識別子へ変換し、core の公開 API には業務の識別子だけを渡す](../../means/skeleton/core/layout.md#認証の型は-core-の外で業務の識別子へ変換しcore-の公開-api-には業務の識別子だけを渡す)（means/skeleton/core/layout.md）
  - [資格情報の検証は、core を埋め込む surface のコンポジションルートに一つ置き、ホストされる surface には置かない](../../means/skeleton/surfaces/README.md#資格情報の検証はcore-を埋め込む-surface-のコンポジションルートに一つ置きホストされる-surface-には置かない)（means/skeleton/surfaces/README.md）
- [workload-identity](./workload-identity.md)
  - [サービス間の呼び出しは、呼び出し元ごとのサービスの主体の鍵で署名した JWT を、短命のトークンに替える](../../means/zitadel.md#サービス間の呼び出しは呼び出し元ごとのサービスの主体の鍵で署名した-jwt-を短命のトークンに替える)（means/zitadel.md）

<!-- generated:end -->
