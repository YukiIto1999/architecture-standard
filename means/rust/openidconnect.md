# openidconnect

## 用途

OIDC の認可コードフローと PKCE をサーバーで終端し、ID Token を検証するクライアント。

## 採用

openidconnect を既定にする。前提は、Rust の BFF が OIDC を終端すること。
コールバックで検証する項目と、利用者の代わりに API を呼ばない場合にトークンを保持しないことは [oidc-client](../../concerns/authentication/oidc-client.md) に従う。
バックチャネルログアウトトークンの検証は [jsonwebtoken](./jsonwebtoken.md) が受け持つ。

## 判断基準

- 認可コードフローと PKCE を終端し、ID Token の署名、発行者、オーディエンス、ノンスを検証できること。
- トークンの交換と更新を同じクライアントの中で完結できること。

## 撤回の契機

- 保守の停止。
- 最新の `stable` のツールチェーンで動かなくなること。
- 公開された脆弱性がリリースで解消されない状態が続くこと。
