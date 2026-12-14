# reliability

reliability は、可用性と復旧の目標を何で決め、どう守るかを決める規範の群である。
性能、容量、可用性の目標を観測できる指標で定めて対策の要否をその目標で決め、作り直せない正本は実際に復元できることを確かめる。

障害への耐え方は [resilience](../resilience/README.md)、観測の形は [observability](../observability/README.md) が持つ。
[optimize-after-measurement](../scope/optimize-after-measurement.md) は、この目標を最適化の判断に使う。

## 規範

- [運用する系は、性能、容量、可用性の目標を観測できる指標で定め、対策の要否をその目標で決める](./service-level-objectives.md) — 既定
- [作り直せない正本は、別の故障の範囲に置いたバックアップから実際に復元できることを確かめる](./restorable-backups.md) — 必須
