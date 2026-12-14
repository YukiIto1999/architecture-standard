# messaging

messaging は、非同期の連携（event、受信、配送、行き止まり）をどう作るかを決める規範の群である。
配送が重複し、遅れ、順序が入れ替わっても、消費の結果と契約を正しく保つ。
コミットの後の外部効果（outbox）と、受領した仕事の行き止まりもここに置く。
長くかかる操作を受付と状態の資源で返すことと、外へ送る webhook の配達の約束も、同期の応答から切り離した連携としてここで扱う。

連携には二種類あり、効く規範が違う。

| 種類 | 例 | 効く規範 |
|---|---|---|
| 内部の非同期処理 | 同じコンテキストの job、後で処理する domain event | 消費の冪等、順序、受領。配備をまたいで queue に旧い形で残る仕事があれば、形の変え方も効く |
| 公開 event | コンテキストの外へ公開する integration event | 上に加えて、内部の型との分離と形の変え方 |

配送は少なくとも一度である。
消費の重複の見分けは [idempotency](../idempotency/README.md)、再試行の数え方は [retry-budget](../resilience/retry-budget.md)、event の形の変え方は [event-contract-versioning](../compatibility/event-contract-versioning.md) が持つ。
複数のコミットをまたぐ手順の所有は [workflow](../workflow/README.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [受領した仕事は完了させるか行き止まりに残し、黙って捨てない](./dead-letter-exit.md) | 必須 | 受領を呼び出し側へ返した仕事か、受領を前提に上流が記録を消した仕事。 |
| [順序は同じ集約の版の並びでだけ保証し、古い版や欠落で差分や事実を黙って失わない](./per-aggregate-ordering.md) | 必須 | 集約の状態の変化を event で受ける consumer。 |
| [コミットした状態に伴う外部効果は、コミットの後に起こし、コミットがあれば少なくとも一度は起きるようにする](./post-commit-effects.md) | 必須 | 状態をデータストアにコミットし、その状態に伴う効果をデータストアの外へ出す変更。 |
| [同期で完結する連携は同期の呼び出しにし、時間的な分離が要るときだけ event にする](./async-only-events.md) | 既定 | 二つの処理の間の連携の方式を選ぶ箇所（同じコンテキストの中、コンテキストの間、独立した外部とのやり取り）。 |
| [公開する event は、内部の event と別の型と契約にする](./domain-integration-events.md) | 既定 | コンテキストの外に消費者がいる event。 |
| [上流の再配送に頼れない受信は、payload を consumer のデータストアにコミットしてから受領を返す](./durable-receipt.md) | 既定 | 受領を返した仕事を失えない消費で、上流の再配送に頼れないこと（再配送しない webhook、保持期間の短い broker、ack の期限より長い処理、プロセスの中の queue）。 |
| [呼び出しの期限より長くかかる操作は、受付と状態を読める資源を返し、完了まで応答を待たせない](./long-running-operations.md) | 既定 | 呼び出しの面（HTTP、RPC）を持ち、操作の完了が呼び出しの期限か仲介の時間の上限より長くかかりうる系。 |
| [外へ送る webhook は少なくとも一度の配達と順序の無さを契約に書き、取りこぼしを取り戻す一覧を併せて出す](./outbound-webhook-delivery.md) | 既定 | `外の利用側: いる` で、系が自分の変化を外の受け手へ webhook（受け手が登録した宛先への HTTP の送信）で知らせる。 |
| [コミットの後の効果は、状態と同じコミットで outbox に要求として記録し、別の配送の処理から起こす](./transactional-outbox.md) | 既定 | [post-commit-effects](./post-commit-effects.md) が効き、状態と効果の要求を同じデータストアの一つのトランザクションで書けること。 |

### 手段

- [dead-letter-exit](./dead-letter-exit.md)
  - [Wolverine の受信は durable な inbox にコミットしてから受領を返し、decode と検証を handler の業務処理より前に置く](../../languages/csharp/publication.md#wolverine-の受信は-durable-な-inbox-にコミットしてから受領を返しdecode-と検証を-handler-の業務処理より前に置く)（languages/csharp/publication.md）
  - [apalis の worker は、並行度を concurrency の層で、停止を Monitor で所有させる](../../languages/rust/coordination.md#apalis-の-worker-は並行度を-concurrency-の層で停止を-monitor-で所有させる)（languages/rust/coordination.md）
  - [上流の再配送に頼れない受信は、payload を consumer のデータストアにコミットしてから受領を返す](./durable-receipt.md)（norms/messaging/durable-receipt.md）
  - [業務の時刻の予約は、予約時刻と冪等の鍵を持つ job として durable な queue に置く](../../structure/surfaces/worker/layout.md#業務の時刻の予約は予約時刻と冪等の鍵を持つ-job-として-durable-な-queue-に置く)（structure/surfaces/worker/layout.md）
- [post-commit-effects](./post-commit-effects.md)
  - [コミットの後の効果は、状態と同じコミットで outbox に要求として記録し、別の配送の処理から起こす](./transactional-outbox.md)（norms/messaging/transactional-outbox.md）
- [domain-integration-events](./domain-integration-events.md)
  - [コンテキストのあいだの integration event は、送信側の outbox から libs の配送の機構へ配線する](../../structure/core/composition.md#コンテキストのあいだの-integration-event-は送信側の-outbox-から-libs-の配送の機構へ配線する)（structure/core/composition.md）
  - [domain event は遷移の結果の値にとどめ、保持と配送は application と infrastructure に置く](../../structure/core/domain.md#domain-event-は遷移の結果の値にとどめ保持と配送は-application-と-infrastructure-に置く)（structure/core/domain.md）
- [durable-receipt](./durable-receipt.md)
  - [Wolverine の受信は durable な inbox にコミットしてから受領を返し、decode と検証を handler の業務処理より前に置く](../../languages/csharp/publication.md#wolverine-の受信は-durable-な-inbox-にコミットしてから受領を返しdecode-と検証を-handler-の業務処理より前に置く)（languages/csharp/publication.md）
  - [上流の再配送に頼れない受信は、apalis-postgres へ push してコミットしてから受領を返す](../../languages/rust/publication.md#上流の再配送に頼れない受信はapalis-postgres-へ-push-してコミットしてから受領を返す)（languages/rust/publication.md）
- [transactional-outbox](./transactional-outbox.md)
  - [業務の更新に伴う送信は、use-case が開いたトランザクションに Wolverine の outbox を参加させて積む](../../languages/csharp/publication.md#業務の更新に伴う送信はuse-case-が開いたトランザクションに-wolverine-の-outbox-を参加させて積む)（languages/csharp/publication.md）
  - [sqlx の Transaction はスコープの port の実装に閉じ、一つの業務動作を同じ Transaction に書く](../../languages/rust/connection.md#sqlx-の-transaction-はスコープの-port-の実装に閉じ一つの業務動作を同じ-transaction-に書く)（languages/rust/connection.md）
  - [コンテキストのあいだの integration event は、送信側の outbox から libs の配送の機構へ配線する](../../structure/core/composition.md#コンテキストのあいだの-integration-event-は送信側の-outbox-から-libs-の配送の機構へ配線する)（structure/core/composition.md）

<!-- generated:end -->
