# security

security は、信頼境界の外の主体から資産（個人情報、資格情報と鍵、金銭や権利の記録、他者の端末で動くコード）を守る規範の群である。
[authentication](../authentication/README.md)、[authorization](../authorization/README.md)、[secrets](../secrets/README.md)、[privacy](../privacy/README.md) は、この群の下で、それぞれの資産と信頼境界に限った規範を持つ。このフォルダには、どの下位にも入らない規範（解釈系への受け渡し、権限、攻撃面、暗号、伝送）と、供給網の規範を置く。
どの規範が効くかは、各規範の前提を、系の性質（到達範囲、利用者、権限の差、tenant、成果物の流通、個人情報、法令や契約の要求）に照らして決める。前提が成り立つ必須の規範は、系が小さいことを理由に外さない。前提が成り立つ既定の規範の重さは [proportional-mechanisms](../../principles/construction/proportional-mechanisms.md) が決める。

## 規範

| 規範 | 強さ |
|---|---|
| [外部由来の値は解釈系へ構造として渡す](./structured-interpreter-input.md) | 必須 |
| [実行の主体には用途に要る権限だけを与える](./least-privilege.md) | 必須 |
| [信頼境界の外へ開く入口は要るものだけにする](./minimal-attack-surface.md) | 必須 |
| [取り返せない資産を守る対策は、失ったときの影響に比例させて重ねる](./defense-in-depth.md) | 既定 |
| [暗号は検証済みの標準の実装に任せる](./standard-cryptography.md) | 必須 |
| [言語のメモリ安全の外に出る操作は最小の範囲に閉じ、安全な公開面の裏に置く](./memory-safety-boundary.md) | 必須 |
| [信頼境界を越える伝送は相手を認証する暗号化経路で行う](./encrypted-transport.md) | 必須 |
| [依存する部品の版を固定する](./pinned-dependencies.md) | 必須 |
| [共有のビルドの cache には信頼した実行者だけが書き、既存の鍵を上書きさせない](./build-cache-integrity.md) | 必須 |
| [既知の脆弱性は影響と到達可能性で扱いを決める](./known-vulnerabilities.md) | 必須 |
| [主体の外へ配る成果物は、受け取る側が使う前に出所と改竄の無さを検証できる形で渡す](./supply-chain-assurance.md) | 必須 |
| [主体の外へ配った版は付け直さず、変えるときは新しい版を出す](./immutable-published-versions.md) | 必須 |
| [主体の外へ配るバイナリとイメージには、SBOM と provenance を添える](./distributed-artifact-provenance.md) | 既定 |
| [主体の外へ配った成果物には、修正を受け取る側へ届ける経路を持つ](./fix-delivery-for-distributed.md) | 既定 |
