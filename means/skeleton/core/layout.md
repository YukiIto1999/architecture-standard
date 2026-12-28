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
├─ infrastructure/
└─ spec/              形式モデルを仕様の正本にした規則があるときだけ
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
│  ├─ infrastructure/
│  │  ├─ persistence/<aggregate>-store
│  │  ├─ migrations/
│  │  └─ <external-system>
│  └─ spec/           このコンテキストに閉じる規則の形式モデルがあるときだけ
├─ composition/
│  └─ build_core
└─ spec/              二つ以上のコンテキストにまたがる規則の形式モデルがあるときだけ
```

層は要るものだけ置く。I/O を扱わないコンテキストには infrastructure と ports を置かず、業務の不変条件を守る集約が無いコンテキストには domain を置かない。
`spec/` は層ではなく、製品の成果物に入らない。形式モデルを仕様の正本にした規則があるときだけ置く（[形式モデルの置き場](#仕様の正本にした形式モデルは規則を持つ単位の-spec-に導いた図表シナリオと並べて置きテストからだけ参照する)）。
`values/`、`events/`、`ports/`、`workflows/` は要素が二つ以上になったときに置き、一つなら直に置く。集約が一つのコンテキストでは、共有の値とエラーの型を集約のファイルの中に置く。
一つのファイルを一つの変更単位（集約、use-case、ワークフロー、port、ストア、外部システム）に対応させ、下位の型はそのファイルの中に書く。複数の変更単位で共有するか肥大したときだけ分ける。

- 実現する: [proportional-mechanisms](../../../principles/scope/proportional-mechanisms.md)、[consistent-patterns](../../../principles/code/consistent-patterns.md)
- 判定:
  - コンテキストが一つのシステムに、`<context>/` か `composition/` がある。
  - I/O を扱わないコンテキストに infrastructure か ports がある。
  - 要素が一つしかない集合のフォルダがあるか、一つのファイルに無関係な変更単位が並んでいる。

## 仕様の正本にした形式モデルは、規則を持つ単位の `spec/` に、導いた図、表、シナリオと並べて置き、テストからだけ参照する

```
core/
├─ <context>/
│  └─ spec/       コンテキストが二つ以上あるとき、その一つに閉じる規則
└─ spec/          コンテキストが一つのシステムの規則と、二つ以上のコンテキストにまたがる規則
   ├─ 形式モデル                    規則の出所、未決の点、省いた詳細、置いた仮定を添える
   ├─ 検査の設定                    探索の範囲、確かめる性質、期待する結果
   └─ 導いた図、表、シナリオ        モデルから書き出し、手で直さない
