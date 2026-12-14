# domain 層

domain 層は、一つのコンテキストの業務の判断と内部表現の置き場である。語の意味と依存の向きは [layout](./layout.md) による。

## 集約は業務の不変条件を持つコンテキストに置き、同じ不変条件の確かめが use-case に重なったら集約へ移す

業務の実装の方式は、系で一つに揃えずコンテキストごとに決める。業務の不変条件を持たないコンテキスト（受け取った値を検証して保存し、読み出して返すだけのもの）には domain を置かず（[layout](./layout.md)）、use-case が検証済みの入力を store の port へ渡す。業務の不変条件を持つコンテキストは、不変条件を集約に置き、use-case は集約の遷移を呼ぶ。
domain を置かないコンテキストで、同じ不変条件を複数の use-case が確かめ始めたら、規則が一つの所有者を失っている兆候なので、集約を置いてそこへ移す。
設計の手間は [reuse-before-new](../../norms/scope/reuse-before-new.md) の分類で中核に集める。中核と分類したコンテキストに業務の不変条件が無いか、補完と分類したコンテキストに不変条件が集まるなら、方式でなく分類かコンテキストの境界を見直す。
record と domain を一つの型にする形（active record）は、domain が record を参照しない節に反するので採らない。業務事実を事実の追記で持つか現在値で持つかは、方式でなく [facts](../../norms/facts/README.md) の規範で事実ごとに決める。

- 実現する: [proportional-mechanisms](../../norms/scope/proportional-mechanisms.md)、[reuse-before-new](../../norms/scope/reuse-before-new.md)
- 判定:
  - 同じ業務の不変条件の確かめが、複数の use-case か store に書かれている。
  - 中核と分類したコンテキストに業務の不変条件が無いか、補完と分類したコンテキストが系の不変条件の多くを持つのに、分類も境界も見直されていない。

## 集約ごとに一つのファイルを置き、他の集約は識別子で指す

集約の root と、それに属する値、状態、domain event、エラーを、集約のファイルに置く。別の集約の内部を参照せず、識別子で指す。
domain は一つの集約の不変条件と遷移を純粋な関数で判断し、複数の集約の変更を同じコミットに含めるかは決めない（[application](./application.md) の use-case が決める）。

- 実現する: [aggregate-integrity](../../norms/consistency/aggregate-integrity.md)
- 判定:
  - 集約が、別の集約の内部の値を直接参照している。
  - domain の関数が、複数の集約の変更を書き込みの単位として束ねている。

## 一つの集約に属さない業務の規則は、domain の純粋な関数に置き、use-case はその結果で手順を進める

集約の不変条件（その集約の値だけで決まる規則）は集約が持つ。複数の集約の値から決まるが、どの集約の不変条件でもない業務の規則（二つの集約の値から承認の可否を決める規則など）は、domain の集約のファイルと並ぶ規則のファイルに、必要な値を引数に取る純粋な関数として置く。
use-case は、集約を読み、規則の関数を呼び、結果に従って各集約の遷移を呼んで、一つのコミットに含めるかを決める。use-case が規則と同じ一つの動作に要るときも、規則の中身は use-case に書かず、use-case はコミットの範囲と手順だけを持つ。
規則がどれか一つの集約の不変条件として常に守られるべきもの（その集約を変えるたびに確かめるもの）なら、規則の関数でなく、その集約の遷移に置く。

- 実現する: [effects-at-boundaries](../../norms/effects/effects-at-boundaries.md)、[aggregate-integrity](../../norms/consistency/aggregate-integrity.md)
- 判定:
  - 複数の集約の値から決まる業務の規則が、use-case の手順の中に書かれている。
  - 一方の集約の遷移が、別の集約の内部の値を受け取って、自分の不変条件でない規則を判断している。
  - 規則の関数が、集約の読み込みか保存の port を受け取っている。

## 集約と値は不変条件を確かめる factory でだけ作り、遷移は新しい状態と出来事の組を返す

不変条件を迂回する公開の constructor と setter を持たない。遷移は、新しい状態と起きた出来事の組を一つの結果として返し、呼び出し側が二つを別々の規則で組み立てない。

- 実現する: [illegal-states-unrepresentable](../../norms/types/illegal-states-unrepresentable.md)、[immutable-transformations](../../norms/effects/immutable-transformations.md)
- 判定:
  - 集約か値に、検証を通らない公開の constructor か setter がある。
  - 遷移の後の状態と出来事を、呼び出し側が別々に組み立てている。

## domain は値と純粋な関数だけで書き、record、wire の型、公開契約の型を参照しない

domain は I/O、現在時刻、乱数、ログ、外部 SDK、非同期の実行を参照しない。データストアのビューが定義した判定の結果は、導出された値として受け取る。

- 実現する: [effects-at-boundaries](../../norms/effects/effects-at-boundaries.md)、[logical-physical-separation](../../norms/contracts/logical-physical-separation.md)、[period-state-views](../../norms/facts/period-state-views.md)
- 判定:
  - domain のモジュールが、時刻、乱数、ログ、I/O の API か、record、wire、公開契約の型を import している。
  - データストアのビューと同じ期間の判定を、domain の関数が書き写している。

## domain event は遷移の結果の値にとどめ、保持と配送は application と infrastructure に置く

domain event を返すことは、業務事実の保持、outbox への記録、外部への公開、event の列からの復元のどれも意味しない。保持するかは契約から決め（[retained-facts-unchanged](../../norms/facts/retained-facts-unchanged.md)）、integration event への写像は application が持つ。

- 実現する: [domain-integration-events](../../norms/messaging/domain-integration-events.md)、[proportional-mechanisms](../../norms/scope/proportional-mechanisms.md)
- 判定:
  - domain event が、そのまま外部へ公開する event の型になっている。
  - domain event があることだけを理由に、別のデータストアか broker が置かれている。
