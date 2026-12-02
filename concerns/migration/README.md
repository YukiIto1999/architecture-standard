# migration

migration は、稼働している系のスキーマとデータストアを別の形へ移す間に守る性質を扱う。
保証するのは、移行の途中で動いている program が壊れないこと、戻れない段の前に結果を確かめること、新旧の正本が同時に別々の書き込みを受けないことである。
principles の [evolution](../../principles/evolution/README.md) の段階的で可逆な変更を、スキーマとデータストアの切替として詳細化する。
保存済みの事実の意味と値を保つことは [fact-preserving-migrations](../persistence/fact-preserving-migrations.md) が、作業の順序と止める条件は [process/migration](../../process/migration.md) が扱う。
無停止での移行は、`停止: 許さない` の系の条件であり、この概念の前提ではない。

## 規律

- [旧い構造を使う経路が動いている間は互換のない変更を一度で適用せず、止めて切り替えるか互換を保つ段に分ける](./schema-change-cutover.md) — 必須
- [移行で戻れなくなる段の前に、戻る先を用意し、新旧の意味と値を照合してから進む](./verify-before-no-return.md) — 必須
- [スキーマの移行は所有者ごとの前進だけの集合にし、各集合を一つの適用者が直列に適用する](./migration-applier.md) — 既定
- [別のデータストアへの切替は、書き込みを止めた同じ時点で新旧を照合し、通った後に読み書きを一度に移す](./datastore-cutover.md) — 必須
