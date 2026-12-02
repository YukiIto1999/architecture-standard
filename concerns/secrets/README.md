# secrets

secrets は、取得した値だけで認証や権限を行使できる値（パスワード、API キー、token、私有鍵、暗号の鍵）を、使う部品の外へ出さず、保管し、寿命と失効を持たせる規範の群である。[security](../security/README.md) の下位にあり、鍵の保管と回転はここに置く。
公開の識別子や接続先、公開のクライアント ID のように、それだけでは権限を持たない値は secret でない。暗号の方式の選択は [standard-cryptography](../security/standard-cryptography.md)、設定の読み込みは [configuration](../configuration/README.md) が扱う。

## 規範

| 規範 | 強さ |
|---|---|
| [secret の値を、それを使う部品の外へ出さない](./sealed-secret-type.md) | 必須 |
| [secret は平文で保存せず、設定には参照を置く](./secret-storage.md) | 必須 |
| [secret には期限と失効の手段を持たせ、手元の破棄と発行元での失効を区別する](./secret-lifecycle.md) | 既定 |
| [資格情報を発行する応答は、受信者とスコープを検証し、cache させない](./credential-issuance.md) | 必須 |
