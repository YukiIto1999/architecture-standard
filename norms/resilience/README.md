# resilience

resilience は、遠隔の依存の障害と過負荷にどう耐えるかを決める規範の群である。
外部依存の呼び出しに期限と再試行と遮断を持たせ、障害をその依存の区画に閉じ、再試行を一つの上限で数える。
制御できない流入、同時実行、滞留には上限を置き、上限に達したら明示的に拒む。
代替は平常時から通る経路で用意する。

期限の意味と伝播は [concurrency](../concurrency/README.md)、再試行で重なる効果を一度分にすることは [idempotency](../idempotency/README.md)、可用性、遅延、容量の目標は [reliability](../reliability/README.md) が持つ。

## 規範

- [外部依存の呼び出しは、port を包む層で期限と再試行と遮断を持つ](./dependency-call-control.md) — 既定
- [独立に失敗する遠隔の依存の障害は、その依存の区画に閉じる](./failure-containment.md) — 既定
- [再試行は、一回の実行の中と実行をまたぐ再実行のそれぞれで一箇所に置き、全体の試行を一つの上限で数える](./retry-budget.md) — 既定
- [代替は平常時から通る経路で用意し、障害のときだけ動く経路を置かない](./no-untested-fallback.md) — 既定
- [上限に達した入口は新しい流入を明示的に拒み、受領済みと誤認させない](./admission-control.md) — 必須
- [制御できない入力に対して、流入と同時実行と滞留に上限を置く](./bounded-concurrency-backpressure.md) — 必須
