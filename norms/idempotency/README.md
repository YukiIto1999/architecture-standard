# idempotency

idempotency は、重複した要求と再実行をどう見分け、効果を一度分にするかを決める規範の群である。
再試行、再配送、停止からの再開、行き止まりからの再投入、利用者の再送信によって、同じ意図の操作は二度以上実行されうる。
系が保証するのは実行を一度にすることではなく、効果を一度分にすることで、この群は意図を識別する鍵とその範囲、適用済みの記録とその寿命、消費の側の処理済みの記録を持つ。

この「少なくとも一度の実行を前提にした効果の一度化」の部品は群をまたぐ。
記録を状態と同じコミットに含めることは [consistency](../consistency/README.md)、コミットの後の効果と行き止まりは [messaging](../messaging/README.md)、再試行の階層と上限は [resilience](../resilience/README.md)、進行の状態と補償は [workflow](../workflow/README.md) が持つ。

## 規範

- [同じ意図の再実行では、意図を識別する鍵で重複を見分け、効果を一度分にする](./idempotent-operations.md) — 必須
- [呼び出し側が指定する冪等の鍵は、操作と要求者の範囲で一意にし、内容の違う再利用を conflict で拒む](./idempotency-key-scope.md) — 必須
- [適用済みの記録は、同じ鍵の再実行が届きうる最長の期間が過ぎるまで刈り取らない](./applied-record-lifetime.md) — 必須
- [消費の重複は、consumer のデータストアに置く処理済みの記録の挿入で見分ける](./durable-inbox.md) — 既定
