# viewer の構造

viewer は、GUI の surface である。
被ホストであり、host に求める能力を ui port として定め、host（[runtimes](../../runtimes/)）が実装を注入する。

## viewer は app、pages、widgets、features、entities、shared の層に分け、参照を下へだけ向ける

```
viewer/
├─ app/            組立点。初期化、配線、文脈の供給、ui port の受け取り。
├─ pages/
│  └─ <page>       route に対応する画面。
├─ widgets/
│  └─ <widget>     画面の区画。
├─ features/
│  └─ <feature>    利用者の操作。
├─ entities/
│  └─ <entity>     画面の業務モデル。
└─ shared/         host に依らない primitive、design tokens、ui port。
```

参照は app、pages、widgets、features、entities、shared の順に下り、下の層は上の層を参照しない。
features と entities は業務の関心ごとにスライスを置き、技術の種類でまとめない。
各スライスは内部を隠して公開 API だけを公開し、同じ層のスライスは互いを参照しない。複数のスライスが共有するものは下の層に置く。
画面が数枚で業務の関心が一つの viewer は、層を畳んで pages と shared だけで始め、関心が増えたときに分ける。

- 実現する: [consistent-patterns](../../../norms/code/consistent-patterns.md)、[split-by-change-reason](../../../norms/modularity/split-by-change-reason.md)、[proportional-mechanisms](../../../norms/scope/proportional-mechanisms.md)
- 判定:
  - 下の層が上の層を import しているか、同じ層のスライスが互いを import している。
  - スライスが、技術の種類（components、hooks、api）でまとめられている。
  - 画面が数枚の viewer に、空に近い層とスライスが並んでいる。

## viewer は host の API を参照せず、通信と観測の収集を ui port で受ける

viewer は host の分岐を持たず、host の API や型を参照しない。
remote の通信、エラーの報告と telemetry の収集は ui port として定め、host が実装を注入する。viewer 自体は通信と収集の機構を持たない。
host に依らない技術的な処理は [libs](../../libs/layout.md) の公開 API を直接使う。

- 実現する: [purpose-driven-ports](../../../norms/modularity/purpose-driven-ports.md)
- 判定: viewer のソースに、特定の host の API か型の import がある。

## viewer は client で描画し、初回の表示か検索の索引が要件になったときだけ server で描画する

viewer の既定は、browser の中で描画し、データを remote の core から ui port で受ける形である。
初回の表示の速さか、検索の索引に載ることが要件として測れたときだけ、server での描画（SSR、server component）を足す。
server で描画するときも、要件が求める範囲（初回に表示する内容、索引に載せる頁）だけを server へ移す。利用者の操作に応じて状態を変える部品は client に残し、表示するだけで操作を持たない部品は server で完結させる。部品を server へ移すかは、client へ送るコードとデータの減りと、server と client の境界を越える受け渡し（直列化できる値に限る props、往復の数）の増えを比べて決める。特定の枠組みの採用は [languages](../../../languages/) の採用ファイルによる。
server で描画するなら、描画のために core を呼ぶ処理と、client から呼べる server の関数（server action）は server の公開の入口であり、[server](../server/layout.md) の routes と同じ認証、認可、入力の検証を受ける。client へ送る部品と server だけで動く部品の境界は、ファイルの置き場か宣言で見分けられるようにする。

- 実現する: [proportional-mechanisms](../../../norms/scope/proportional-mechanisms.md)、[evaluate-at-entry](../../../norms/authorization/evaluate-at-entry.md)
- 判定:
  - 初回の表示か検索の索引の要件を測らずに、server での描画を入れている。
  - server action か server の描画の処理が、routes の認可と入力の検証を通らずに core を呼んでいる。
  - 部品が client へ送られるか server だけで動くかが、置き場か宣言で見分けられない。
  - 初回の表示か索引の要件の外の頁まで、server での描画に移している。
  - 操作を持たない部品が、操作の部品と同じ境界の中にあるために client へ送られている。

