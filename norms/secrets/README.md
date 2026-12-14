# secrets

secrets は、取得した値だけで認証や権限を行使できる値（パスワード、API キー、token、私有鍵、暗号の鍵）を、どう保存し、渡し、失効させるかを決める規範の群である。
使う部品の外へ出さず、寿命と失効を持たせる。
[security](../security/README.md) の下位にあり、鍵の保管と回転はここに置く。

公開の識別子や接続先、公開のクライアント ID のように、それだけでは権限を持たない値は secret でない。
暗号の方式の選択は [standard-cryptography](../security/standard-cryptography.md)、設定の読み込みは [configuration](../configuration/README.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [資格情報を発行する応答は、受信者とスコープを検証し、cache させない](./credential-issuance.md) | 必須 | 資格情報を発行か交換する入口（認可サーバー、token を交換する BFF、API キーの発行）を持つ系。 |
| [secret の値を、それを使う部品の外へ出さない](./sealed-secret-type.md) | 必須 | secret を扱う系。 |
| [secret には期限と失効の手段を持たせ、手元の破棄と発行元での失効を区別する](./secret-lifecycle.md) | 必須 | 発行元が期限か失効を提供する secret か、複数の配備か人が共有する secret を持つ系。 |
| [secret は平文で保存せず、設定には参照を置く](./secret-storage.md) | 必須 | secret を永続して保管するか、設定から供給する系。 |
| [機械と運用者の資格情報は、長寿命の静的な値でなく、要るときに得る短命の資格情報にする](./short-lived-credentials.md) | 既定 | CI か配備の経路が外部の資源へ書くか、運用者が本番の資源を操作する系。 |

### 手段

- [sealed-secret-type](./sealed-secret-type.md)
  - [record が生成する等値、hash、ToString に任せる範囲と、型が自分で決める範囲を分ける](../../languages/csharp/formation.md#record-が生成する等値hashtostring-に任せる範囲と型が自分で決める範囲を分ける)（languages/csharp/formation.md）
  - [Chromium の権限は操作に要るものに限り、メッセージは sender と内容の両方を検証する](../../languages/typescript/publication.md#chromium-の権限は操作に要るものに限りメッセージは-sender-と内容の両方を検証する)（languages/typescript/publication.md）
  - [操作の入力は body を既定にし、GET の結果を変える読み取りの条件は query に置く](../../structure/contracts/http.md#操作の入力は-body-を既定にしget-の結果を変える読み取りの条件は-query-に置く)（structure/contracts/http.md）
  - [資格情報を持つ adapter は host が信頼する実行 context に置き、content script、ページ、extension、viewer へ渡さない](../../structure/runtimes/browser-extension/layout.md#資格情報を持つ-adapter-は-host-が信頼する実行-context-に置きcontent-scriptページextensionviewer-へ渡さない)（structure/runtimes/browser-extension/layout.md）
  - [secret は引数で受けず、ファイルか標準入力か secret の保管から受け、出力に出さない](../../structure/surfaces/console/layout.md#secret-は引数で受けずファイルか標準入力か-secret-の保管から受け出力に出さない)（structure/surfaces/console/layout.md）
  - [資格情報は host が取得して使い、extension と viewer の状態と port の型に入れない](../../structure/surfaces/extension/layout.md#資格情報は-host-が取得して使いextension-と-viewer-の状態と-port-の型に入れない)（structure/surfaces/extension/layout.md）
  - [BFF は token を server 側に置き、token broker は代理で API を呼ぶときだけ置く](../../structure/surfaces/server/layout.md#bff-は-token-を-server-側に置きtoken-broker-は代理で-api-を呼ぶときだけ置く)（structure/surfaces/server/layout.md）
- [secret-lifecycle](./secret-lifecycle.md)
  - [secret はリポジトリに SOPS で暗号化して置き、復号は配備先で行う](../../tools/platforms/sops.md#secret-はリポジトリに-sops-で暗号化して置き復号は配備先で行う)（tools/platforms/sops.md）
- [secret-storage](./secret-storage.md)
  - [Chromium の資格情報は chrome.storage.session に置き、既定のアクセス範囲を広げない](../../languages/typescript/publication.md#chromium-の資格情報は-chromestoragesession-に置き既定のアクセス範囲を広げない)（languages/typescript/publication.md）
  - [VSCode の secret は SecretStorage に置き、実際の backend を確かめる](../../languages/typescript/publication.md#vscode-の-secret-は-secretstorage-に置き実際の-backend-を確かめる)（languages/typescript/publication.md）
  - [secret は deploy/secrets に暗号化して置き、宣言には参照を置く](../../structure/deploy/layout.md#secret-は-deploysecrets-に暗号化して置き宣言には参照を置く)（structure/deploy/layout.md）
  - [資格情報を持つ adapter は host が信頼する実行 context に置き、content script、ページ、extension、viewer へ渡さない](../../structure/runtimes/browser-extension/layout.md#資格情報を持つ-adapter-は-host-が信頼する実行-context-に置きcontent-scriptページextensionviewer-へ渡さない)（structure/runtimes/browser-extension/layout.md）
  - [secret は引数で受けず、ファイルか標準入力か secret の保管から受け、出力に出さない](../../structure/surfaces/console/layout.md#secret-は引数で受けずファイルか標準入力か-secret-の保管から受け出力に出さない)（structure/surfaces/console/layout.md）
  - [secret はリポジトリに SOPS で暗号化して置き、復号は配備先で行う](../../tools/platforms/sops.md#secret-はリポジトリに-sops-で暗号化して置き復号は配備先で行う)（tools/platforms/sops.md）

<!-- generated:end -->
