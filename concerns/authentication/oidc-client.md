## OIDC のクライアントは、認可コードと PKCE で token を得て ID Token を検証し、使う token だけを持つ

OIDC で利用者を認証するクライアントは、認可コードの flow と PKCE で token を得て、ID Token を検証してから利用者を特定する。access token と refresh token は、利用者の代理で API を呼ぶときだけ保持し、保持しない token は漏洩の面にしない。
public client（ブラウザ拡張、desktop、モバイル、CLI のように、配った成果物の中で動くクライアント）は client secret を持たない。配った成果物の secret は誰でも取り出せる。
login、callback、logout の受信のような認証のプロトコルの入口は、業務の操作ではない。匿名で受ける入口として扱い（[default-deny](../authorization/default-deny.md)）、正しさはこの規範の検証で守る。

- 強さ: 必須
- 前提: OIDC か OAuth 2.0 のクライアントになる系。confidential client（サーバー、BFF）と public client の両方。安全の要件は [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700.html)、[OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html)、public client は [RFC 8252](https://www.rfc-editor.org/rfc/rfc8252.html) を参照で採る。
- 守るもの: 安全とセキュリティ。偽造か横取りされた応答から他人として認証されるか、成果物から取り出した secret や、使わない token が漏洩の面として残る。
- 判定:
  - implicit grant か password grant を使っているか、PKCE を使っていないか、認可の応答を登録した redirect URI との完全一致と `state` の照合なしに受けている。
  - ID Token の署名、issuer、audience、期限、nonce、`at_hash`（あるとき）のどれかを検証していない。
  - 利用者の代理で API を呼ばないのに access token か refresh token を保持しているか、ID Token を logout の `id_token_hint` 以外の用途で保持しているか、保持する token の更新が一つに制御されていない。
  - public client の成果物に client secret が入っているか、token をページのスクリプトか他のプロセスが読める場所に置いている。
