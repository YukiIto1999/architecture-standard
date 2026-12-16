# WebAuthn

## パスキー一つを多要素とみなすのは、利用者検証を required で求め、応答の UV フラグが立つときだけにする

パスキーかセキュリティキーの認証一つで多要素とみなすときは、登録と認証の要求で `userVerification: "required"` を指定し、応答の認証器データの UV フラグが立つことをサーバー側で確かめる。UV が立たない応答は単要素の認証として扱い、多要素が必要な操作の前には別の要素を求める。

- 実現する: [multi-factor](../concerns/authentication/multi-factor.md)
- 判定:
  - UV フラグを確かめずに、公開鍵の認証器一つの認証を多要素として扱う。

## 鍵が端末から出ないことを求める利用者には、BE フラグと構成証明で同期できるパスキーを拒む

鍵が端末から出ないことが必要だと決めた利用者の登録では、応答の認証器データの BE（backup eligible）フラグが立つ認証器と、構成証明で端末に縛られた鍵と確かめられない認証器を拒む。BE は登録の後に変わらないので、登録の時点で決まる。

- 実現する: [multi-factor](../concerns/authentication/multi-factor.md)
- 判定:
  - 鍵が端末から出ないことが必要だと決めた利用者に、BE フラグが立つ認証器の登録を許している。

### 根拠となる事実

- W3C の Web Authentication Level 3 は、認証器データのフラグとして、利用者の確認を表す UV、同期できる資格情報であることを表す BE（backup eligibility）とその時点のバックアップを表す BS を定め、BE の値は資格情報の作成の後に変わらないとする（Web Authentication: An API for accessing Public Key Credentials Level 3 §6.1、https://www.w3.org/TR/webauthn-3/ 、2026-12-17 確認）
