# privacy

privacy は、本人以外の個人情報を目的に要る範囲だけで持ち、期限か請求で全ての写しから消せるようにする規範の群である。[security](../security/README.md) の下位にある。
消せる形の関係の設計は [erasable-values-apart](../persistence/erasable-values-apart.md) が扱う。同意、目的外利用、第三者提供、本人からの開示の請求など、法令が定める義務の判定は、プロジェクトが適用する法令に照らして行う。

## 規範

| 規範 | 強さ |
|---|---|
| [個人情報は目的に要る項目だけを持ち、観測には識別子で載せる](./minimize-personal-data.md) | 必須 |
| [個人情報には保持の期限を定め、全ての写しから消せる形に置く](./retention-and-erasure.md) | 必須 |
