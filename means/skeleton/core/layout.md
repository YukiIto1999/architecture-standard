# core の構造

core は、業務の判断、状態、業務の確定、進行と、それが使う I/O の adapter の置き場である。
各層の手段は [domain](./domain.md)、[application](./application.md)、[infrastructure](./infrastructure.md)、[composition](./composition.md) に置く。

この部では、次の語を次の意味で使う。

| 語 | 意味 |
|---|---|
| composition | core のファクトリ関数 `build_core` を置く単位。プロセスのコンポジションルートではなく、コンポジションルート（core を埋め込む surface か host の composition）から呼ばれる |
| adapter | コンテキストの infrastructure に置く、port の実装 |
| 呼び出し側への公開 API | コンテキストが core の外へ渡す宣言。use-case とワークフローのエントリポイント、公開する入力の型の構築、コマンド、result、outcome |
| 組み立てのための公開 API | コンテキストの構築 API。型付きの設定と技術的な依存を受け取り、呼び出し側への公開 API を返す |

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

層は要るものだけ置く。I/O を扱わないコンテキストには infrastructure と ports を置かず、業務の不変条件を守る集約が無いコンテキストには domain を置かない。
`values/`、`events/`、`ports/`、`workflows/` は要素が二つ以上になったときに置き、一つなら直に置く。集約が一つのコンテキストでは、共有の値とエラーの型を集約のファイルの中に置く。
一つのファイルを一つの変更単位（集約、use-case、ワークフロー、port、ストア、外部システム）に対応させ、下位の型はそのファイルの中に書く。複数の変更単位で共有するか肥大したときだけ分ける。

- 実現する: [proportional-mechanisms](../../../principles/scope/proportional-mechanisms.md)、[consistent-patterns](../../../principles/code/consistent-patterns.md)
- 判定:
  - コンテキストが一つのシステムに、`<context>/` か `composition/` がある。
  - I/O を扱わないコンテキストに infrastructure か ports がある。
  - 要素が一つしかない集合のフォルダがあるか、一つのファイルに無関係な変更単位が並んでいる。

## コンテキストのあいだで共有する業務の型は、共有を明示した一つのコアにだけ置き、業務を知らない技術の共用は libs に置く

同じチームが常に同時に変える小さな共有のコアは、共有することを置き場の名前で明示して一つのモジュールに置く。それ以外に、複数のコンテキストが使う業務の型の置き場（`core/shared/` など）を作らない。業務を知らない技術の共用は [libs](../libs/layout.md) に置く。
共有のコアは依存の最も内側に置き、コアは libs の公開 API だけを参照する。コンテキストはコアに依存してよく、コアはどのコンテキストも参照しない。

- 実現する: [context-relationships](../../../principles/architecture/context-relationships.md)
- 判定:
  - 二つ以上のコンテキストが、共有を明示していない同じ業務の型のモジュールをインポートしている。
  - 共有のコアが、いずれかのコンテキストを参照している。

## 依存は infrastructure から application、application から domain へ向け、コンテキストどうしは参照しない

| 単位 | 置くもの | 参照してよい先 |
|---|---|---|
| 共有のコア | 共有を明示した業務の型 | libs の公開 API |
| domain | 集約の不変条件と遷移、値、区分、ドメインイベント、エラー | 同じコンテキストの domain、共有のコア、libs の公開 API |
| application | 業務操作のエントリポイント、手順と進行、コミットの範囲、port | 同じコンテキストの domain、共有のコア、libs の公開 API |
| infrastructure | port の実装、レコードと wire の型、スキーマのマイグレーション、コンテキストの構築 API | 同じコンテキストの application と domain、共有のコア、libs の公開 API |
| composition | 各コンテキストの構築と、コンテキストのあいだの配送の配線 | 各コンテキストの組み立てのための公開 API、libs の公開 API |

