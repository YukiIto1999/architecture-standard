# workflow

workflow は、複数の段にまたがる進行をどう調整し、止まった後にどう続けるかを決める規範の群である。
一つのコンテキストが所有する業務の目的を複数のコミットに分けて進めるとき、手順の所有、停止からの再開、補償、中間の状態の扱いを正しく保つ。
定時の仕事の、停止中に過ぎた予定もここで扱う。

複数の集約にまたがる判断を一つのコミットに収められる業務の動作は、一つのコミットで行う（[consistency](../consistency/README.md)）。
この群は、コミットを分けた後の連鎖と停止を越える進行を扱い、進行を一つの use-case が所有できる場合にも効く。
進行の再開は少なくとも一度の実行で、段の効果を一度分にすることは [idempotency](../idempotency/README.md)、持続する再試行の数え方は [retry-budget](../resilience/retry-budget.md)、行き止まりは [dead-letter-exit](../messaging/dead-letter-exit.md) が持つ。

独立した外部とのやり取りを含む場合も、進行の状態と完了の条件は、その進行を所有するコンテキストに閉じる。
event の契約と配送は [messaging](../messaging/README.md) が持つ。

## 規範

- [先行する段の結果で分岐する連携は、一つの調整役が手順を持つ](./orchestration-choreography.md) — 既定
- [連鎖の中間の状態は型に持ち、通常の面には連鎖として成立した状態だけを出す](./intermediate-state-exposure.md) — 既定
- [停止の後に途中から続ける進行は、進行の状態を段の完了と同じコミットで永続化する](./resumable-progress.md) — 必須
- [コミットを分けた連鎖の失敗は、完了した段を逆順に補償して収め、打ち消せない段は最後に置く](./compensation.md) — 必須
- [定時の仕事は、停止中に過ぎた予定時刻を再開の後に数え上げ、要る分を実行するか、捨ててよいと決めた分だけを捨てる](./missed-schedule-recovery.md) — 必須
