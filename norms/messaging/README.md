# messaging

messaging は、非同期の連携（event、受信、配送、行き止まり）をどう作るかを決める規範の群である。
配送が重複し、遅れ、順序が入れ替わっても、消費の結果と契約を正しく保つ。
コミットの後の外部効果（outbox）と、受領した仕事の行き止まりもここに置く。

連携には二種類あり、効く規範が違う。

| 種類 | 例 | 効く規範 |
|---|---|---|
| 内部の非同期処理 | 同じコンテキストの job、後で処理する domain event | 消費の冪等、順序、受領。配備をまたいで queue に旧い形で残る仕事があれば、形の変え方も効く |
| 公開 event | コンテキストの外へ公開する integration event | 上に加えて、内部の型との分離と形の変え方 |

配送は少なくとも一度である。
消費の重複の見分けは [idempotency](../idempotency/README.md)、再試行の数え方は [retry-budget](../resilience/retry-budget.md)、event の形の変え方は [event-contract-versioning](../compatibility/event-contract-versioning.md) が持つ。
複数のコミットをまたぐ手順の所有は [workflow](../workflow/README.md) が持つ。

## 規範

- [同期で完結する連携は同期の呼び出しにし、時間的な分離が要るときだけ event にする](./async-only-events.md) — 既定
- [公開する event は、内部の event と別の型と契約にする](./domain-integration-events.md) — 既定
- [上流の再配送に頼れない受信は、payload を consumer のデータストアにコミットしてから受領を返す](./durable-receipt.md) — 既定
- [順序は同じ集約の版の並びでだけ保証し、古い版や欠落で差分や事実を黙って失わない](./per-aggregate-ordering.md) — 必須
- [コミットの後の効果は、状態と同じコミットで outbox に要求として記録し、別の配送の処理から起こす](./transactional-outbox.md) — 既定
- [コミットした状態に伴う外部効果は、コミットの後に起こし、コミットがあれば少なくとも一度は起きるようにする](./post-commit-effects.md) — 必須
- [受領した仕事は完了させるか行き止まりに残し、黙って捨てない](./dead-letter-exit.md) — 必須
