# ASP.NET Core

## 用途

HTTP の API を公開する server の骨格、HTTP の経路の横断処理（middleware）、BFF のセッションの保持、OIDC のクライアント。

## 採用

ASP.NET Core の Minimal API、組み込みの middleware、標準の cookie 認証、標準の OpenID Connect handler を既定にし、同じ用途に別の機構を重ねない。前提は、C# の実装単位が HTTP の surface を持つことである。

server の endpoint の登録は、公開契約の HTTP binding ごとに生成したものを `Program.cs` で合成する。認証と認可の順序、認証主体の決め方、BFF の token の保持、エラーの写像は [publication](./publication.md) が扱う。

## 判断基準

- 依存を組立点から handler へ注入でき、境界の横断処理を middleware で一括して積める。
- cookie の `Secure`、`HttpOnly`、`SameSite` を設定で強制できる。
- 認可コードと PKCE の flow を終端し、ID Token の署名、issuer、audience、nonce を検証できる。

## 撤回の契機

- 保守の停止、またはリリースポリシーの変更で採用している .NET の版の支援が切れる。
- Minimal API の endpoint を生成した登録で合成できなくなる。
