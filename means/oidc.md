# OIDC

## ID Token は署名、iss、aud、exp、nonce、at_hash を検証してから利用者を特定し、ログアウトの id_token_hint のためにだけ保持する

コールバックで受け取った ID Token は、署名（発行者の公開鍵で、許可したアルゴリズムだけ）、`iss`、`aud`（と複数のときの `azp`）、`exp`、要求の開始時に渡した `nonce`、同時に受けたアクセストークンがあるときの `at_hash` を検証してから、利用者を特定する。
ID Token は、ログアウトの要求の `id_token_hint` に添える以外の用途で保持しない。

- 実現する: [idp-login-response](../concerns/authentication/idp-login-response.md)
- 判定:
  - ID Token の署名、`iss`、`aud`、`exp`、`nonce`、`at_hash`（あるとき）のどれかを検証していない。
  - ID Token を、ログアウトの `id_token_hint` 以外の用途で保持している。

### 根拠となる事実

- OpenID Connect Core 1.0 は、ID Token の検証として、`iss` が発行者と一致すること、`aud` が自分のクライアント ID を含むこと、署名の検証、`exp` が過ぎていないこと、要求に `nonce` を送ったときに値が一致することを求め、認可コードフローでアクセストークンと一緒に返る `at_hash` はあるときに検証するとする（OpenID Connect Core 1.0 §3.1.3.7、§3.1.3.8、https://openid.net/specs/openid-connect-core-1_0.html 、2026-12-17 確認）

## 利用者は iss と sub の組で特定し、email で特定しない

ID プロバイダーから受け取った利用者は、`iss` と `sub` の組で特定する。`sub` は発行者の中でだけ一意で、`email` と `preferred_username` は変わりうるか、別の発行者が同じ値を返しうる。信頼する `iss` は設定で限る。

- 実現する: [delegate-authentication](../concerns/authentication/delegate-authentication.md)
- 判定:
  - 利用者を `sub` だけか、`email` か `preferred_username` で特定している。
  - 受け付ける `iss` を限っていない。

## バックチャネルログアウトのトークンは typ、events、署名、iss、aud、iat を検証し、iss と sid（無ければ sub）でセッションを失効させる

バックチャネルログアウトを受けるなら、ログアウトトークンの署名、`iss`、`aud`、`iat`（と `exp` があればそれ）、`events` に `http://schemas.openid.net/event/backchannel-logout` があること、JWT の `typ` ヘッダーが `logout+jwt` であることを検証し、`nonce` を含むトークンは拒む。セッションは `iss` と `sid`（無ければ `sub`）で特定する。
`typ` の確認は仕様では推奨だが、必須にする。同じ発行者の他の JWT をログアウトトークンと取り違えて受理しないためである。`jti` による一度だけの受理は求めない（再送されても同じセッションの失効を繰り返すだけである）。
受信エンドポイントを ID プロバイダーへ登録しないなら、そのエンドポイントを公開しない。

- 実現する: [idp-logout-bounds-session](../concerns/authentication/idp-logout-bounds-session.md)
- 判定:
  - ログアウトトークンの署名、`iss`、`aud`、`iat`、`events`、`typ` のどれかを検証していないか、`nonce` を含むものを受理する。
  - `iss` と `sid`（無ければ `sub`）以外でセッションを特定している。
  - 登録していない受信エンドポイントを公開している。

### 根拠となる事実

- OpenID Connect Back-Channel Logout 1.0 は、ログアウトトークンに `iss`、`aud`、`iat`、`jti`、`events` を含め、`sid` か `sub` の少なくとも一方を含め、`nonce` を含めてはならないとし、受け手に署名、`iss`、`aud`、`iat`、`events`、`nonce` の不在の検証を求め、`typ` を `logout+jwt` にすることと、その確認を推奨する（OpenID Connect Back-Channel Logout 1.0 §2.4、§2.6、https://openid.net/specs/openid-connect-backchannel-1_0.html 、2026-12-17 確認）

## ID プロバイダーに求める認証の水準は acr_values で要求し、受け取った acr と amr を確かめる

多要素かフィッシングに耐える認証を ID プロバイダーに求めるときは、認証の要求の `acr_values`（か `claims` の `acr` の essential）で水準を要求し、受け取った ID Token の `acr` と `amr` が求めた水準と方式に当たることを確かめる。要求しただけでは、ID プロバイダーは低い水準で認証して返しうる。

- 実現する: [multi-factor](../concerns/authentication/multi-factor.md)
- 判定:
  - 権限の大きい利用者の認証で、受け取った `acr` か `amr` を確かめずに、求めた水準で認証されたとみなしている。

## 影響の大きい操作の前は auth_time を見て、古ければ max_age か prompt=login で認証し直させる

影響の大きい操作の直前に本人を確かめ直すときは、ID Token の `auth_time` を見て、決めた時間より古ければ、`max_age` か `prompt=login` を付けて ID プロバイダーへ認証し直させ、戻った `auth_time` を確かめる。

- 実現する: [reconfirm-high-impact-operations](../concerns/authentication/reconfirm-high-impact-operations.md)
- 判定:
  - 再認証を求めた後に、戻った ID Token の `auth_time` が新しくなったことを確かめていない。

## CI とデプロイの経路は、CI が発行する OIDC のトークンを相手の短命の資格情報と交換する

CI とデプロイの経路が外部のリソース（クラウド、パッケージレジストリ）へ書き込むときは、CI が実行ごとに発行する OIDC のトークンを、相手の ID 連携（クラウドのワークロード ID 連携、パッケージレジストリの Trusted Publishing）で短命の資格情報と交換する。相手は、受け入れる `sub` を、リポジトリ、ブランチか環境、ワークフローまで限る。

- 実現する: [short-lived-credentials](../concerns/secrets/short-lived-credentials.md)
- 判定:
  - ID 連携に対応する相手への書き込みに、CI に保管した長寿命の鍵かトークンを使っている。
  - 相手が受け入れる `sub` を、リポジトリだけで限り、ブランチか環境を限っていない。
