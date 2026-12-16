# lifecycle

lifecycle が守るのは、起動、ローリングアップデート、停止、クラッシュをまたいで、受け付けたジョブとコミットした状態を失わないことである。これが壊れると、停止の途中で受け付けたジョブが消え、前提を欠いたプロセスが処理を受けて途中で失敗し、依存先の一時的な不調でプロセスが再起動を繰り返す。
最適化するのは、プロセスを捨てて作り直せるものとして扱い、外部の仕組みがプロセスの状態を応答から判断して配送と再起動を決められることである。

- 対象: プロセスの起動、停止、ヘルスチェック（停止時のキャンセルと待ち合わせの意味は concurrency、再実行の冪等性は idempotency、停止をまたぐ進行と再試行の状態は workflow、スキーマの切り替えは migration、設定の検証は configuration）
- 前提: 常に

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| シグナルのない停止の後に、受け付けたジョブと状態をどう回復するか。 | [シグナルのない停止の後も、コミット済みの状態と冪等な再実行で回復できる](./crash-tolerance.md) | 必須 | 常に |
| 停止のシグナルを受けたプロセスは、受付と進行中のジョブをどう終えるか。 | [停止のシグナルで受付をやめ、ジョブをコミット済みか再実行できる状態にして終える](./graceful-shutdown.md) | 必須 | `実行形態: 常駐` |
| 起動時に前提と設定をいつ確かめ、通らなければどうするか。 | [起動時に前提を確かめ、設定か前提が通らなければ処理を受ける前に止める](./fast-validated-startup.md) | 既定 | 常に |
| ヘルスチェックで、再起動が要るかと処理を受けられるかを何で判定するか。 | [liveness は自身の状態だけで判定し、外部依存は readiness で示す](./liveness-vs-readiness.md) | 既定 | `実行形態: 常駐` |

### 手段

- [crash-tolerance](./crash-tolerance.md)
  - [予約と内部のジョブを積むローカルキューは永続化し、旧バージョンのメッセージがストアに残る間は旧バージョンを読む](../../means/csharp/publication.md#予約と内部のジョブを積むローカルキューは永続化し旧バージョンのメッセージがストアに残る間は旧バージョンを読む)（means/csharp/publication.md）
  - [OS による中断と強制終了の後は、コミット済みの状態から回復する](../../means/skeleton/runtimes/mobile/layout.md#os-による中断と強制終了の後はコミット済みの状態から回復する)（means/skeleton/runtimes/mobile/layout.md）
  - [Chromium の Service Worker はリスナーを同期で登録し、状態を worker のグローバルに置かない](../../means/typescript/publication.md#chromium-の-service-worker-はリスナーを同期で登録し状態を-worker-のグローバルに置かない)（means/typescript/publication.md）
- [graceful-shutdown](./graceful-shutdown.md)
  - [deploy の実行基盤への委譲は、systemd のユニットの設定で宣言する](../../means/nixos.md#deploy-の実行基盤への委譲はsystemd-のユニットの設定で宣言する)（means/nixos.md）
  - [サービスの起動、監督、再起動、計算資源の制限、定時の起動は実行基盤の宣言に置き、アプリケーションに再実装しない](../../means/skeleton/deploy/layout.md#サービスの起動監督再起動計算資源の制限定時の起動は実行基盤の宣言に置きアプリケーションに再実装しない)（means/skeleton/deploy/layout.md）
  - [同梱した埋め込みの surface は composition が起動から終了後の後始末までを受け持ち、readiness が整う前と停止の後は要求を渡さない](../../means/skeleton/runtimes/README.md#同梱した埋め込みの-surface-は-composition-が起動から終了後の後始末までを受け持ちreadiness-が整う前と停止の後は要求を渡さない)（means/skeleton/runtimes/README.md）
  - [host は readiness を確かめてから要求を振り分け、停止時には実行中の要求の完了を待つ](../../means/skeleton/surfaces/embedded/layout.md#host-は-readiness-を確かめてから要求を振り分け停止時には実行中の要求の完了を待つ)（means/skeleton/surfaces/embedded/layout.md）
  - [組み立てと起動](../../means/skeleton/surfaces/server/layout.md#組み立てと起動)（means/skeleton/surfaces/server/layout.md）
- [liveness-vs-readiness](./liveness-vs-readiness.md)
  - [共有するマシンのデプロイの一覧は各デプロイの宣言から作り、反映は自分のデプロイのエンドポイントで確かめる](../../means/nixos.md#共有するマシンのデプロイの一覧は各デプロイの宣言から作り反映は自分のデプロイのエンドポイントで確かめる)（means/nixos.md）
  - [host は readiness を確かめてから要求を振り分け、停止時には実行中の要求の完了を待つ](../../means/skeleton/surfaces/embedded/layout.md#host-は-readiness-を確かめてから要求を振り分け停止時には実行中の要求の完了を待つ)（means/skeleton/surfaces/embedded/layout.md）
  - [組み立てと起動](../../means/skeleton/surfaces/server/layout.md#組み立てと起動)（means/skeleton/surfaces/server/layout.md）
  - [組み立てと起動](../../means/skeleton/surfaces/worker/layout.md#組み立てと起動)（means/skeleton/surfaces/worker/layout.md）

<!-- generated:end -->
