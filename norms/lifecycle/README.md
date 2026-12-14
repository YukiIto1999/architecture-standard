# lifecycle

lifecycle は、プロセスの起動、停止、生存と準備をどう扱うかを決める規範の群である。
起動、入れ替え、停止、突然死で仕事とデータを失わず、外からプロセスの状態を判断できるようにする。

停止の時の取り消しと合流の意味は [concurrency](../concurrency/README.md)、再実行の冪等は [idempotency](../idempotency/README.md)、停止を越える進行と再試行の状態は [workflow](../workflow/README.md)、スキーマの切り替えは [migration](../migration/README.md)、設定の検証は [configuration](../configuration/README.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [合図のない停止の後も、コミット済みの状態と冪等な再実行で回復できる](./crash-tolerance.md) | 必須 | 受け付けた仕事か、`永続データ: 作り直せない` を扱うプロセス。 |
| [停止の合図で受付をやめ、仕事をコミット済みか再実行できる状態にして終える](./graceful-shutdown.md) | 必須 | `動き方: 常駐する` で、仕事を受けるか常駐処理を持つプロセス。 |
| [起動時に設定と前提の全体を検証し、失敗したら処理を受ける前に止める](./fast-validated-startup.md) | 既定 | `動き方: 常駐する` のプロセス（サーバー、worker、常駐の desktop）か、`動き方: 呼ばれて終わる` のプロセスで、起動の完了を外の仕組みが見て入れ替えか配送を決めるもの。 |
| [生存は自身の状態だけで判定し、外部依存は準備で示す](./liveness-vs-readiness.md) | 既定 | `動き方: 常駐する` で、健全性の応答を見て外部の仕組み（オーケストレーター、ロードバランサー）が再起動や配送を決める場合。 |

### 手段

- [crash-tolerance](./crash-tolerance.md)
  - [予約と内部の仕事を積む local queue は durable にし、旧版の有無は store の中身で確かめる](../../languages/csharp/publication.md#予約と内部の仕事を積む-local-queue-は-durable-にし旧版の有無は-store-の中身で確かめる)（languages/csharp/publication.md）
  - [Chromium の service worker は listener を同期で登録し、状態を worker の global に置かない](../../languages/typescript/publication.md#chromium-の-service-worker-は-listener-を同期で登録し状態を-worker-の-global-に置かない)（languages/typescript/publication.md）
  - [OS による中断と強制終了の後は、コミット済みの状態から回復する](../../structure/runtimes/mobile/layout.md#os-による中断と強制終了の後はコミット済みの状態から回復する)（structure/runtimes/mobile/layout.md）
- [graceful-shutdown](./graceful-shutdown.md)
  - [サービスの起動、監督、再起動、資源の制限、定時の起動は実行基盤の宣言に置き、アプリケーションに再実装しない](../../structure/deploy/layout.md#サービスの起動監督再起動資源の制限定時の起動は実行基盤の宣言に置きアプリケーションに再実装しない)（structure/deploy/layout.md）
  - [host は準備の完了を確かめてから要求を振り分け、停止では実行中の要求を待つ](../../structure/surfaces/embedded/layout.md#host-は準備の完了を確かめてから要求を振り分け停止では実行中の要求を待つ)（structure/surfaces/embedded/layout.md）
  - [組み立てと起動](../../structure/surfaces/server/layout.md#組み立てと起動)（structure/surfaces/server/layout.md）
  - [deploy の実行基盤への委譲は、systemd の unit の設定で宣言する](../../tools/platforms/nixos.md#deploy-の実行基盤への委譲はsystemd-の-unit-の設定で宣言する)（tools/platforms/nixos.md）
- [liveness-vs-readiness](./liveness-vs-readiness.md)
  - [host は準備の完了を確かめてから要求を振り分け、停止では実行中の要求を待つ](../../structure/surfaces/embedded/layout.md#host-は準備の完了を確かめてから要求を振り分け停止では実行中の要求を待つ)（structure/surfaces/embedded/layout.md）
  - [組み立てと起動](../../structure/surfaces/server/layout.md#組み立てと起動)（structure/surfaces/server/layout.md）
  - [組み立てと起動](../../structure/surfaces/worker/layout.md#組み立てと起動)（structure/surfaces/worker/layout.md）
  - [共有する計算機の配備の一覧は各配備の宣言から作り、反映は自分の配備の面で確かめる](../../tools/platforms/nixos.md#共有する計算機の配備の一覧は各配備の宣言から作り反映は自分の配備の面で確かめる)（tools/platforms/nixos.md）

<!-- generated:end -->
