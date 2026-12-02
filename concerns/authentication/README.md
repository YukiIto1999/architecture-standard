# authentication

authentication は、信頼境界で資格情報を検証し、要求している主体（認証主体）を特定するまでの規範の群である。[security](../security/README.md) の下位にある。
主体に操作と対象を許すかは [authorization](../authorization/README.md)、資格情報の保管と寿命は [secrets](../secrets/README.md) が扱う。

## 規範

| 規範 | 強さ |
|---|---|
| [資格情報は信頼境界ごとに一箇所で検証してから主体を特定する](./credential-to-subject.md) | 必須 |
| [業務の処理へは認証の型でなく、操作に要る業務の識別子を渡す](./subject-as-business-input.md) | 既定 |
| [ブラウザのセッションは推測できない cookie で持ち、状態の変更は偽造を拒む](./browser-session.md) | 必須 |
| [OIDC のクライアントは、認可コードと PKCE で token を得て ID Token を検証し、使う token だけを持つ](./oidc-client.md) | 必須 |
| [identity provider での logout の後にセッションが使える期間を限る](./idp-logout-bounds-session.md) | 必須 |
| [悪用されると影響の大きい操作の直前に、本人であることを確かめ直す](./reconfirm-high-impact-operations.md) | 既定 |
