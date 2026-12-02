# evolution

evolution は、既にあるものをどう変えるかと、決定をいつ下すかの原則を置く。
変更は一段ずつ戻せる大きさで進め、変えた方針は同じ知識を持つ箇所へ波及させ、触れた範囲は改善し、目的と因果のない改善は分ける。
実在する利用側が依存する形は互換を保つか移行してから変え、名指しできる利用側がいなければ互換を作らない。互換を正本から契約の境界へ隔離する置き方は [compatibility-isolation](../separation/compatibility-isolation.md) が持つ。

## 規律

- [変更の一段は、安全網の緑を保ったまま、そのまま戻せる大きさにする](./incremental-reversible-change.md) — 既定
- [実在する利用側が依存する形は、互換を保つか、利用側を移行してから変える](./keep-contracts-for-real-consumers.md) — 必須
- [互換の仕組みは名指しできる実在の利用側のためにだけ作り、その利用側の消滅を撤去の条件にする](./compatibility-only-for-real-consumers.md) — 既定
- [方針の変更は同じ知識を持つ全箇所へ波及させ、旧い方式を残さない](./consistent-propagation.md) — 既定
- [触れた範囲は来たときより良くし、目的と因果のない改善は別の変更に分ける](./improve-touched-scope.md) — 既定
- [戻せる決定は速く下し、戻せない決定は、それを固定する実装の直前まで根拠を集めて決める](./defer-decisions.md) — 既定
- [使い捨ての実験は根拠を得るためだけに使い、採る案は設計へ戻して検証し、実験でも承認と信頼境界を緩めない](./throwaway-experiments.md) — 必須
