## identity provider での logout の後にセッションが使える期間を限る

identity provider（IdP）で利用者が logout するか無効にされた後も、クライアントのセッションは独立に生きている。その期間を限る。
IdP が back-channel logout を提供し、受信先を登録するなら、受信した logout token を検証してから該当するセッションを失効させる。登録しないなら受信先を公開せず、IdP での logout の後もセッションが使える上限を、セッションの絶対の期限（[session-lifetime](./session-lifetime.md)）として定める。
logout token の `typ`（`logout+jwt`）の確認は、仕様では推奨だが、この標準では求める。他の JWT を logout token と取り違えて受理させないためである。`jti` の一度だけの受理は求めない（再送は同じセッションの失効を繰り返すだけ）。

- 強さ: 必須
- 前提: OIDC のクライアントが自分のセッションを持つ系。仕様は [OpenID Connect Back-Channel Logout 1.0](https://openid.net/specs/openid-connect-backchannel-1_0.html) を参照で採る。
- 守るもの: 安全とセキュリティ。IdP で止めた利用者や盗まれたセッションが、上限なく使われ続けるか、偽の通知で他人のセッションが失効させられる。
- 判定:
  - back-channel logout の受信先が、logout token の署名、issuer、audience、期限、`events`、`typ` のどれかを検証していないか、nonce を持つものを受理するか、issuer と `sid`（無ければ `sub`）以外でセッションを特定している。
  - 受信先を登録していないのに公開しているか、登録していないのにセッションの絶対の期限がない。
