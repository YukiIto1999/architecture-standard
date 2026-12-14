## ブラウザのセッションは推測できない cookie で持ち、状態の変更は偽造を拒む

サーバーが配るページの利用者は、サーバー側に状態を持つセッションで認証し、ブラウザへはそれを指す推測できない cookie だけを渡す。access token と refresh token はブラウザへ渡さない（既定のやり方は、サーバーが token を持つ BFF の構成）。ページのスクリプトから読める token は、そのページに入り込んだスクリプトからも読める。
cookie の属性、識別子の作り直し、CSRF の照合は、盗まれたか推測されたセッションと、他のサイトから偽造された要求を拒むために、下の判定のとおりそろえる。
セッションの期限は [session-lifetime](./session-lifetime.md)、ページで動く script の限定（CSP）は [page-script-sources](../security/page-script-sources.md)、資格情報つきの他の origin からの読み取りの許可（CORS）は [cross-origin-sharing](../security/cross-origin-sharing.md) が持つ。cookie のセッションは、どれか一つが欠けても他の origin か入り込んだ script から使われる。

- 強さ: 必須
- 前提: サーバーが配るページ（Web の frontend）の利用者を、サーバーが認証する系。ブラウザ拡張や desktop のような public client は、自分で token を持つ形を [oidc-client](./oidc-client.md) が扱うので非適用。
- 守るもの: 安全とセキュリティ。盗まれたか推測されたセッションや、他のサイトから偽造された要求で、利用者として操作される。
- 判定:
  - access token や refresh token が、ブラウザのストレージや JavaScript から読める場所にある。
  - cookie が `Secure`、`HttpOnly`、`SameSite=Strict`（外部のサイトからの遷移で認証済みの画面を開く必要があるときだけ `Lax`）、`__Host-` の接頭辞（`Domain` なし）のどれかを欠く。認証の成功時と権限の変更時にセッションの識別子を作り直していないか、logout でサーバー側のセッションを失効させていない。
  - cookie で認証する状態の変更が、セッションに結び付けて専用のヘッダーで送る CSRF token の照合を経ずに処理されるか、CSRF token をセッションの失効で破棄していないか、cookie、URL、ログに載せている。
  - cookie を発行する origin が、HSTS（`Strict-Transport-Security`）を付けずに平文の HTTP への遷移を許している。
