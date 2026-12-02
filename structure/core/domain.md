# domain 層

domain 層は、一つのコンテキストの業務の判断と内部表現の置き場である。語の意味と依存の向きは [layout](./layout.md) による。

## 集約ごとに一つのファイルを置き、他の集約は識別子で指す

集約の root と、それに属する値、状態、domain event、エラーを、集約のファイルに置く。別の集約の内部を参照せず、識別子で指す。
domain は一つの集約の不変条件と遷移を純粋な関数で判断し、複数の集約の変更を同じコミットに含めるかは決めない（[application](./application.md) の use-case が決める）。

- 実現する: [aggregate-integrity](../../principles/data/aggregate-integrity.md)
- 判定:
  - 集約が、別の集約の内部の値を直接参照している。
  - domain の関数が、複数の集約の変更を書き込みの単位として束ねている。

## 集約と値は不変条件を確かめる factory でだけ作り、遷移は新しい状態と出来事の組を返す

不変条件を迂回する公開の constructor と setter を持たない。遷移は、新しい状態と起きた出来事の組を一つの結果として返し、呼び出し側が二つを別々の規則で組み立てない。

- 実現する: [illegal-states-unrepresentable](../../principles/modeling/illegal-states-unrepresentable.md)、[immutable-transformations](../../principles/construction/immutable-transformations.md)
- 判定:
  - 集約か値に、検証を通らない公開の constructor か setter がある。
  - 遷移の後の状態と出来事を、呼び出し側が別々に組み立てている。

## domain は値と純粋な関数だけで書き、record、wire の型、公開契約の型を参照しない

domain は I/O、現在時刻、乱数、ログ、外部 SDK、非同期の実行を参照しない。データストアのビューが定義した判定の結果は、導出された値として受け取る。

- 実現する: [effects-at-boundaries](../../principles/separation/effects-at-boundaries.md)、[logical-physical-separation](../../principles/modeling/logical-physical-separation.md)、[period-state-views](../../concerns/persistence/period-state-views.md)
- 判定:
  - domain のモジュールが、時刻、乱数、ログ、I/O の API か、record、wire、公開契約の型を import している。
  - データストアのビューと同じ期間の判定を、domain の関数が書き写している。

## domain event は遷移の結果の値にとどめ、保持と配送は application と infrastructure に置く

domain event を返すことは、業務事実の保持、outbox への記録、外部への公開、event の列からの復元のどれも意味しない。保持するかは契約から決め（[preserve-facts-and-current-state](../../principles/data/preserve-facts-and-current-state.md)）、integration event への写像は application が持つ。

- 実現する: [domain-integration-events](../../concerns/messaging/domain-integration-events.md)、[proportional-mechanisms](../../principles/construction/proportional-mechanisms.md)
- 判定:
  - domain event が、そのまま外部へ公開する event の型になっている。
  - domain event があることだけを理由に、別のデータストアか broker が置かれている。
