# Duende.AccessTokenManagement

## 用途

利用者の代理で API を呼ぶ BFF が、サーバー側に保持する token を期限の前に更新する。

## 採用

Duende.AccessTokenManagement を既定にする。前提は、BFF が利用者の代理で API を呼ぶことである。代理で呼ばない BFF には非適用で、登録しない（[publication](./publication.md)）。Duende の商用製品（BFF、IdentityServer）には踏み込まない。

## 判断基準

- token set と期限をサーバー側に保持し、更新で得た token set を同じセッションに置き換えられる。

## 撤回の契機

- ライセンスかリリースポリシーの変更。
- セッションと token endpoint の互換が壊れる。
