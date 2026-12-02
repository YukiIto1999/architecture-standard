# caching

caching は、正本や計算から取り戻せる結果を保って再利用するときに、古い結果を返す範囲を閉じることを保証する。
principles の [derive-state-from-facts](../../principles/data/derive-state-from-facts.md) の控えのうち、正本と同じコミットで更新しない短命なもの（[persistence](../persistence/README.md) の語で cache）を詳細化する。
規範は、古い結果を許すかで分ける。正本の今の値を確かめず、許す古さの範囲で再利用するものを取得 cache、入力と依存の同一を確かめて古い結果を許さずに再利用する決定的な計算を memo と呼ぶ。
プロセスの内側の cache と memo は複数の要求が共有する可変な状態であり、[no-shared-mutable-state](../concurrency/no-shared-mutable-state.md) の同期の機構の内側に閉じる。HTTP の cache の適用は [structure/contracts/http](../../structure/contracts/http.md) が、cache の store の採用は [tools/platforms/valkey](../../tools/platforms/valkey.md) が持つ。

## 規律

- [取得 cache は、依存する正本、許す古さ、無効化の対象を決めてから置き、古さをその範囲に閉じる](./bounded-staleness.md) — 必須
- [memo は、結果を決めるすべての入力と依存が同一だと確かめたときだけ再利用し、期限には頼らない](./deterministic-memo.md) — 必須
