# publication

## パッケージの公開 API は `exports` で閉じる

`exports` は秘匿の仕組みではない。

- 実現する: [information-hiding](../../principles/modularity/information-hiding.md)
- 前提: 他のパッケージからインポートされるパッケージ。
- 判定: `exports` に無いパスへのインポートを、構造検査が拒否しない。

## ホストされる surface は host の API をインポートも参照もせず、port で受ける

インポートは構造検査で、グローバルは Oxlint の `no-restricted-globals` で拒否する。

- 実現する: [stable-abstract-dependencies](../../principles/modularity/stable-abstract-dependencies.md)
- 前提: [ホストされる surface](../skeleton/surfaces/README.md) を持つ場合。
- 判定: ホストされる surface のコードに、`vscode` のインポート、`chrome` などの host のグローバルの参照、host の型がある。

## viewer は composition が ui port を注入してからマウントする

viewer のエントリポイントは `index.html`、バンドラーは [vite](./vite.md) で、composition が ui port を組み立ててから `@solidjs/web` の `render` で DOM にマウントする。desktop と mobile の host が同じ viewer を載せる場合も、同じエントリポイントとビルドの成果物を使う。

- 実現する: [composition-root](../../principles/modularity/composition-root.md)
- 判定: viewer を composition の外で DOM に注入しているか、成果物を `vp build` の外の経路で作っている。

## Chromium の Service Worker はリスナーを同期で登録し、状態を worker のグローバルに置かない

background のエントリポイントはリスナーをその同期の実行中に登録し、ハンドラーの中で依存の準備を待ってから操作する。worker は停止と再起動を繰り返すので、残す状態は `chrome.storage` に置く。操作対象のタブ、フレーム、ドキュメントはイベントの対象と照合する。

- 実現する: [crash-tolerance](../../concerns/lifecycle/crash-tolerance.md)
- 判定:
  - リスナーをストレージの読み込みや認証の完了の後に登録している。準備の失敗や資格情報の欠落を成功扱いしている。
  - worker のグローバル変数を保管済みの状態と扱っているか、キープアライブを状態保持の仕組みにしている。
  - 非同期の処理の途中で、イベントの対象でなく現在のタブへ操作を向けている。

## Chromium の権限は操作に要るものに限り、メッセージは送信者と内容の両方を検証する

利用者が選んだタブへの一時的な操作は `activeTab` と `scripting` で行い、ホストの権限は通信先に要るものだけにする。ホストの権限はブラウザの到達範囲で、サーバーの操作の認可を代替しない。コンテキスト間のメッセージは同じ契約から生成した codec で検証し、受信側は送信者の拡張 ID、origin、タブ、フレームのうち許可に要る属性を照合する。コンテンツスクリプトと外部ページからのメッセージは信頼境界の外からの入力として扱う。

- 実現する: [least-privilege](../../concerns/authorization/least-privilege.md)、[minimal-attack-surface](../../concerns/threats/minimal-attack-surface.md)、[parse-at-boundary](../../principles/types/parse-at-boundary.md)、[sealed-secret-type](../../concerns/secrets/sealed-secret-type.md)
- 前提: Chromium の extension。
- 判定:
  - マニフェストの API 権限かホストの権限に、実装する操作と通信先に要らないもの（全サイトへの常時アクセスなど）がある。権限の拒否や撤回の後に、権限を足して黙って再実行している。
  - 受信したメッセージを型アサーションだけで検証済みとしているか、同じ拡張から届いたことだけで要求を信頼している。
  - 任意の URL、メソッド、ヘッダー、拡張 API の引数を受けて実行する汎用のプロキシを公開しているか、資格情報や他の origin のシークレットをコンテンツスクリプトか外部ページへ返している。

## Chromium の資格情報は `chrome.storage.session` に置き、既定のアクセス範囲を広げない

資格情報は `chrome.storage.session`（DOM の `sessionStorage` と別物の、拡張のメモリ上の領域）に置き、使うのは通信の adapter だけにする。`chrome.storage.session` の既定のアクセス範囲は `TRUSTED_CONTEXTS` で、コンテンツスクリプトからは読めないので、`setAccessLevel` で `TRUSTED_AND_UNTRUSTED_CONTEXTS` に広げない。ブラウザの再起動、拡張のリロード、更新、無効化で値が消えた後は認証済みと扱わず、worker の停止の後は期限と利用先を確かめて使う（[secret-lifecycle](../../concerns/secrets/secret-lifecycle.md)）。

