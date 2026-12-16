# secrets

シークレットは、取得した値だけで認証や権限の行使ができる値（パスワード、API キー、トークン、秘密鍵、暗号鍵）である。secrets は、シークレットの保存、受け渡し、差し替えと無効化のやり方を決める規範のグループである。
シークレットは使うコンポーネントの外へ出さず、使う場所を把握して差し替えられるようにする。期限、失効、ローテーションは所有者が決める。
鍵の保管とローテーションはここで扱う。

公開の識別子や接続先、公開のクライアント ID のように、それだけでは権限を行使できない値はシークレットではない。
暗号方式の選択は [standard-cryptography](../cryptography/standard-cryptography.md)、設定の読み込みは [configuration](../configuration/README.md) で扱う。

- 対象: シークレットの保存、受け渡し、差し替え、無効化
- 前提: 常に

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [資格情報を発行する応答は、受信者とスコープを検証し、キャッシュさせない](./credential-issuance.md) | 必須 | 資格情報を発行または交換するエンドポイント（認可サーバー、トークンを交換する BFF、API キーの発行）を持つシステム。 |
| [シークレットの値を、それを使うコンポーネントの外へ出さない](./sealed-secret-type.md) | 必須 | シークレットを扱うシステム。 |
| [シークレットは使う場所を把握して差し替えられるようにし、期限、失効、ローテーションは所有者が決める](./secret-lifecycle.md) | 必須 | シークレットを扱うシステム。 |
| [シークレットは平文で保存せず、設定には参照を置く](./secret-storage.md) | 必須 | シークレットを永続的に保管するか、設定から供給するシステム。 |
| [マシンと運用者の資格情報は、長寿命の静的な値ではなく、必要なときに取得する短命の資格情報にする](./short-lived-credentials.md) | 既定 | CI かデプロイの経路が外部のリソースへ書き込むか、運用者が本番のリソースを操作するシステム。 |

### 手段

- [sealed-secret-type](./sealed-secret-type.md)
  - [レコードが生成する等値、ハッシュ、ToString に任せる範囲と、型が自分で決める範囲を分ける](../../means/csharp/formation.md#レコードが生成する等値ハッシュtostring-に任せる範囲と型が自分で決める範囲を分ける)（means/csharp/formation.md）
  - [操作の入力は本文を既定にし、GET の結果を変える読み取りの条件はクエリに置く](../../means/skeleton/contracts/http.md#操作の入力は本文を既定にしget-の結果を変える読み取りの条件はクエリに置く)（means/skeleton/contracts/http.md）
  - [資格情報を保持する adapter は host が信頼する実行コンテキストに置き、コンテンツスクリプト、ページ、extension、viewer へ渡さない](../../means/skeleton/runtimes/browser-extension/layout.md#資格情報を保持する-adapter-は-host-が信頼する実行コンテキストに置きコンテンツスクリプトページextensionviewer-へ渡さない)（means/skeleton/runtimes/browser-extension/layout.md）
  - [シークレットは引数で受けず、ファイルか標準入力かシークレットの保管場所から受け、出力に出さない](../../means/skeleton/surfaces/console/layout.md#シークレットは引数で受けずファイルか標準入力かシークレットの保管場所から受け出力に出さない)（means/skeleton/surfaces/console/layout.md）
  - [資格情報は host が取得して使い、extension と viewer の状態と port の型に入れない](../../means/skeleton/surfaces/extension/layout.md#資格情報は-host-が取得して使いextension-と-viewer-の状態と-port-の型に入れない)（means/skeleton/surfaces/extension/layout.md）
  - [BFF はトークンをサーバー側に置き、トークンブローカーは利用者の代わりに API を呼ぶときだけ置く](../../means/skeleton/surfaces/server/layout.md#bff-はトークンをサーバー側に置きトークンブローカーは利用者の代わりに-api-を呼ぶときだけ置く)（means/skeleton/surfaces/server/layout.md）
  - [Chromium の権限は操作に要るものに限り、メッセージは送信者と内容の両方を検証する](../../means/typescript/publication.md#chromium-の権限は操作に要るものに限りメッセージは送信者と内容の両方を検証する)（means/typescript/publication.md）
- [secret-lifecycle](./secret-lifecycle.md)
  - [シークレットは SOPS で暗号化してリポジトリに置き、復号はデプロイ先で行う](../../means/sops.md#シークレットは-sops-で暗号化してリポジトリに置き復号はデプロイ先で行う)（means/sops.md）
- [secret-storage](./secret-storage.md)
  - [シークレットは deploy/secrets に暗号化して置き、宣言には参照を置く](../../means/skeleton/deploy/layout.md#シークレットは-deploysecrets-に暗号化して置き宣言には参照を置く)（means/skeleton/deploy/layout.md）
  - [資格情報を保持する adapter は host が信頼する実行コンテキストに置き、コンテンツスクリプト、ページ、extension、viewer へ渡さない](../../means/skeleton/runtimes/browser-extension/layout.md#資格情報を保持する-adapter-は-host-が信頼する実行コンテキストに置きコンテンツスクリプトページextensionviewer-へ渡さない)（means/skeleton/runtimes/browser-extension/layout.md）
  - [シークレットは引数で受けず、ファイルか標準入力かシークレットの保管場所から受け、出力に出さない](../../means/skeleton/surfaces/console/layout.md#シークレットは引数で受けずファイルか標準入力かシークレットの保管場所から受け出力に出さない)（means/skeleton/surfaces/console/layout.md）
  - [シークレットは SOPS で暗号化してリポジトリに置き、復号はデプロイ先で行う](../../means/sops.md#シークレットは-sops-で暗号化してリポジトリに置き復号はデプロイ先で行う)（means/sops.md）
  - [Chromium の資格情報は `chrome.storage.session` に置き、既定のアクセス範囲を広げない](../../means/typescript/publication.md#chromium-の資格情報は-chromestoragesession-に置き既定のアクセス範囲を広げない)（means/typescript/publication.md）
  - [VSCode のシークレットは `SecretStorage` に置き、実際のバックエンドを確かめる](../../means/typescript/publication.md#vscode-のシークレットは-secretstorage-に置き実際のバックエンドを確かめる)（means/typescript/publication.md）

<!-- generated:end -->