```

規則を持つ単位は、規則が変わったときに実装を直す単位である。core の外の単位が持つ規則のモデルも、その単位の直下の `spec/` に置く。次の表に無い単位も同じ形にする。

| 規則 | 置き場 |
|---|---|
| 業務の規則と業務操作の進行。worker が起動するものと、画面が結果を表示するだけのものを含む | 上の木のとおり core |
| 業務を知らない技術の機構の進行（リースの取得と失効、再試行、差分の同期など） | `libs/<mechanism>/spec/` |
| 別々の実装の両端が守る通信の手順（接続と再接続、取り消し、順序など） | `contracts/spec/` |
| 一つの surface に閉じる操作の進行（未保存の編集、複数の画面にまたがる入力など） | `surfaces/<surface>/spec/` |
| 一つの host に閉じる起動、停止、更新の進行 | `runtimes/<host>/spec/` |
| デプロイ先への反映、移行、巻き戻しの進行 | `deploy/spec/` |

core の外のモデルに、業務の規則を書かない。画面か worker のモデルに業務の規則が要るなら、core が持つ規則が外の単位へ漏れている。
一つの `spec/` に対象が二つ以上あるなら、`spec/<対象>/` に分ける。
専用の言語で書いたモデルも、実装の言語の型と遷移の関数で書いたモデルも、同じ置き場にする。テストの補助の中に置くと、仕様の変更がテストの都合の変更と見分けられず、規則を変える人が業務のコードの隣で見つけられない。実装の言語で書いたモデルは、製品の成果物に入らないテスト専用のモジュールかパッケージにし、製品の型と関数を参照しない。
モデルを探索するコードと、モデルから操作列を組み立てるコードは、実装の型と操作を参照しないので `spec/` に置く。モデルの状態と操作を実装に対応させるコードと、操作列で実装と比べるテストは `spec/` に置かず、[テストの置き場](../tests/layout.md#テストの置き場は確かめる性質を壊しうる原因の範囲で選ぶ)に従って置く。
受入には、モデルの検査と、導き直した図、表、シナリオが置いてあるものと一致することの検査を含める。`spec/` に置くものは、期待値を決めるモデルと検査の設定、生成の範囲を決める操作列の組み立て、導き直したものと比べる図、表、シナリオのどれもテストオラクルなので、`spec/` の全体を[テストオラクルとして宣言する](../tests/layout.md#テストの置き場の外にあるテストオラクルはルートの-gitattributes-に-judge-属性で宣言する)。
設計の一点を調べるために書いて捨てるモデルは、`spec/` に入れない。

- 実現する: [information-owners](../../../principles/documentation/information-owners.md)、[formal-model-as-specification](../../../principles/requirements/formal-model-as-specification.md)
- 判定:
  - 仕様の正本にした形式モデルが、テストの置き場、テストの補助、文書の置き場のどれかにある。
  - コンテキストが二つ以上あるシステムで、一つのコンテキストに閉じる規則のモデルが、そのコンテキストの外にある。
  - 業務の規則のモデルが core の外にあるか、両端が守る通信の手順のモデルが片方の端の単位にある。
  - 製品のコードが形式モデルを参照しているか、製品の成果物に形式モデルが入っている。
  - モデルを変えて導き直していない図、表、シナリオがあっても、受入が合格する。

### 例

コンテキストが一つのシステムで、通知の提案の進行を TLA+ で書いたとき。

```
core/
├─ domain/
├─ application/
├─ infrastructure/
└─ spec/
   ├─ README.md              規則の出所、未決の点、省いた詳細、置いた仮定
   ├─ Proposal.tla           形式モデル
   ├─ Proposal.cfg           探索の範囲と、確かめる性質
   ├─ scenes.md              モデルから書き出した図、表、シナリオ
   └─ traces.mjs             モデルから操作列を書き出すコード
tests/
└─ integration/medium/
   └─ proposal_traces        操作列を実装に流し、モデルの状態と比べるテスト
```

コンテキストが二つ以上あるシステムで、読み取りの進行だけをモデルにし、C# の型と遷移の関数で書いたとき。

```
core/
├─ recognition/
│  ├─ domain/
│  ├─ application/
│  ├─ infrastructure/
│  ├─ spec/
│  │  ├─ Recognition.Spec.csproj     製品のアセンブリと別のプロジェクト
│  │  ├─ RunHandoverModel.cs         状態、操作、遷移の関数
│  │  ├─ RunHandoverExploration.cs   状態の探索と、確かめる性質
│  │  └─ run-handover.md             モデルから書き出した遷移の表
│  └─ tests/
│     └─ RunHandoverConformanceTests.cs   モデルの状態と操作を実装に対応させて比べるテスト
├─ billing/                          形式モデルが無いので spec/ を置かない
└─ composition/
```

core の外で、リースの機構と、画面とサーバーのあいだの再接続の手順をモデルにしたとき。

```
libs/
└─ lease/
   ├─ domain/
   ├─ application/
   ├─ infrastructure/
   ├─ spec/
   │  ├─ README.md         規則の出所、未決の点、省いた詳細、置いた仮定
   │  ├─ Lease.tla         取得、更新、失効、横取りの進行
   │  ├─ Lease.cfg         保持者が二人にならないことの検査と、探索の範囲
   │  └─ scenes.md         モデルから書き出した図、表、シナリオ
   └─ tests/
      └─ lease_traces      操作列を機構の公開 API に流し、モデルの状態と比べるテスト