層とコンテキストを言語のパッケージ（アセンブリ、クレート）に分けるのは、言語の可視性の規則が層をまたぐ型の受け渡しを許すときだけにする。
公開の port の型が内部の domain の型を受け渡せないなど、パッケージを分けると上の表の依存の辺を保てない言語では、core を一つのパッケージにしてフォルダと名前空間で分け、表の辺を [skeleton](../README.md) のアーキテクチャテストで検査する。
コンテキストの単体のテストは、そのコンテキストの中に置く。
core は composition を含め、公開契約の定義と生成物を参照しない。公開契約と業務モデルの分け方は [contracts/layout](../contracts/layout.md) が、マッピングは [contracts/adapters](../contracts/adapters.md) が定める。

- 実現する: [stable-abstract-dependencies](../../../principles/modularity/stable-abstract-dependencies.md)
- 判定:
  - domain か application が、infrastructure か他のコンテキストを参照している。
  - コンテキストのあいだに循環した参照がある。
  - 層かコンテキストをパッケージに分けたために、公開の型を広げるか、表に無い辺を足している。

## 同じコンテキストの集約を同時に変える業務操作はその use-case に置き、複数のコンテキストの判断を要する操作は分割を見直す

同じコンテキストの中の別々の集約を同時に変える業務操作は、そのコンテキストの application の use-case が各集約の判断を組み、一つのコミットに含める（[application](./application.md)）。use-case が決めるのはコミットの範囲と手順で、どの集約にも属さない業務の規則は [domain](./domain.md#一つの集約に属さない業務の規則はdomain-の純粋な関数に置きuse-case-はその結果で手順を進める) の関数が持つ。
一つの業務操作の成功に複数のコンテキストの判断が揃う必要が出たら、port、統合イベント、ワークフロー、composition で調整せず、コンテキストの分割を見直す。

- 実現する: [aggregate-integrity](../../../concerns/consistency/aggregate-integrity.md)、[context-relationships](../../../principles/architecture/context-relationships.md)
- 判定:
  - 同じコンテキストの中で複数の集約を同時に変える処理が、コンテキストをまたぐ操作としてイベント連携か別のコミットに分けられている。
  - 一つの業務操作のために、composition か port が別のコンテキストの業務操作を呼んでいる。

## コンテキストは呼び出し側への公開 API と組み立てのための公開 API だけを公開し、port と adapter の結合を構築 API の内側で行う

呼び出し側への公開 API は、application が業務上の責務から手で定義し、公開契約や生成したインターフェースのコピーにしない。domain の型、port、adapter、レコードを含めない。ドメインイベントはコンテキストの内に閉じ、外へ出す事実は application が統合イベントへ変換して結果に含める。
組み立てのための公開 API は、コンテキストの構築 API だけである。受け取るのは型付きの設定と、libs の公開 API の型やドライバーのリソースのような技術的な依存に限る。構築 API はコンテキストの最も外側の層（infrastructure があれば infrastructure）に置き、port と adapter の結合をその内側で行う。port のシグネチャが domain の型を受け渡しても、port、adapter、domain は公開 API に出ない。
コンテキストの境界は、言語の可視性の機構（アセンブリ、クレート、モジュールなど）で閉じ、機械で検査できるようにする。可視性の単位の選び方は [means](../../README.md) の publication が実現する。

- 実現する: [information-hiding](../../../principles/modularity/information-hiding.md)、[composition-root](../../../principles/modularity/composition-root.md)
- 判定:
  - composition か core の外のコードが、コンテキストの port、adapter、domain の型を名指している。
  - 言語の可視性の制約を満たすために、domain の型か port を `public` にしている。
  - 全要素を一律に公開しているか、公開 API を定めずに内側へ到達できる。

## 認証の型は core の外で業務の識別子へ変換し、core の公開 API には業務の識別子だけを渡す

認証主体から業務の識別子への対応付けは、core を埋め込む surface の認証の境界が担う。
core の呼び出し側への公開 API のコマンドは、業務事実か遷移の条件に当事者が必要な操作に限り、そのコンテキストの業務主体の識別子を項目に含める。

- 実現する: [subject-as-business-input](../../../concerns/authentication/subject-as-business-input.md)
- 判定: core の公開 API の型に、プリンシパル、トークン、クレーム、認証方式の型が現れる。
