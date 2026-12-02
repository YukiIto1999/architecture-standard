# openidconnect

## 用途

OIDC の 認可コードと PKCE の flow を server で終端し、ID Token を検証するクライアント。

## 採用

openidconnect を既定にする。前提は、Rust の BFF が OIDC を終端すること。
callback で検証する項目と、代理で API を呼ばない場合に token を保持しないことは [oidc-client](../../concerns/authentication/oidc-client.md) に従う。
back-channel logout token の検証は [jsonwebtoken](./jsonwebtoken.md) が受け持つ。

## 判断基準

- コードと PKCE の flow を終端し、ID Token の署名、issuer、audience、nonce を検証できること。
- token の交換と更新を同じクライアントに閉じられること。

## 撤回の契機

- 保守の停止。
- 最新の stable toolchain で動かなくなること。
- 公開された脆弱性が公開版で解消されない状態が続くこと。
