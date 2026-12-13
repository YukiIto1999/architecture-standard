# publication

TypeScript のパッケージの公開面と、host（Chromium、VSCode、viewer の entry）の手段を置く。host の配置は [structure/surfaces/extension](../../structure/surfaces/extension/layout.md)、[structure/runtimes/browser-extension](../../structure/runtimes/browser-extension/layout.md)、[structure/surfaces/viewer](../../structure/surfaces/viewer/layout.md) が持つ。

## パッケージの公開面は exports で閉じる

`exports` は秘匿の仕組みではない。

- 実現する: [information-hiding](../../principles/separation/information-hiding.md)
- 前提: 他のパッケージから import されるパッケージ。
- 判定: `exports` に無いパスへの import を、構造検査が拒否しない。

## 被ホストの surface は host の API を import も参照もせず、port で受ける

host 固有の API は adapter が port へ写し、各 entry の composition が注入する。import は構造検査、global は oxlint の `no-restricted-globals` で拒む。

- 実現する: [stable-abstract-dependencies](../../principles/separation/stable-abstract-dependencies.md)
- 前提: [被ホストの surface](../../structure/surfaces/README.md) を持つ場合。
- 判定: 被ホストの surface のコードに、`vscode` の import、`chrome` などの host の global の参照、host の型がある。

## viewer は composition が ui port を注入してから mount する

viewer の entry は index.html、bundler は [vite](./vite.md) で、composition が ui port を組み立ててから `@solidjs/web` の `render` で DOM に mount する。desktop と mobile の host が同じ viewer を載せる場合も、同じ entry とビルドの成果物を使う。

- 実現する: [composition-root](../../principles/separation/composition-root.md)
- 判定: viewer を composition の外で DOM に注入しているか、成果物を `vp build` の外の経路で作っている。

## Chromium の service worker は listener を同期で登録し、状態を worker の global に置かない

background の entry は listener をその同期の実行中に登録し、handler の中で依存の準備を待ってから操作する。worker は停止と再起動を繰り返すので、残す状態は `chrome.storage` に置く。操作の対象の tab、frame、document は event の対象と照合する。

- 実現する: [crash-tolerance](../../concerns/lifecycle/crash-tolerance.md)
- 判定:
  - listener を storage の読み込みや認証の完了の後に登録している。準備の失敗や資格情報の欠落を成功扱いしている。
  - worker の global 変数を保管済みの状態と扱っているか、keepalive を状態保持の仕組みにしている。
  - 非同期の処理の途中で、event の対象でなく現在の tab へ操作を向けている。

## Chromium の権限は操作に要るものに限り、メッセージは sender と内容の両方を検証する

利用者が選んだ tab への一時的な操作は `activeTab` と `scripting` で行い、host permission は通信先に要るものだけにする。host permission はブラウザの到達範囲で、サーバーの操作の認可を代替しない。context 間のメッセージは同じ契約から生成した codec で検証し、受信側は sender の拡張 ID、origin、tab、frame のうち許可に要る属性を照合する。content script と外部ページからのメッセージは信頼境界の外からの入力として扱う。

- 実現する: [least-privilege](../../concerns/security/least-privilege.md)、[minimal-attack-surface](../../concerns/security/minimal-attack-surface.md)、[parse-at-boundary](../../principles/modeling/parse-at-boundary.md)、[sealed-secret-type](../../concerns/secrets/sealed-secret-type.md)
- 前提: Chromium の extension。
- 判定:
  - manifest の API 権限か host permission に、実装する操作と通信先に要らないもの（全サイトへの常時アクセスなど）がある。権限の拒否や撤回の後に、権限を足して黙って再実行している。
  - 受信したメッセージを型 assertion だけで検証済みとしているか、同じ拡張から届いたことだけで要求を信頼している。
  - 任意の URL、method、ヘッダー、拡張 API の引数を受けて実行する汎用の proxy を公開しているか、資格情報や他の origin の secret を content script か外部ページへ返している。

