# lifecycle

lifecycle は、プロセスの起動、停止、生存と準備をどう扱うかを決める規範の群である。
起動、入れ替え、停止、突然死で仕事とデータを失わず、外からプロセスの状態を判断できるようにする。

停止の時の取り消しと合流の意味は [concurrency](../concurrency/README.md)、再実行の冪等は [idempotency](../idempotency/README.md)、停止を越える進行と再試行の状態は [workflow](../workflow/README.md)、スキーマの切り替えは [migration](../migration/README.md)、設定の検証は [configuration](../configuration/README.md) が持つ。

## 規範

- [合図のない停止の後も、コミット済みの状態と冪等な再実行で回復できる](./crash-tolerance.md) — 必須
- [起動時に設定と前提の全体を検証し、失敗したら処理を受ける前に止める](./fast-validated-startup.md) — 既定
- [停止の合図で受付をやめ、仕事をコミット済みか再実行できる状態にして終える](./graceful-shutdown.md) — 必須
- [生存は自身の状態だけで判定し、外部依存は準備で示す](./liveness-vs-readiness.md) — 既定
