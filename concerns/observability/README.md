# observability

observability は、運用する系の外への出力から内部の状態を推し量れることと、系が目標を満たしているかを確かめられることを保証する規範の群である。
観測（ログ、計測、トレース、エラー報告）は運用のための技術の事象で、業務の事実（[messaging](../messaging/README.md)）とも、説明責任の証跡（[audit-trail](../audit-trail/README.md)）とも別である。
観測に載せる個人情報は [minimize-personal-data](../privacy/minimize-personal-data.md)、相関の識別子の運び手は [context-propagation](../context-propagation/README.md) が扱う。
性能、容量、可用性の目標はここに置き、[resilience](../resilience/README.md) の対策と [optimize-after-measurement](../../principles/construction/optimize-after-measurement.md) はその目標を判断に使う。

## 規範

| 規範 | 強さ |
|---|---|
| [業務は業務の値だけで判断し、観測の出力は業務から切り離して、その成否を業務へ伝えない](./non-invasive-observation.md) | 必須 |
| [観測は名前と型の揃ったフィールドを持つ事象として出し、事後に絞り込める文脈と相関の識別子を載せる](./structured-events.md) | 既定 |
| [ログと計測の呼び出しは殻に置き、核は判断と途中の事実を値で返す](./shell-instrumentation.md) | 既定 |
| [運用する系は、性能、容量、可用性の目標を観測できる指標で定め、対策の要否をその目標で決める](./service-level-objectives.md) | 既定 |
