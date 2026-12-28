# secrets

シークレットは、取得した値だけで認証や権限の行使ができる値（パスワード、API キー、トークン、秘密鍵、暗号鍵）である。secrets が守るのは、シークレットの持つ権限が、それを使うと決めた主体の外で行使されないことである。値は、ログ、成果物、設定、中継のどこかに一度出れば複製され、取り戻せない。漏れたときの被害は、値の権限の広さと、悪用できる期間で決まる。
期間を短くすると被害は限られるが、そのシークレットを使うシステムと作業を止めることもある。どちらを重く見るかはシークレットの所有者が決め、システムは所有者がいつでも差し替えられる状態を保つ。

公開の識別子や接続先、公開のクライアント ID のように、それだけでは権限を行使できない値はシークレットではない。

- 対象: シークレットの保存、受け渡し、差し替え、無効化（暗号方式の選択は cryptography、設定の読み込みは configuration）
- 前提: 常に

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 資格情報を発行する応答を、誰に、どんな検証の後に、どんな形で返すか。 | [資格情報を発行する応答は、受信者とスコープを検証し、キャッシュさせない](./credential-issuance.md) | 必須 | 常に |
| シークレットの値を、どのコンポーネントまで渡し、どこに出さないか。 | [シークレットの値を、それを使うコンポーネントの外へ出さない](./sealed-secret-type.md) | 必須 | 常に |
| シークレットの期限、失効、ローテーションを誰が決め、決めたらすぐ差し替えられるように何を用意しておくか。 | [シークレットは使う場所を把握して差し替えられるようにし、期限、失効、ローテーションは所有者が決める](./secret-lifecycle.md) | 必須 | 常に |
| シークレットを、どこに、どんな形で保管し、設定へどう供給するか。 | [シークレットは平文で保存せず、設定には参照を置く](./secret-storage.md) | 必須 | 常に |
| マシンと運用者の資格情報を、保管した長寿命の値にするか、必要なときに取得する短命の値にするか。 | [マシンと運用者の資格情報は、長寿命の静的な値ではなく、必要なときに取得する短命の資格情報にする](./short-lived-credentials.md) | 既定 | 常に |

### 手段

