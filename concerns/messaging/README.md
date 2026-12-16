# messaging

messaging が守るのは、配送が重複し、遅れ、順序が入れ替わり、受け手や送り手が止まっても、受領したジョブとコミットした状態に伴う知らせが失われず、消費の結果が正しく保たれることである。これが壊れると、呼び出し側が済んだと信じた書き込みや副作用が記録なく消え、外部の相手がコミットと食い違った状態を知り、プロジェクションが誤った状態のまま止まる。
最適化するのは、非同期にした連携で、送り手と受け手が互いの停止と内部の形の変更に左右されないことである。
判断の土台は、配送を少なくとも一度とみなし、受け手が重複、遅れ、順序の入れ替わりを前提にすることである。

- 対象: 非同期の連携（イベント、受信、配送、デッドレターキュー）と、コミットした状態に伴う外部への副作用を起こす時点（消費と再実行の重複の見分けは idempotency、複数のステップにまたがる進行の所有と再開は workflow、副作用をコアの外のどこに置くかは effects、イベントの形の変え方は contracts、受信の送信元の確かめ方は authentication、連携を同期の呼び出しにするかイベントにするかの選択とコンテキストの境界と関係とデプロイの単位の切り方は architecture）
- 前提: 常に

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 受領したジョブが完了しないとき、どう扱うか。 | [受領したジョブは完了させるかデッドレターキューに残し、黙って捨てない](./dead-letter-exit.md) | 必須 | 常に |
| イベントの順序を何で決め、古いバージョンと欠落をコンシューマーがどう扱うか。 | [順序は同じ集約のバージョンの並びでだけ保証し、古いバージョンや欠落で差分や事実を黙って失わない](./per-aggregate-ordering.md) | 必須 | 常に |
| コミットした状態に伴う外部への副作用を、いつ、どの保証で起こすか。 | [コミットした状態に伴う外部への副作用は、コミットの後に起こし、コミットがあれば少なくとも一度は起きるようにする](./post-commit-effects.md) | 必須 | `永続データ: 作り直せる / 作り直せない` |
| コンテキストの外へ公開するイベントを、内部のイベントとどう分けるか。 | [公開するイベントは、内部のイベントと別の型と契約にする](./domain-integration-events.md) | 既定 | 常に |
| 上流の再配送に頼れない受信で、受領をいつ返すか。 | [上流の再配送に頼れない受信は、ペイロードをコンシューマーのデータストアにコミットしてから受領を返す](./durable-receipt.md) | 既定 | 常に |
| 呼び出しの期限より長くかかる操作を、どう受け付け、結果をどう返すか。 | [呼び出しの期限より長くかかる操作は、受付と状態を読めるリソースを返し、完了まで応答を待たせない](./long-running-operations.md) | 既定 | `呼び出し元: 別プロセスか別マシン` |
| 外の受け手へ送る Webhook で、配信の何を保証し、届かなかった分をどう取り戻させるか。 | [外へ送る Webhook は少なくとも一度の配信と順序を保証しないことを契約に書き、取りこぼしを取り戻す一覧を併せて提供する](./outbound-webhook-delivery.md) | 既定 | `外部の利用者: いる` |
| コミットの後の副作用を、少なくとも一度起こす仕組みをどう作るか。 | [コミットの後の副作用は、状態と同じコミットでアウトボックスに要求として記録し、別の配信処理から起こす](./transactional-outbox.md) | 既定 | `永続データ: 作り直せる / 作り直せない` |

### 手段

- [dead-letter-exit](./dead-letter-exit.md)
  - [Wolverine の受信は durable inbox にコミットしてから受領を返し、デコードと検証をハンドラーの業務処理より前に置く](../../means/csharp/publication.md#wolverine-の受信は-durable-inbox-にコミットしてから受領を返しデコードと検証をハンドラーの業務処理より前に置く)（means/csharp/publication.md）
  - [apalis の worker では、並行度を `concurrency` のレイヤーに、停止を `Monitor` に所有させる](../../means/rust/coordination.md#apalis-の-worker-では並行度を-concurrency-のレイヤーに停止を-monitor-に所有させる)（means/rust/coordination.md）
- [domain-integration-events](./domain-integration-events.md)
  - [コンテキスト間の統合イベントは、送信側のアウトボックスから libs の配信の仕組みへ配線する](../../means/skeleton/core/composition.md#コンテキスト間の統合イベントは送信側のアウトボックスから-libs-の配信の仕組みへ配線する)（means/skeleton/core/composition.md）
  - [ドメインイベントは遷移の結果の値にとどめ、保持と配送は application と infrastructure に置く](../../means/skeleton/core/domain.md#ドメインイベントは遷移の結果の値にとどめ保持と配送は-application-と-infrastructure-に置く)（means/skeleton/core/domain.md）
- [durable-receipt](./durable-receipt.md)
  - [Wolverine の受信は durable inbox にコミットしてから受領を返し、デコードと検証をハンドラーの業務処理より前に置く](../../means/csharp/publication.md#wolverine-の受信は-durable-inbox-にコミットしてから受領を返しデコードと検証をハンドラーの業務処理より前に置く)（means/csharp/publication.md）
  - [上流の再配送に頼れない受信は、apalis-postgres へプッシュしてコミットしてから受領を返す](../../means/rust/publication.md#上流の再配送に頼れない受信はapalis-postgres-へプッシュしてコミットしてから受領を返す)（means/rust/publication.md）
- [long-running-operations](./long-running-operations.md)
  - [長くかかる操作の受付は 202 と状態のリソースの場所で返し、進行中の状態には Retry-After を付ける](../../means/http.md#長くかかる操作の受付は-202-と状態のリソースの場所で返し進行中の状態には-retry-after-を付ける)（means/http.md）
- [outbound-webhook-delivery](./outbound-webhook-delivery.md)
  - [外へ送る Webhook は受け手の 2xx の応答だけを配信済みとし、配信できなかった通知を配信管理へ渡す](../../means/http.md#外へ送る-webhook-は受け手の-2xx-の応答だけを配信済みとし配信できなかった通知を配信管理へ渡す)（means/http.md）
- [transactional-outbox](./transactional-outbox.md)
  - [業務の更新に伴う送信は、use-case が開いたトランザクションに Wolverine のアウトボックスを参加させて積む](../../means/csharp/connection.md#業務の更新に伴う送信はuse-case-が開いたトランザクションに-wolverine-のアウトボックスを参加させて積む)（means/csharp/connection.md）
  - [SQLx の Transaction はスコープの port の実装に閉じ込め、一つの業務操作を同じ Transaction に書く](../../means/rust/connection.md#sqlx-の-transaction-はスコープの-port-の実装に閉じ込め一つの業務操作を同じ-transaction-に書く)（means/rust/connection.md）
  - [コンテキスト間の統合イベントは、送信側のアウトボックスから libs の配信の仕組みへ配線する](../../means/skeleton/core/composition.md#コンテキスト間の統合イベントは送信側のアウトボックスから-libs-の配信の仕組みへ配線する)（means/skeleton/core/composition.md）

<!-- generated:end -->
