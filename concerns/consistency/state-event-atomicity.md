## 一つの業務操作の書き込みと、それに伴う記録を一つのコミットにまとめ、コミットの前の状態を成功として返さない

一つの業務操作が同時に成立させる書き込みは、含める集約が複数でも一つのコミットにまとめる。現在値の変更か消去に伴う記録（保持が要る業務事実、同じコミットで更新する導出データ、冪等の適用済みの記録と結果、アウトボックスの行、ワークフローのステップの完了の記録、操作の証跡）も、同じコミットに含める。コミットより前の状態を成功として呼び出し側へ返さない。コミットに含める範囲は [aggregate-integrity](./aggregate-integrity.md) が決める。伴う記録が要るかは、業務事実は [retained-facts-unchanged](../retention/retained-facts-unchanged.md)、導出データは [versioned-state-copy](./versioned-state-copy.md)、冪等の記録は [idempotent-operations](../idempotency/idempotent-operations.md)、アウトボックスは [transactional-outbox](../messaging/transactional-outbox.md)、ステップの記録は [resumable-progress](../workflow/resumable-progress.md)、証跡は [append-accountable-operations](../audit-trail/append-accountable-operations.md) が決める。要らない記録は足さない。消去を伴う変更では、消した件数が想定と違えばコミットしない。

伴う記録を状態と同じデータストアに置けないときは、状態と同時に観測できなければならない記録か、遅れて起きてよい副作用かで手段を分ける。操作の証跡や保持が要る業務事実のように、状態だけが見える間があってはならない記録は、状態と同じデータストアへ移すか、両方の置き場が対応する分散トランザクションで一つのコミットにするか、書き込みの境界を見直す（[aggregate-integrity](./aggregate-integrity.md)）。外部への副作用の要求のように遅れて起きてよいものは、[post-commit-effects](../messaging/post-commit-effects.md) の別の手段（副作用の側の冪等と照合、補償）による。照合と補償はコミットの後に働き、記録の無い状態が見える間を残すので、同時に観測できなければならない記録の代わりにしない。

- 強さ: 必須
- 前提: `永続データ: 作り直せる / 作り直せない`。システムがデータベースに状態を書き込む。伴う記録を状態と同じデータストアに置けない場合の手段は本文の分け方による。
- 守るもの: 正しさ、法令と個人情報。途中で止まると一部だけが残る。たとえば、退会の事実があるのに個人情報が消えていない状態や、副作用は済んだのに適用済みの記録がなく再実行で二重になる状態が残る。コミットの前に成功を返すと、中止したときに呼び出し側が存在しない結果を前提に動く。
- トレードオフ: コミットが大きくなり、ロックの保持と待ちが延び、記録の置き場が状態と同じデータストアに縛られる。別のデータストアへ同期的に二重書きしても、この保証は満たさない。
- 判定:
  - 一つの業務操作の書き込みが複数のコミットに分かれ、途中で止まると一部だけが残る。
  - 状態の変更と伴う記録の間に失敗を注入すると、片方だけがコミットされる。
  - 状態と同時に観測できなければならない記録を別のデータストアに置き、コミットの後の照合で揃えている。
  - コミットの前に、書き込んだ状態を成功として呼び出し側へ返している。
  - 消去を伴う変更で、消した件数が想定と違ってもコミットしている。

### 例

```text
transaction (read committed):
  exclusive userAggregate(userId)
  require no user_withdrawals(userId)
  delete user_profiles(userId), user_emails(userId)
  insert user_withdrawals(userId)
  insert outbox("UserWithdrawn", payload)
```