- 実現する: [secret-storage](../../concerns/secrets/secret-storage.md)
- 前提: 資格情報を扱う Chromium の extension。
- 判定:
  - 資格情報を `chrome.storage.local`、`chrome.storage.sync`、一般の設定、`localStorage`、IndexedDB に平文で置いているか、欠落したときに平文の永続保存へフォールバックしている。
  - `chrome.storage.session` を `setAccessLevel` で `TRUSTED_AND_UNTRUSTED_CONTEXTS` にしている。シークレットでない設定と資格情報を同じレコードに置いている。
  - 資格情報を `chrome.storage.session` の外に永続保管していて、その保護が短い期限か、抽出できない WebCrypto の鍵だけである。

## Chromium の拡張の認証は、Google には `getAuthToken`、ほかの発行者には `launchWebAuthFlow` と拡張 ID ごとのリダイレクトで受ける

`chrome.identity` API はフローの開始とリダイレクトの取得を提供するが、発行者の登録、API のオーディエンスとスコープ、失効の契約は提供しない。Google 向けのトークンには `getAuthToken`、Google 以外の発行者には `launchWebAuthFlow` を使う。後者では、拡張を [OAuth](../oauth.md) のパブリッククライアントとして登録して認可コードの要求を組み立て、配布チャネルごとの拡張 ID、`getRedirectURL` のコールバック、認証基盤に登録したリダイレクト URI を対応させる。

- 実現する: [idp-login-response](../../concerns/authentication/idp-login-response.md)、[evaluate-at-entry](../../concerns/authorization/evaluate-at-entry.md)
- 前提: Chromium の extension が利用者を認証する場合。
- 判定:
  - Google 以外の発行者のトークンを `getAuthToken` で得ているか、`launchWebAuthFlow` の戻り先が `getRedirectURL` の値でないか、配布チャネルのどれかの拡張 ID のリダイレクト URI が認証基盤に登録されていない。
  - ID トークンを API のアクセストークンとして流用しているか、`getAuthToken` のトークンを任意の発行者や自前の API のトークンと同一視している。
  - 脅威の分析か設計の文書が、トークンのスコープの限定を安全の根拠にしているが、同じ拡張が利用者の Cookie や別の資格情報でより広い操作を行える。

## VSCode の Webview のメッセージは、生成した codec で検証する

`acquireVsCodeApi` のインスタンスは一度だけ取得して配る。

- 実現する: [parse-at-boundary](../../principles/types/parse-at-boundary.md)
- 前提: VSCode の extension の Webview。
- 判定: 受信した `postMessage` を、codec を通さず型アサーションで信じている。

## VSCode のシークレットは `SecretStorage` に置き、OS の鍵の保護を持たないバックエンドでは永続保管しない

`Memento`（`globalState`、`workspaceState`）は平文で保存されるので、シークレットを含まない値だけを state port 経由で置き、シークレットは `SecretStorage` に置く。`SecretStorage` が選ぶバックエンドは環境によって異なり、OS の鍵の管理サービスを使えない環境では鍵の保護を持たないバックエンドが選ばれる（[キーチェーンの説明](https://code.visualstudio.com/docs/configure/settings-sync#troubleshooting-keychain-issues)）。そのようなバックエンドが選ばれた環境では、資格情報を永続保管しない。

- 実現する: [secret-storage](../../concerns/secrets/secret-storage.md)
- 前提: 資格情報を保持する VSCode の extension。
- 判定:
  - `Memento` にシークレットがある。surface へ資格情報を返す port がある。
  - OS の鍵の保護を持たないバックエンドが選ばれた環境で、資格情報を永続保管している。

## Web BFF のフロントエンドは認証のトークンを受け取らず、セッション Cookie と CSRF のヘッダーで呼ぶ

CSRF トークンはメモリだけに置き、状態を変える要求で [HTTP](../http.md) の専用ヘッダーに付ける。

- 実現する: [browser-session](../../concerns/authentication/browser-session.md)
- 前提: Web BFF を使う通常の Web フロントエンド。
- 判定:
  - フロントエンドがアクセストークンかリフレッシュトークンを応答で受け取るか、JavaScript から読める場所（Web Storage、IndexedDB、状態のストア）に置いている。
  - CSRF トークンを Web Storage、IndexedDB、状態のストアの永続化の対象に置いている。
