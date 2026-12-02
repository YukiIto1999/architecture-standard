# transaction

transaction は、一つの業務動作の書き込みをどこまで一つのコミットに含め、どの経路から書いても同じ競合制御を通すかを扱う。
保証するのは、部分的な書き込みや未コミットの状態が成功として公開されないこと、同時の書き込みが不変条件を破らず更新を失わせないこと、コミットの結果を取り違えないことである。
principles の [aggregate-integrity](../../principles/data/aggregate-integrity.md) と [write-decisions-on-current-facts](../../principles/data/write-decisions-on-current-facts.md) を、データベースのコミットと競合制御として詳細化する。
関係と制約の形は [persistence](../persistence/README.md) が扱う。コミットを分けた後の再実行、冪等、outbox による外部効果、補償は [resilience](../resilience/README.md) が扱い、transaction はそれらの記録を同じコミットに含める適用点だけを持つ。

## 規律

- [一つの業務動作の書き込みと、それに伴う記録を一つのコミットにまとめ、コミットの前の状態を成功として返さない](./state-event-atomicity.md) — 必須
- [コミットの結果は、コミット済み、未コミット、結果不明に分けて返し、分からない結果を成功や未実行に丸めない](./commit-outcome.md) — 必須
- [集約へ書き込むすべての経路は同じ検証と競合制御を通り、同時の更新は失わせずに競合として返す](./single-write-path.md) — 必須
- [コミットの範囲と条件は use-case が持ち、domain と store はトランザクションを扱わない](./application-owned-transactions.md) — 既定
