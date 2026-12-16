# lifecycle

lifecycle は、プロセスの起動、停止、ヘルスチェック（liveness と readiness）をどう扱うかを決める規範のグループである。
起動、ローリングアップデート、停止、クラッシュの際にジョブとデータを失わず、外部からプロセスの状態を判断できるようにする。

停止時のキャンセルと待ち合わせ（join）の意味は [concurrency](../concurrency/README.md)、再実行の冪等性は [idempotency](../idempotency/README.md)、停止をまたぐ進行と再試行の状態は [workflow](../workflow/README.md)、スキーマの切り替えは [migration](../migration/README.md)、設定の検証は [configuration](../configuration/README.md) で定める。

- 対象: プロセスの起動、停止、ヘルスチェック
- 前提: 常に

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [シグナルのない停止の後も、コミット済みの状態と冪等な再実行で回復できる](./crash-tolerance.md) | 必須 | 受け付けたジョブか、`永続データ: 作り直せない` を扱うプロセス。 |
| [停止のシグナルで受付をやめ、ジョブをコミット済みか再実行できる状態にして終える](./graceful-shutdown.md) | 必須 | `実行形態: 常駐` で、ジョブを受けるか常駐処理を持つプロセス。 |
| [起動時に前提を確かめ、設定か前提が通らなければ処理を受ける前に止める](./fast-validated-startup.md) | 既定 | `実行形態: 常駐` のプロセス（サーバー、ワーカー、常駐のデスクトップアプリ）か、`実行形態: 都度起動` のプロセスで、外部の仕組みが起動の完了を見てローリングアップデートか配送を決めるもの。 |
| [liveness は自身の状態だけで判定し、外部依存は readiness で示す](./liveness-vs-readiness.md) | 既定 | `実行形態: 常駐` で、ヘルスチェックの応答を見て外部の仕組み（オーケストレーター、ロードバランサー）が再起動や配送を決める場合。 |

### 手段

- [crash-tolerance](./crash-tolerance.md)
  - [予約と内部のジョブを積むローカルキューは永続化し、旧バージョンの有無はストアの中身で確かめる](../../means/csharp/publication.md#予約と内部のジョブを積むローカルキューは永続化し旧バージョンの有無はストアの中身で確かめる)（means/csharp/publication.md）
  - [OS による中断と強制終了の後は、コミット済みの状態から回復する](../../means/skeleton/runtimes/mobile/layout.md#os-による中断と強制終了の後はコミット済みの状態から回復する)（means/skeleton/runtimes/mobile/layout.md）
  - [Chromium の Service Worker はリスナーを同期で登録し、状態を worker のグローバルに置かない](../../means/typescript/publication.md#chromium-の-service-worker-はリスナーを同期で登録し状態を-worker-のグローバルに置かない)（means/typescript/publication.md）
- [graceful-shutdown](./graceful-shutdown.md)
  - [deploy の実行基盤への委譲は、systemd のユニットの設定で宣言する](../../means/nixos.md#deploy-の実行基盤への委譲はsystemd-のユニットの設定で宣言する)（means/nixos.md）
  - [サービスの起動、監督、再起動、リソースの制限、定時の起動は実行基盤の宣言に置き、アプリケーションに再実装しない](../../means/skeleton/deploy/layout.md#サービスの起動監督再起動リソースの制限定時の起動は実行基盤の宣言に置きアプリケーションに再実装しない)（means/skeleton/deploy/layout.md）
  - [同梱した埋め込みの surface は composition が起動から終了後の後始末までを受け持ち、readiness が整う前と停止の後は要求を渡さない](../../means/skeleton/runtimes/README.md#同梱した埋め込みの-surface-は-composition-が起動から終了後の後始末までを受け持ちreadiness-が整う前と停止の後は要求を渡さない)（means/skeleton/runtimes/README.md）
  - [host は readiness を確かめてから要求を振り分け、停止時には実行中の要求の完了を待つ](../../means/skeleton/surfaces/embedded/layout.md#host-は-readiness-を確かめてから要求を振り分け停止時には実行中の要求の完了を待つ)（means/skeleton/surfaces/embedded/layout.md）
  - [組み立てと起動](../../means/skeleton/surfaces/server/layout.md#組み立てと起動)（means/skeleton/surfaces/server/layout.md）
- [liveness-vs-readiness](./liveness-vs-readiness.md)
  - [共有するマシンのデプロイの一覧は各デプロイの宣言から作り、反映は自分のデプロイのエンドポイントで確かめる](../../means/nixos.md#共有するマシンのデプロイの一覧は各デプロイの宣言から作り反映は自分のデプロイのエンドポイントで確かめる)（means/nixos.md）
  - [host は readiness を確かめてから要求を振り分け、停止時には実行中の要求の完了を待つ](../../means/skeleton/surfaces/embedded/layout.md#host-は-readiness-を確かめてから要求を振り分け停止時には実行中の要求の完了を待つ)（means/skeleton/surfaces/embedded/layout.md）
  - [組み立てと起動](../../means/skeleton/surfaces/server/layout.md#組み立てと起動)（means/skeleton/surfaces/server/layout.md）
  - [組み立てと起動](../../means/skeleton/surfaces/worker/layout.md#組み立てと起動)（means/skeleton/surfaces/worker/layout.md）

<!-- generated:end -->
