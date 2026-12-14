# security

security は、信頼境界の外の主体から資産（個人情報、資格情報と鍵、金銭や権利の記録、他者の端末で動くコード）を守るために、攻撃面、伝送、権限、暗号、解釈系への入力をどう扱うかを決める規範の群である。
[authentication](../authentication/README.md)、[authorization](../authorization/README.md)、[secrets](../secrets/README.md)、[privacy](../privacy/README.md)、[supply-chain](../supply-chain/README.md) は、それぞれの資産と信頼境界に限った規範を持ち、この群にはどれにも入らない規範を置く。

どの規範が効くかは、各規範の前提を、系の性質（到達範囲、利用者、権限の差、tenant、成果物の流通、個人情報、法令や契約の要求）に照らして決める。
前提が成り立つ必須の規範は、系が小さいことを理由に外さない。
前提が成り立つ既定の規範の重さは [proportional-mechanisms](../scope/proportional-mechanisms.md) が決める。

## 規範

- [取り返せない資産を守る対策は、失ったときの影響に比例させて重ねる](./defense-in-depth.md) — 既定
- [信頼境界を越える伝送は相手を認証する暗号化経路で行う](./encrypted-transport.md) — 必須
- [実行の主体には用途に要る権限だけを与える](./least-privilege.md) — 必須
- [言語のメモリ安全の外に出る操作は最小の範囲に閉じ、安全な公開面の裏に置く](./memory-safety-boundary.md) — 必須
- [信頼境界の外へ開く入口は要るものだけにする](./minimal-attack-surface.md) — 必須
- [暗号は検証済みの標準の実装に任せる](./standard-cryptography.md) — 必須
- [外部由来の値は解釈系へ構造として渡す](./structured-interpreter-input.md) — 必須
