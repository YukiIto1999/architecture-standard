# core の構造

core は、業務の判断、状態、業務の確定、進行と、それが使う I/O の adapter の置き場である。
各層の手段は [domain](./domain.md)、[application](./application.md)、[infrastructure](./infrastructure.md)、[composition](./composition.md) に置く。

この部では、次の語を次の意味で使う。

| 語 | 意味 |
|---|---|
| composition | core の構築関数 `build_core` を置く単位。プロセスの組立点ではなく、組立点（core を埋め込む surface か host の composition）から呼ばれる |
| adapter | コンテキストの infrastructure に置く、port の実装 |
| 利用側への公開面 | コンテキストが core の外へ渡す宣言。use-case と workflow の入口、公開入力の構築、コマンド、result、outcome |
| 組み立てのための公開面 | コンテキストの構築 API。型付きの設定と技術能力を受け取り、利用側への公開面を返す |

## core の層は要るものだけ置き、コンテキストが二つ以上になったらコンテキストごとに分けて composition を足す

```
core/
├─ domain/
├─ application/
└─ infrastructure/
```

```
core/
├─ <context>/
│  ├─ domain/
│  │  ├─ <aggregate>
│  │  ├─ values/
│  │  └─ events/
│  ├─ application/
│  │  ├─ <use-case>
│  │  ├─ workflows/
│  │  └─ ports/
│  └─ infrastructure/
│     ├─ persistence/<aggregate>-store
│     ├─ migrations/
│     └─ <external-system>
└─ composition/
   └─ build_core
```

層は要るものだけ置く。I/O を持たないコンテキストには infrastructure と ports を置かず、業務の不変条件を持つ集約が無いコンテキストには domain を置かない。
`values/`、`events/`、`ports/`、`workflows/` は要素が二つ以上になったときに置き、一つなら直に置く。集約が一つのコンテキストでは、共有の値とエラーの型を集約のファイルの中に置く。
一つのファイルを一つの変更単位（集約、use-case、workflow、port、store、外部システム）に対応させ、下位の型はそのファイルの中に書く。複数の変更単位で共有するか肥大したときだけ分ける。

- 実現する: [proportional-mechanisms](../../norms/scope/proportional-mechanisms.md)、[consistent-patterns](../../norms/code/consistent-patterns.md)
- 判定:
  - コンテキストが一つの系に、`<context>/` か `composition/` がある。
  - I/O を持たないコンテキストに infrastructure か ports がある。
  - 要素が一つの集合のフォルダがあるか、一つのファイルに無関係な変更単位が並んでいる。

## コンテキストのあいだで共有する業務型は、共有を明示した一つの核にだけ置き、業務を知らない技術の共用は libs に置く

同じチームが常に同時に変える小さな共有の核は、共有することを置き場の名前で明示して一つのモジュールに置く。それ以外に、複数のコンテキストが使う業務型の置き場（`core/shared/` など）を作らない。業務を知らない技術の共用は [libs](../libs/layout.md) に置く。
共有の核は依存の最も内側に置き、核は libs の公開面だけを参照する。コンテキストは核に依存してよく、核はどのコンテキストも参照しない。

- 実現する: [context-relationships](../../norms/architecture/context-relationships.md)
- 判定:
  - 二つ以上のコンテキストが、共有を明示していない同じ業務型のモジュールを import している。
  - 共有の核が、いずれかのコンテキストを参照している。

## 依存は infrastructure から application、application から domain へ向け、コンテキストどうしは参照しない

| 単位 | 置くもの | 参照してよい先 |
|---|---|---|
| 共有の核 | 共有を明示した業務型 | libs の公開面 |
| domain | 集約の不変条件と遷移、値、区分、domain event、エラー | 同じコンテキストの domain、共有の核、libs の公開面 |
| application | 業務操作の入口、手順と進行、コミットの範囲、port | 同じコンテキストの domain、共有の核、libs の公開面 |
| infrastructure | port の実装、record と wire の型、スキーマの移行、コンテキストの構築 API | 同じコンテキストの application と domain、共有の核、libs の公開面 |
| composition | 各コンテキストの構築と、コンテキストのあいだの配送の配線 | 各コンテキストの組み立てのための公開面、libs の公開面 |

