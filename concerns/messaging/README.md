# messaging

messaging は、非同期の連携（イベント、受信、配送、デッドレターキュー）をどう作るかを決める規範のグループである。
配送が重複し、遅れ、順序が入れ替わっても、消費の結果と契約を正しく保つ。
コミットの後の外部への副作用（outbox）と、受領したジョブのデッドレターキューもここに置く。
長くかかる操作を受付と状態のリソースで返すことと、外へ送る Webhook の配信の保証も、同期の応答から切り離した連携としてここで扱う。

連携には二種類あり、適用される規範が違う。

| 種類 | 例 | 適用される規範 |
|---|---|---|
| 内部の非同期処理 | 同じコンテキストのジョブ、後で処理するドメインイベント | 消費の冪等、順序、受領。デプロイをまたいでキューに古い形で残るジョブがあれば、形の変え方も適用される |
| 公開イベント | コンテキストの外へ公開する統合イベント | 上に加えて、内部の型との分離と形の変え方 |

配送は少なくとも一度である。
消費の重複の見分けは [idempotency](../idempotency/README.md)、再試行の数え方は [retry-budget](../resilience/retry-budget.md)、イベントの形の変え方は [event-contract-versioning](../compatibility/event-contract-versioning.md) が扱う。
複数のコミットをまたぐ手順の所有は [workflow](../workflow/README.md) が扱う。

- 対象: 非同期の連携（イベント、受信、配送、デッドレターキュー）
- 前提: 常に

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [受領したジョブは完了させるかデッドレターキューに残し、黙って捨てない](./dead-letter-exit.md) | 必須 | 受領を呼び出し側へ返したジョブか、受領を前提に上流が記録を消したジョブ。 |
| [順序は同じ集約のバージョンの並びでだけ保証し、古いバージョンや欠落で差分や事実を黙って失わない](./per-aggregate-ordering.md) | 必須 | 集約の状態の変化をイベントで受けるコンシューマー。 |
| [コミットした状態に伴う外部への副作用は、コミットの後に起こし、コミットがあれば少なくとも一度は起きるようにする](./post-commit-effects.md) | 必須 | 状態をデータストアにコミットし、その状態に伴う副作用をデータストアの外へ出す変更。 |
| [同期で完結する連携は同期の呼び出しにし、時間的な分離が要るときだけイベントにする](./async-only-events.md) | 既定 | 二つの処理の間の連携の方式を選ぶ箇所（同じコンテキストの中、コンテキストの間、独立した外部とのやり取り）。 |
| [公開するイベントは、内部のイベントと別の型と契約にする](./domain-integration-events.md) | 既定 | コンテキストの外にコンシューマーがいるイベント。 |
| [上流の再配送に頼れない受信は、ペイロードをコンシューマーのデータストアにコミットしてから受領を返す](./durable-receipt.md) | 既定 | 受領を返したジョブを失えない消費で、上流の再配送に頼れないこと（再配送しない Webhook、保持期間の短いブローカー、ACK の期限より長い処理、プロセスの中のキュー）。 |
| [呼び出しの期限より長くかかる操作は、受付と状態を読めるリソースを返し、完了まで応答を待たせない](./long-running-operations.md) | 既定 | 呼び出しのインターフェース（HTTP、RPC）を提供し、操作の完了が呼び出しの期限かプロキシの時間の上限より長くかかりうるシステム。 |
| [外へ送る Webhook は少なくとも一度の配信と順序を保証しないことを契約に書き、取りこぼしを取り戻す一覧を併せて提供する](./outbound-webhook-delivery.md) | 既定 | `外部の利用者: いる` で、システムが自分の変化を外の受け手へ Webhook（受け手が登録した宛先への HTTP の送信）で知らせる。 |
| [コミットの後の副作用は、状態と同じコミットでアウトボックスに要求として記録し、別の配信処理から起こす](./transactional-outbox.md) | 既定 | [post-commit-effects](./post-commit-effects.md) が適用され、状態と副作用の要求を同じデータストアの一つのトランザクションで書けること。 |