contracts/
├─ canonical/
├─ protocol/
└─ spec/
   ├─ Reconnect.tla        切断、再接続、再送の順序
   └─ Reconnect.cfg
tests/
└─ contract/medium/
   └─ reconnect_traces     同じ操作列を、クライアントとサーバーのそれぞれに流すテスト
```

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
| spec | 形式モデル、検査の設定、導いた図、表、シナリオ | 同じ `spec/` の中と、モデルを検査する道具 |

どの層も `spec/` を参照しない。`spec/` を参照してよいのは、規則を持つ単位のテストと、ルートの tests だけである。
層とコンテキストを言語のパッケージ（アセンブリ、クレート）に分けるのは、言語の可視性の規則が層をまたぐ型の受け渡しを許すときだけにする。
公開の port の型が内部の domain の型を受け渡せないなど、パッケージを分けると上の表の依存の辺を保てない言語では、core を一つのパッケージにしてフォルダと名前空間で分け、表の辺をアーキテクチャテストで検査する。
コンテキストの単体のテストは、そのコンテキストの中に置く。
core は composition を含め、公開契約の定義と生成物を参照しない。

- 実現する: [stable-abstract-dependencies](../../../principles/modularity/stable-abstract-dependencies.md)
- 判定:
  - domain か application が、infrastructure か他のコンテキストを参照している。
  - コンテキストのあいだに循環した参照がある。
  - `spec/` が製品の型か関数を参照しているか、いずれかの層か composition が `spec/` を参照している。
  - 層かコンテキストをパッケージに分けたために、公開の型を広げるか、表に無い辺を足している。

## 同じコンテキストの集約を同時に変える業務操作はその use-case に置き、複数のコンテキストの判断を揃える調整を port、ワークフロー、composition に置かない

同じコンテキストの中の別々の集約を同時に変える業務操作は、そのコンテキストの application の use-case が各集約の判断を組み、一つのコミットに含める（[application](./application.md)）。use-case が決めるのはコミットの範囲と手順で、どの集約にも属さない業務の規則は [domain](./domain.md#一つの集約に属さない業務の規則はdomain-の純粋な関数に置きuse-case-はその結果で手順を進める) の関数が持つ。
port、統合イベント、ワークフロー、composition を、一つの業務操作のために複数のコンテキストの判断を揃える調整に使わない。

- 実現する: [aggregate-integrity](../../../concerns/consistency/aggregate-integrity.md)、[context-relationships](../../../principles/architecture/context-relationships.md)
- 判定:
  - 同じコンテキストの中で複数の集約を同時に変える処理が、コンテキストをまたぐ操作としてイベント連携か別のコミットに分けられている。
  - 一つの業務操作のために、composition か port が別のコンテキストの業務操作を呼んでいる。

## コンテキストは呼び出し側への公開 API と組み立てのための公開 API だけを公開し、port と adapter の結合を構築 API の内側で行う

呼び出し側への公開 API は、application が業務上の責務から手で定義し、公開契約や生成したインターフェースのコピーにしない。domain の型、port、adapter、レコードを含めない。ドメインイベントはコンテキストの内に閉じ、外へ出す事実は application が統合イベントへ変換して結果に含める。
組み立てのための公開 API は、コンテキストの構築 API だけである。受け取るのは型付きの設定と、libs の公開 API の型やドライバーの接続プールのような技術的な依存に限る。構築 API はコンテキストの最も外側の層（infrastructure があれば infrastructure）に置き、port と adapter の結合をその内側で行う。port のシグネチャが domain の型を受け渡しても、port、adapter、domain は公開 API に出ない。
コンテキストの境界は、言語の可視性の機構（アセンブリ、クレート、モジュールなど）で閉じ、機械で検査できるようにする。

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
