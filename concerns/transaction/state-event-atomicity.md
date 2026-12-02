## 一つの業務動作の書き込みと、それに伴う記録を一つのコミットにまとめ、コミットの前の状態を成功として返さない

一つの業務動作が同時に成立させる書き込みは、含める集約が複数でも一つのコミットにまとめる。現在値の変更か消去に伴う記録（保持が要る業務事実、同じコミットの控え、冪等の適用済みの記録と結果、outbox の行、workflow の段の完了の記録）も、同じコミットに含める。コミットより前の状態を成功として呼び出し側へ返さない。コミットに含める範囲は [aggregate-integrity](../../principles/data/aggregate-integrity.md) が決め、伴う記録が要るかは、業務事実は [preserve-facts-and-current-state](../../principles/data/preserve-facts-and-current-state.md)、控えは [versioned-state-copy](../persistence/versioned-state-copy.md)、冪等の記録は [idempotent-operations](../resilience/idempotent-operations.md)、outbox は [transactional-outbox](../resilience/transactional-outbox.md)、段の記録は [resumable-progress](../workflow/resumable-progress.md) が決める。要らない記録は足さない。消去を伴う変更では、消した件数が想定と違えばコミットしない。

- 強さ: 必須
- 前提: `永続データ: 作り直せる / 作り直せない`。系がデータベースに状態を書き込む。伴う記録を状態と同じデータストアに置けない場合は、[post-commit-effects](../resilience/post-commit-effects.md) の別の手段（効果の側の冪等と照合）で同じ保証を満たす。
- 守るもの: 正しさ、法令と個人情報。途中で止まると一部だけが残り、退会の事実があるのに個人情報が消えていない、効果は済んだのに適用済みの記録がなく再実行で二重になる、といった状態が残る。コミットの前に成功を返すと、中止したときに呼び出し側が存在しない結果を前提に動く。
- 引き換え: コミットが大きくなり、鍵の保持と待ちが延び、記録の置き場が状態と同じデータストアに縛られる。別のデータストアへの同期の二重書きは、この保証を満たさない。
- 判定:
  - 一つの業務動作の書き込みが複数のコミットに分かれ、途中で止まると一部だけが残る。
  - 状態の変更と伴う記録の間に失敗を注入すると、片方だけがコミットされる。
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