## 状態は正本の所在と寿命で分けて置く

remote の状態（正本が surface の外の系にあり、viewer は取得した写しを持つ）は、cache、再取得、無効化を備えた仕組みで扱い、local の入れ物へ複製しない。型は generated の型を使う。
local の状態は、URL（遷移と共有で寿命が決まる）を pages、一時（一つのコンポーネントに閉じる）を各コンポーネント、横断（複数のコンポーネントで共有）を共有する複数のスライスの下の層に置き、分類の違う状態を一つの入れ物に混ぜない。

- 実現する: [bounded-staleness](../../../norms/caching/bounded-staleness.md)、[information-owners](../../../norms/documentation/information-owners.md)
- 判定:
  - remote の値が local の store に複製され、再取得の後に食い違う。
  - 書き込みの後に、関係する remote の状態の無効化が無い。

## 一覧と詳細は、route を分けるなら別の page に、並置するなら一つの page の widget にし、一覧の条件を URL に置く

route を分ける組み方では、一覧の page と詳細の page を分け、検索の条件、絞り込み、選択を一覧の URL の状態に置いて、詳細から戻ったときに復元する。
並置する組み方では、一つの page を一覧と詳細の widget で構成し、選択を URL の状態に置く。
どちらを選ぶかの判断は [workflow-aligned-navigation](../../../norms/experience/workflow-aligned-navigation.md) が持つ。

- 実現する: [workflow-aligned-navigation](../../../norms/experience/workflow-aligned-navigation.md)
- 判定:
  - 一覧の検索の条件か選択が、コンポーネントの一時の状態にだけあり、詳細から戻ると消える。
  - 並置の組み方で、一覧と詳細が別の page の状態を読み合っている。

## 選択肢は入力先の操作が公開する集合から ui port で受け、区分は識別子で送る

業務の区分の識別子と表示名を分け、表示名や表示順から送る区分を復元しない。
選択肢は、入力先の操作が公開する選択可能な集合から ui port を通して受け取り、認可、現在の状態、廃止による制限を viewer で別に定めない。
同じ値の選択は、どの画面でも entities か shared の同じ部品で受ける。

- 実現する: [constrained-input](../../../norms/experience/constrained-input.md)、[consistent-components](../../../norms/experience/consistent-components.md)
- 判定:
  - viewer が独自の一覧で選択肢を絞り、操作が受け付けない値を送れる。
  - 同じ値の選択が、画面ごとに別の部品か別の候補の源で受けられている。

## 見た目の値は design tokens に集め、振る舞いは headless の部品に置く

色、間隔、字形の値は shared の design tokens に集め、コンポーネントは token を用途で参照する（値が同じでも用途が違えば別の token にする）。
配置は host に依らない layout primitive で組む。
振る舞いと可達性（focus、keyboard、ARIA）は見た目を持たない headless の部品が持ち、テーマで外観を変えても状態の条件と可能な操作を変えない。

- 実現する: [consistent-components](../../../norms/experience/consistent-components.md)、[keyboard-operation](../../../norms/accessibility/keyboard-operation.md)
- 判定:
  - コンポーネントに、色や間隔の値が直接書かれている。
  - 同じ目的の操作の部品が、画面ごとに別の keyboard の振る舞いを持つ。

## 文言は単一の locale で作り、多言語化は要求が現れたときに足す

viewer は単一の locale で作り、文言は shared の一つの文言の資源に置いて、コンポーネントは識別子で引く。

- 実現する: [no-speculation](../../../norms/scope/no-speculation.md)、[message-resources](../../../norms/localization/message-resources.md)
- 前提: `利用者の言語と地域: 一つ`。
- 判定:
  - 多言語の要求が無いのに、文言の翻訳の仕組みと複数の locale の資源がある。
  - コンポーネントに、画面に出す文言が直に書かれている。
