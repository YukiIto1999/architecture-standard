# workflow

workflow は、複数のステップにまたがる進行をどう調整し、止まった後にどう続けるかを決める規範のグループである。
一つのコンテキストが所有する業務の目的を複数のコミットに分けて進めるとき、手順の所有、停止からの再開、補償、中間の状態の扱いを正しく保つ。
定時ジョブについて、停止中に過ぎた予定と、前回の実行との重なりもここで扱う。

複数の集約にまたがる判断を一つのコミットに収められる業務の動作は、一つのコミットで行う（[consistency](../consistency/README.md)）。
このグループは、コミットを分けた後の連鎖と、停止をまたぐ進行を扱い、進行を一つの use-case が所有できる場合にも適用される。
進行の再開は少なくとも一度の実行（at-least-once）であり、ステップの副作用が一度だけ起きるようにすることは [idempotency](../idempotency/README.md)、持続する再試行の数え方は [retry-budget](../resilience/retry-budget.md)、デッドレターキューは [dead-letter-exit](../messaging/dead-letter-exit.md) が扱う。

独立した外部とのやり取りを含む場合も、進行の状態と完了の条件は、その進行を所有するコンテキストに閉じる。
イベントの契約と配信は [messaging](../messaging/README.md) が扱う。

- 対象: 複数のステップにまたがる進行の調整と、止まった後の再開
- 前提: 常に

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [コミットを分けた連鎖の失敗は、完了したステップを逆順に補償して収め、打ち消せないステップは最後に置く](./compensation.md) | 必須 | コミットを分けた連鎖。 |
| [定時のジョブは、停止中に過ぎた予定時刻を再開の後に数え上げ、必要な分を実行するか、捨ててよいと決めた分だけを捨てる](./missed-schedule-recovery.md) | 必須 | 定時の実行があり、過ぎた予定時刻の実行が業務上必要なジョブ（締めの集計、期限の通知、定期の請求）があるシステム。 |
| [停止の後に途中から続ける進行は、進行の状態をステップの完了と同じコミットで永続化する](./resumable-progress.md) | 必須 | 複数のコミットにまたがり、停止の後に最初からやり直すと副作用が重複するか、やり直しのコストが許容を超える進行。 |
| [連鎖の中間の状態は型で表し、通常の UI や API には連鎖として成立した状態だけを出す](./intermediate-state-exposure.md) | 既定 | コミットを分けた連鎖の状態を読み取る UI や API。 |
| [先行するステップの結果で分岐する連携は、一つの調整役が手順を管理する](./orchestration-choreography.md) | 既定 | 複数のステップにまたがる連携。 |
| [定時のジョブは、前回の実行と重なったときの扱いをジョブごとに決め、多数のジョブの起動を同じ時刻に集めない](./scheduled-run-overlap.md) | 既定 | 定時に起動するジョブがあるシステム。 |

### 手段

- [missed-schedule-recovery](./missed-schedule-recovery.md)
  - [schedule は、起動の宣言にある周期の式から予定時刻を得て、予定時刻のキーと処理済みの予定時刻を冪等性を記録するストアに置く](../../means/skeleton/surfaces/worker/layout.md#schedule-は起動の宣言にある周期の式から予定時刻を得て予定時刻のキーと処理済みの予定時刻を冪等性を記録するストアに置く)（means/skeleton/surfaces/worker/layout.md）
- [resumable-progress](./resumable-progress.md)
  - [外部の副作用は port を通し、停止をまたぐ再試行の状態は進行の状態として port から永続化する](../../means/skeleton/core/application.md#外部の副作用は-port-を通し停止をまたぐ再試行の状態は進行の状態として-port-から永続化する)（means/skeleton/core/application.md）
- [orchestration-choreography](./orchestration-choreography.md)
  - [ワークフローは独立した進行の責務があるときだけ置き、use-case の公開エントリポイントを呼ぶ](../../means/skeleton/core/application.md#ワークフローは独立した進行の責務があるときだけ置きuse-case-の公開エントリポイントを呼ぶ)（means/skeleton/core/application.md）

<!-- generated:end -->
