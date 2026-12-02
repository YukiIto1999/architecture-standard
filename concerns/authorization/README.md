# authorization

authorization は、認証主体と資格情報のスコープに対して、操作と対象へのアクセスを許すかを決め、拒否した要求を保護対象に触れさせないための規範の群である。[security](../security/README.md) の下位にあり、既定の拒否と tenant の分離はここに置く。
主体の特定は [authentication](../authentication/README.md) が扱う。拒否のうち、説明責任のために記録が要るものは [audit-trail](../audit-trail/README.md) が扱う。

## 規範

| 規範 | 強さ |
|---|---|
| [認可は保護対象に触れる前に、操作と個々の対象の両方で評価する](./evaluate-at-entry.md) | 必須 |
| [一覧と検索は、許された行だけを問い合わせの条件で絞る](./filter-collections.md) | 必須 |
| [tenant は検証した資格情報から作り、全ての読み書きと非同期の仕事に含める](./tenant-isolation.md) | 必須 |
| [判定できない要求と、保護の定めのない入口は拒否する](./default-deny.md) | 必須 |
| [拒否の応答に、内部の情報と対象の存在を漏らさない](./opaque-denial.md) | 必須 |
| [業務の不変条件を、認可のポリシーだけに置かない](./business-rule-separation.md) | 必須 |
| [認可は入口ごとの宣言として表し、保護入口で強制する](./declarative-access-guards.md) | 既定 |
