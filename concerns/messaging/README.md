# messaging

messaging は、event と非同期の仕事を介した連携で、配送が重複し、遅れ、順序が入れ替わっても、消費の結果と契約が正しく保たれる性質を扱う。
principles の [data](../../principles/data/README.md) の結果整合と、[separation](../../principles/separation/README.md) のコンテキストの独立を、配送と消費について詳細化する。

連携には二種類あり、効く規範が違う。

| 種類 | 例 | 効く規範 |
|---|---|---|
| 内部の非同期処理 | 同じコンテキストの job、後で処理する domain event | 消費の冪等、順序、受領。配備をまたいで queue に旧い形で残る仕事があれば、形の変え方も効く |
| 公開 event | コンテキストの外へ公開する integration event | 上に加えて、内部の型との分離と形の変え方 |

配送は少なくとも一度で、消費の冪等（[idempotent-operations](../resilience/idempotent-operations.md)）、発行の outbox（[post-commit-effects](../resilience/post-commit-effects.md)）、再試行（[retry-budget](../resilience/retry-budget.md)）、行き止まり（[dead-letter-exit](../resilience/dead-letter-exit.md)）は [resilience](../resilience/README.md) の規範が持つ。この概念の規範は、その消費の側の既定の仕組みと、event に固有の判断である。
複数のコミットをまたぐ手順の所有は [workflow](../workflow/README.md) が持つ。

## 規範

- [同期で完結する連携は同期の呼び出しにし、時間的な分離が要るときだけ event にする](./async-only-events.md) — 既定
- [公開する event は、内部の event と別の型と契約にする](./domain-integration-events.md) — 既定
- [消費の重複は、consumer のデータストアに置く処理済みの記録の挿入で見分ける](./durable-inbox.md) — 既定
- [上流の再配送に頼れない受信は、payload を consumer のデータストアにコミットしてから受領を返す](./durable-receipt.md) — 既定
- [順序は同じ集約の版の並びでだけ保証し、古い版や欠落で差分や事実を黙って失わない](./per-aggregate-ordering.md) — 必須
- [event と永続した仕事の形は、新旧が並んで届く間も消費側を壊さずに変える](./event-contract-versioning.md) — 必須
