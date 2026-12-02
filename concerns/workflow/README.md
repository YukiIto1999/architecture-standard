# workflow

workflow は、一つのコンテキストが所有する業務の目的を複数のコミットに分けて進めるとき、手順の所有、停止からの再開、中間の状態の扱いが正しく保たれる性質を扱う。
複数の集約にまたがる判断を一つのコミットに収められる業務の動作は、一つのコミットで行う（[principles/data](../../principles/data/README.md)、[transaction](../transaction/README.md)）。この概念は、コミットを分けた後の連鎖と停止を越える進行を扱い、進行を一つの use-case が所有できる場合にも効く。
進行の再開は少なくとも一度の実行で、段の効果を一度分にすること（[idempotent-operations](../resilience/idempotent-operations.md)）、持続する再試行の数え方（[retry-budget](../resilience/retry-budget.md)）、補償（[compensation](../resilience/compensation.md)）、行き止まり（[dead-letter-exit](../resilience/dead-letter-exit.md)）は [resilience](../resilience/README.md) が持つ。
独立した外部とのやり取りを含む場合も、進行の状態と完了の条件は、その進行を所有するコンテキストに閉じる。event の契約と配送は [messaging](../messaging/README.md) が持つ。

## 規範

- [先行する段の結果で分岐する連携は、一つの調整役が手順を持つ](./orchestration-choreography.md) — 既定
- [停止の後に途中から続ける進行は、進行の状態を段の完了と同じコミットで永続化する](./resumable-progress.md) — 必須
- [連鎖の中間の状態は型に持ち、通常の面には連鎖として成立した状態だけを出す](./intermediate-state-exposure.md) — 既定