- [credential-issuance](./credential-issuance.md)
  - [資格情報を返す応答は HTTPS で返し、Cache-Control: no-store を付ける](../../means/http.md#資格情報を返す応答は-https-で返しcache-control-no-store-を付ける)（means/http.md）
  - [トークンの応答は、クライアントの認証、認可コードの発行先、redirect_uri、スコープを確かめてから返す](../../means/oauth.md#トークンの応答はクライアントの認証認可コードの発行先redirect_uriスコープを確かめてから返す)（means/oauth.md）
- [sealed-secret-type](./sealed-secret-type.md)
  - [シークレットはファイル、標準入力、シークレットの保管場所の参照から受け、値を受けるオプションを作らない](../../means/cli.md#シークレットはファイル標準入力シークレットの保管場所の参照から受け値を受けるオプションを作らない)（means/cli.md）
  - [レコードが生成する等値、ハッシュ、ToString に任せる範囲と、型が自分で決める範囲を分ける](../../means/csharp/formation.md#レコードが生成する等値ハッシュtostring-に任せる範囲と型が自分で決める範囲を分ける)（means/csharp/formation.md）
  - [操作の入力は本文に置き、GET の結果を変える読み取りの条件はクエリに置く](../../means/http.md#操作の入力は本文に置きget-の結果を変える読み取りの条件はクエリに置く)（means/http.md）
  - [資格情報を保持する adapter は host が信頼する実行コンテキストに置き、コンテンツスクリプト、ページ、extension、viewer へ渡さない](../../means/skeleton/runtimes/browser-extension/layout.md#資格情報を保持する-adapter-は-host-が信頼する実行コンテキストに置きコンテンツスクリプトページextensionviewer-へ渡さない)（means/skeleton/runtimes/browser-extension/layout.md）
  - [資格情報は host が取得して使い、extension と viewer の状態と port の型に入れない](../../means/skeleton/surfaces/extension/layout.md#資格情報は-host-が取得して使いextension-と-viewer-の状態と-port-の型に入れない)（means/skeleton/surfaces/extension/layout.md）
  - [BFF はトークンをサーバー側に置き、トークンブローカーは利用者の代わりに API を呼ぶときだけ置く](../../means/skeleton/surfaces/server/layout.md#bff-はトークンをサーバー側に置きトークンブローカーは利用者の代わりに-api-を呼ぶときだけ置く)（means/skeleton/surfaces/server/layout.md）
  - [Chromium の権限は操作に要るものに限り、メッセージは送信者と内容の両方を検証する](../../means/typescript/publication.md#chromium-の権限は操作に要るものに限りメッセージは送信者と内容の両方を検証する)（means/typescript/publication.md）
- [secret-lifecycle](./secret-lifecycle.md)
  - [シークレットは SOPS で暗号化してリポジトリに置き、復号はデプロイ先で行う](../../means/sops.md#シークレットは-sops-で暗号化してリポジトリに置き復号はデプロイ先で行う)（means/sops.md）
  - [利用者を止めるときは、セッションの ID を控えてから無効化し、控えたセッションの終了と BFF での利用者単位の失効を続ける](../../means/zitadel.md#利用者を止めるときはセッションの-id-を控えてから無効化し控えたセッションの終了と-bff-での利用者単位の失効を続ける)（means/zitadel.md）
  - [署名の鍵は、作って公示し、検証する側の鍵のキャッシュが入れ替わってから有効にする](../../means/zitadel.md#署名の鍵は作って公示し検証する側の鍵のキャッシュが入れ替わってから有効にする)（means/zitadel.md）
- [secret-storage](./secret-storage.md)
  - [シークレットはファイル、標準入力、シークレットの保管場所の参照から受け、値を受けるオプションを作らない](../../means/cli.md#シークレットはファイル標準入力シークレットの保管場所の参照から受け値を受けるオプションを作らない)（means/cli.md）
  - [シークレットは deploy/secrets に暗号化して置き、宣言には参照を置く](../../means/skeleton/deploy/layout.md#シークレットは-deploysecrets-に暗号化して置き宣言には参照を置く)（means/skeleton/deploy/layout.md）
  - [資格情報を保持する adapter は host が信頼する実行コンテキストに置き、コンテンツスクリプト、ページ、extension、viewer へ渡さない](../../means/skeleton/runtimes/browser-extension/layout.md#資格情報を保持する-adapter-は-host-が信頼する実行コンテキストに置きコンテンツスクリプトページextensionviewer-へ渡さない)（means/skeleton/runtimes/browser-extension/layout.md）
  - [シークレットは SOPS で暗号化してリポジトリに置き、復号はデプロイ先で行う](../../means/sops.md#シークレットは-sops-で暗号化してリポジトリに置き復号はデプロイ先で行う)（means/sops.md）
  - [Chromium の資格情報は `chrome.storage.session` に置き、既定のアクセス範囲を広げない](../../means/typescript/publication.md#chromium-の資格情報は-chromestoragesession-に置き既定のアクセス範囲を広げない)（means/typescript/publication.md）
  - [VSCode のシークレットは `SecretStorage` に置き、OS の鍵の保護を持たないバックエンドでは永続保管しない](../../means/typescript/publication.md#vscode-のシークレットは-secretstorage-に置きos-の鍵の保護を持たないバックエンドでは永続保管しない)（means/typescript/publication.md）
  - [最初の管理者は FIRSTINSTANCE の値で配置ごとに作り、公開されている既定のパスワードを使わない](../../means/zitadel.md#最初の管理者は-firstinstance-の値で配置ごとに作り公開されている既定のパスワードを使わない)（means/zitadel.md）
- [short-lived-credentials](./short-lived-credentials.md)
  - [CI とデプロイの経路は、CI が発行する OIDC のトークンを相手の短命の資格情報と交換する](../../means/oidc.md#ci-とデプロイの経路はci-が発行する-oidc-のトークンを相手の短命の資格情報と交換する)（means/oidc.md）

<!-- generated:end -->
