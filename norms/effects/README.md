# effects

effects は、副作用をどこに置き、どう表すかを決める規範の群である。
業務の判断は副作用のない核に集めて入出力を外側の殻に置き、処理が核に属するかは推移的な呼び出し先の実際の効果で決める。
値は不変に扱い、処理を変換の合成で組む。
効果システムは必須の機構ではなく、前提が成り立つときの既定のやり方である。

処理の結末（想定内の失敗、欠陥、取り消し）の表し方は [failures](../failures/README.md)、取り消し、期限、合流、資源の意味は [concurrency](../concurrency/README.md) が持つ。

## 語

| 語 | 意味 |
|---|---|
| 実行境界 | host やランタイムが効果を呼び出して実行する入口（プロセスの main、要求の handler、UI の event handler、listener など）。配線を一箇所に集める組立点（[composition-root](../modularity/composition-root.md)）とは別の語で、一つのプロセスに実行境界は複数ありうる |

## 規範

- [業務の判断を副作用のない核に集め、入出力を外側の殻に置く](./effects-at-boundaries.md) — 既定
- [処理が核に属するかは、推移的な呼び出し先の実際の効果で決める](./transitive-effect-classification.md) — 既定
- [効果システムを採るなら、効果は遅延した記述にして実行境界でだけ実行する](./effect-system.md) — 既定
- [値は不変に扱い、処理を入力から出力を返す変換の合成で組む](./immutable-transformations.md) — 既定