### 手段

- [dead-letter-exit](./dead-letter-exit.md)
  - [上流の再配送に頼れない受信は、ペイロードをコンシューマーのデータストアにコミットしてから受領を返す](./durable-receipt.md)（concerns/messaging/durable-receipt.md）
  - [Wolverine の受信は durable inbox にコミットしてから受領を返し、デコードと検証をハンドラーの業務処理より前に置く](../../means/csharp/publication.md#wolverine-の受信は-durable-inbox-にコミットしてから受領を返しデコードと検証をハンドラーの業務処理より前に置く)（means/csharp/publication.md）
  - [apalis の worker では、並行度を `concurrency` のレイヤーに、停止を `Monitor` に所有させる](../../means/rust/coordination.md#apalis-の-worker-では並行度を-concurrency-のレイヤーに停止を-monitor-に所有させる)（means/rust/coordination.md）
  - [業務上の時刻の予約は、予約時刻と冪等キーを持つジョブとして永続化したキューに置く](../../means/skeleton/surfaces/worker/layout.md#業務上の時刻の予約は予約時刻と冪等キーを持つジョブとして永続化したキューに置く)（means/skeleton/surfaces/worker/layout.md）
- [post-commit-effects](./post-commit-effects.md)
  - [コミットの後の副作用は、状態と同じコミットでアウトボックスに要求として記録し、別の配信処理から起こす](./transactional-outbox.md)（concerns/messaging/transactional-outbox.md）
- [domain-integration-events](./domain-integration-events.md)
  - [コンテキスト間の統合イベントは、送信側のアウトボックスから libs の配信の仕組みへ配線する](../../means/skeleton/core/composition.md#コンテキスト間の統合イベントは送信側のアウトボックスから-libs-の配信の仕組みへ配線する)（means/skeleton/core/composition.md）
  - [ドメインイベントは遷移の結果の値にとどめ、保持と配送は application と infrastructure に置く](../../means/skeleton/core/domain.md#ドメインイベントは遷移の結果の値にとどめ保持と配送は-application-と-infrastructure-に置く)（means/skeleton/core/domain.md）
- [durable-receipt](./durable-receipt.md)
  - [Wolverine の受信は durable inbox にコミットしてから受領を返し、デコードと検証をハンドラーの業務処理より前に置く](../../means/csharp/publication.md#wolverine-の受信は-durable-inbox-にコミットしてから受領を返しデコードと検証をハンドラーの業務処理より前に置く)（means/csharp/publication.md）
  - [上流の再配送に頼れない受信は、apalis-postgres へプッシュしてコミットしてから受領を返す](../../means/rust/publication.md#上流の再配送に頼れない受信はapalis-postgres-へプッシュしてコミットしてから受領を返す)（means/rust/publication.md）
- [transactional-outbox](./transactional-outbox.md)
  - [業務の更新に伴う送信は、use-case が開いたトランザクションに Wolverine のアウトボックスを参加させて積む](../../means/csharp/publication.md#業務の更新に伴う送信はuse-case-が開いたトランザクションに-wolverine-のアウトボックスを参加させて積む)（means/csharp/publication.md）
  - [SQLx の Transaction はスコープの port の実装に閉じ込め、一つの業務操作を同じ Transaction に書く](../../means/rust/connection.md#sqlx-の-transaction-はスコープの-port-の実装に閉じ込め一つの業務操作を同じ-transaction-に書く)（means/rust/connection.md）
  - [コンテキスト間の統合イベントは、送信側のアウトボックスから libs の配信の仕組みへ配線する](../../means/skeleton/core/composition.md#コンテキスト間の統合イベントは送信側のアウトボックスから-libs-の配信の仕組みへ配線する)（means/skeleton/core/composition.md）

<!-- generated:end -->
