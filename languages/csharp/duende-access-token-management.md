# Duende.AccessTokenManagement

## 用途

利用者の代わりに API を呼ぶ BFF が、サーバー側に保持するトークンを期限の前に更新する。

## 採用

Duende.AccessTokenManagement を既定にする。前提は、BFF が利用者の代わりに API を呼ぶことである。利用者の代わりに呼ばない BFF には非適用で、登録しない（[publication](./publication.md)）。Duende の商用製品（BFF、IdentityServer）には踏み込まない。

## 判断基準

- トークンセットと期限をサーバー側に保持し、更新で得たトークンセットで同じセッションのトークンセットを置き換えられる。

## 撤回の契機

- ライセンスかリリースポリシーの変更。
- セッションとトークンエンドポイントの互換性が壊れる。
