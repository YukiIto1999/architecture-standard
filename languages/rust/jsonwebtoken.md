# jsonwebtoken

## 用途

OIDC の back-channel logout token の署名と claim の検証。

## 採用

jsonwebtoken を既定にし、暗号の provider は `aws_lc_rs` の feature にする。前提は、back-channel logout の受信先を identity provider に登録した BFF を持つこと。
検証の手順と誤りやすい点は [publication](./publication.md) が扱う。

## 判断基準

- JWKS の鍵から検証の鍵を作り、許可する algorithm を集合で限定して署名を検証できること。
- issuer、audience、期限を判定できること。
- 採用する OIDC のクライアントが、logout token の検証を公開の API に持たないこと。

## 撤回の契機

- 保守の停止。
- [openidconnect](./openidconnect.md) が logout token の検証を公開の API で提供すること。
- 既知の脆弱性の検査を通る provider が無くなること。