層とコンテキストを言語のパッケージ（assembly、crate）に分けるのは、言語の可視性の規則が層をまたぐ型の受け渡しを許すときだけにする。
公開の port の型が内部の domain の型を運べないなど、パッケージを分けると上の表の辺を保てない言語では、core を一つのパッケージにしてフォルダと名前空間で分け、表の辺を [skeleton](../skeleton.md) の arch テストで検査する。
コンテキストの単体のテストは、そのコンテキストの中に置く。
core は composition を含め、公開契約の定義と生成物を参照しない。公開契約と業務モデルの分け方は [contracts/layout](../contracts/layout.md) が、写像は [contracts/adapters](../contracts/adapters.md) が持つ。

- 実現する: [stable-abstract-dependencies](../../norms/modularity/stable-abstract-dependencies.md)
- 判定:
  - domain か application が、infrastructure か他のコンテキストを参照している。
  - コンテキストのあいだに循環した参照がある。
  - 層かコンテキストをパッケージに分けたために、公開の型を広げるか、表に無い辺を足している。

## 同じコンテキストの集約を同時に変える業務動作はその use-case に置き、複数のコンテキストの判断を要する操作は分割を見直す

同じコンテキストの中の別々の集約を同時に変える業務動作は、そのコンテキストの application の use-case が各集約の判断を組み、一つのコミットに含める（[application](./application.md)）。use-case が決めるのはコミットの範囲と手順で、どの集約にも属さない業務の規則は [domain](./domain.md#一つの集約に属さない業務の規則はdomain-の純粋な関数に置きuse-case-はその結果で手順を進める) の関数が持つ。
一つの業務操作の成功に複数のコンテキストの判断が揃う必要が出たら、port、integration event、workflow、composition で調整せず、コンテキストの分割を見直す。

- 実現する: [aggregate-integrity](../../norms/consistency/aggregate-integrity.md)、[context-relationships](../../norms/architecture/context-relationships.md)
- 判定:
  - 同じコンテキストの中の集約の同時の変更が、コンテキストをまたぐ操作として event 連携か別のコミットに分けられている。
  - 一つの業務操作のために、composition か port が別のコンテキストの業務操作を呼んでいる。

## コンテキストは利用側への公開面と組み立てのための公開面だけを出し、port と adapter の結合を構築 API の内側で行う

利用側への公開面は、application が業務上の責務から手で定義し、公開契約や生成した Interface の写しにしない。domain の型、port、adapter、record を含めない。domain event はコンテキストの内に閉じ、外へ出す事実は application が integration event へ写して outcome に含める。
組み立てのための公開面は、コンテキストの構築 API だけである。受け取るのは型付きの設定と、libs の公開面の型や driver の資源のような技術能力に限る。構築 API はコンテキストの最も外側の層（infrastructure があれば infrastructure）に置き、port と adapter の結合をその内側で行う。port の署名が domain の型を運んでも、port、adapter、domain は公開面に出ない。
コンテキストの境界は、言語の可視性の機構（assembly、crate、モジュールなど）で閉じて機械の検査に載せる。可視性の単位の選び方は [languages](../../languages/) の publication が実現する。

- 実現する: [information-hiding](../../norms/modularity/information-hiding.md)、[composition-root](../../norms/modularity/composition-root.md)
- 判定:
  - composition か core の外のコードが、コンテキストの port、adapter、domain の型を名指している。
  - 言語の可視性の制約を満たすために、domain の型か port を public にしている。
  - 全要素を一律に公開しているか、公開面を定めずに内側へ到達できる。

## 認証の型は core の外で業務の識別子へ写し、core の公開面には業務の識別子だけを渡す

認証主体から業務の識別子への対応は、core を埋め込む surface の認証の境界が持つ。
core の利用側への公開面のコマンドは、当事者が業務事実か遷移の条件に要る操作だけ、そのコンテキストの業務主体の識別子を項目に持つ。

- 実現する: [subject-as-business-input](../../norms/authentication/subject-as-business-input.md)
- 判定: core の公開面の型に、principal、token、claim、認証方式の型が現れる。