## Chromium の資格情報は chrome.storage.session に置き、既定のアクセス範囲を広げない

資格情報は `chrome.storage.session`（DOM の `sessionStorage` と別物の、拡張のメモリ上の領域）に置き、使うのは通信の adapter だけにする。`chrome.storage.session` の既定のアクセス範囲は `TRUSTED_CONTEXTS` で、content script からは読めないので、`setAccessLevel` で `TRUSTED_AND_UNTRUSTED_CONTEXTS` に広げない。ブラウザの再起動、拡張の reload、update、disable で値が消えた後は認証済みと扱わず、worker の停止の後は期限と利用先を確かめて使う（[secret-lifecycle](../../concerns/secrets/secret-lifecycle.md)）。

- 実現する: [secret-storage](../../concerns/secrets/secret-storage.md)
- 前提: 資格情報を扱う Chromium の extension。
- 判定:
  - 資格情報を `chrome.storage.local`、`chrome.storage.sync`、一般の設定、`localStorage`、IndexedDB に平文で置いているか、欠落したときに平文の永続保存へ fallback している。
  - `chrome.storage.session` を `setAccessLevel` で `TRUSTED_AND_UNTRUSTED_CONTEXTS` にしている。secret でない設定と資格情報を同じ record に置いている。
  - 短い期限か、抽出できない WebCrypto の鍵だけを、安全な永続保管の根拠にしている。

## Chromium の拡張の認証は、配布物に secret を持たず、認可コードと PKCE と redirect の照合で受ける

identity API は flow の開始と redirect の取得を提供するが、issuer の登録、API の audience とスコープ、失効の契約は提供しない。Google 向けの token には `getAuthToken`、Google 以外の issuer には `launchWebAuthFlow` を使い、後者は配布 channel ごとの拡張 ID、`getRedirectURL` の callback、認証基盤への登録を対応させる。

- 実現する: [oidc-client](../../concerns/authentication/oidc-client.md)、[evaluate-at-entry](../../concerns/authorization/evaluate-at-entry.md)
- 前提: Chromium の extension が利用者を認証する場合。
- 判定:
  - クライアント secret を配布物に入れているか、認可コードと PKCE（S256）、トランザクションに結び付けた state、redirect URI の完全一致のどれかを欠いている。
  - ID Token を API の access token として流用しているか、`getAuthToken` の token を任意の issuer や自前の API の token と同一視している。
  - token のスコープを限定したことを根拠に安全としているが、同じ拡張が利用者の cookie や別の資格情報でより広い操作へ届く。

## VSCode の webview のメッセージは、生成した codec で検証する

`acquireVsCodeApi` の instance は一度だけ取得して配る。

- 実現する: [parse-at-boundary](../../principles/modeling/parse-at-boundary.md)
- 前提: VSCode の extension の webview。
- 判定: 受信した `postMessage` を、codec を通さず型 assertion で信じている。

## VSCode の secret は SecretStorage に置き、実際の backend を確かめる

Memento（`globalState`、`workspaceState`）は平文で保存されるので、secret を含まない値だけを state port 経由で置き、secret は `SecretStorage` に置く。`SecretStorage` が選ぶ backend は環境で異なる（[keychain の説明](https://code.visualstudio.com/docs/configure/settings-sync#troubleshooting-keychain-issues)）ので、利用する環境で backend と鍵の保護を確かめ、確かめられない環境では資格情報を永続保管しない。資格情報の取得と認証付きの通信は host の adapter に閉じる。

- 実現する: [secret-storage](../../concerns/secrets/secret-storage.md)
- 前提: 資格情報を保持する VSCode の extension。
- 判定:
  - Memento に secret がある。surface へ資格情報を返す port がある。
  - backend と鍵の保護を確かめていない環境で、資格情報を永続保管している。
