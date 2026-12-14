## 利用者の認証は identity provider に任せ、自前で持つなら資格情報の全寿命を引き受ける

利用者の認証は、組織の identity provider（IdP）か外部の IdP に、標準のプロトコル（OIDC など）で任せる。クライアントの側の形は [oidc-client](./oidc-client.md) が持つ。
認証を自前で持つと、資格情報の保管、総当たりの抑止、多要素、回復、漏洩した値の照合を、すべて系が負う（[password-rules](./password-rules.md)、[guessing-limits](./guessing-limits.md)、[multi-factor](./multi-factor.md)、[account-recovery](./account-recovery.md)）。一つでも欠けると、その経路が最も弱い入口になる。
任せるときは、どの IdP のどの発行者を信頼するか、IdP から受け取る属性（識別子、メール、所属）のうちどれを主体の特定に使うかを決める。主体は IdP の発行者と、その発行者の中で変わらない識別子（OIDC の `iss` と `sub`）の組で特定し、変わりうるメールアドレスで特定しない。

- 強さ: 既定
- 前提: `利用者: 限られた組織の人 / 不特定` の系で、利用者を認証するもの。
- 引き換え: IdP への依存と、その費用と可用性を受け入れる。IdP が止まると利用者は新しく認証できないので、運用者の経路は緊急の経路（[short-lived-credentials](../secrets/short-lived-credentials.md)）で補う。組織の IdP を持たない不特定の利用者に外部の IdP だけを求めると、そのアカウントを持たない利用者を締め出す。
- 判定:
  - 任せられる IdP があるのに、パスワードの保管と回復を自前で持ち、その判断を記録していない。
  - 利用者を、IdP の発行者を含まない識別子か、メールアドレスで特定している。
  - 信頼する発行者を限らず、どの IdP が発行した資格情報でも受け付けている。
