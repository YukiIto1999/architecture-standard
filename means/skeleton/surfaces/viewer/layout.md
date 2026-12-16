# viewer の構造

viewer は、GUI の surface である。
ホストされる側であり、host に求める能力を ui port として定め、host（[runtimes](../../runtimes/)）が実装を注入する。

## viewer は app、pages、widgets、features、entities、shared の層に分け、参照を下へだけ向ける

```
viewer/
├─ app/            コンポジションルート。初期化、配線、文脈の供給、ui port の受け取り。
├─ pages/
│  └─ <page>       route に対応する画面。
├─ widgets/
│  └─ <widget>     画面の領域。
├─ features/
│  └─ <feature>    利用者の操作。
├─ entities/
│  └─ <entity>     画面の業務モデル。
└─ shared/         host に依らない primitive、design tokens、ui port。
```

参照は app、pages、widgets、features、entities、shared の順に下り、下の層は上の層を参照しない。
features と entities は業務の関心ごとにスライスを置き、技術の種類でまとめない。
各スライスは内部を隠して公開 API だけを公開し、同じ層のスライスは互いを参照しない。複数のスライスが共有するものは下の層に置く。
画面が数枚で業務の関心が一つの viewer は、層をまとめて pages と shared だけで始め、関心が増えたときに分ける。

- 実現する: [consistent-patterns](../../../../principles/code/consistent-patterns.md)、[split-by-change-reason](../../../../principles/modularity/split-by-change-reason.md)、[proportional-mechanisms](../../../../principles/scope/proportional-mechanisms.md)
- 判定:
  - 下の層が上の層をインポートしているか、同じ層のスライスが互いをインポートしている。
  - スライスが、技術の種類（`components`、`hooks`、`api`）でまとめられている。
  - 画面が数枚の viewer に、空に近い層とスライスが並んでいる。

## viewer は host の API を参照せず、通信と観測の収集を ui port で受ける

viewer は host ごとの分岐を書かず、host の API や型を参照しない。
remote の通信、エラーの報告とテレメトリの収集は ui port として定め、host が実装を注入する。viewer 自体は通信と収集の機構を持たない。
host に依存しない技術的な処理は [libs](../../libs/layout.md) の公開 API を直接使う。

- 実現する: [purpose-driven-ports](../../../../principles/modularity/purpose-driven-ports.md)
- 判定: viewer のソースに、特定の host の API か型のインポートがある。

## viewer はクライアントで描画し、初回の表示か検索インデックスが要件になったときだけサーバーで描画する

viewer の既定は、ブラウザの中で描画し、データを remote の core から ui port で受け取る形である。
初回の表示の速さか、検索インデックスに載ることが要件として測れたときだけ、サーバーでの描画（SSR、サーバーコンポーネント）を追加する。
サーバーで描画するときも、要件が求める範囲（初回に表示する内容、インデックスに載せるページ）だけをサーバーへ移す。利用者の操作に応じて状態を変えるコンポーネントはクライアントに残し、表示するだけで操作を受け付けないコンポーネントはサーバーで完結させる。コンポーネントをサーバーへ移すかどうかは、クライアントへ送るコードとデータがどれだけ減るかと、サーバーとクライアントの境界を越える受け渡し（シリアライズできる値に限る props、往復の回数）がどれだけ増えるかを比べて決める。特定のフレームワークの採用は [means](../../../README.md) の採用ファイルによる。
サーバーで描画する場合、描画のために core を呼ぶ処理と、クライアントから呼べるサーバーの関数（サーバーアクション）はサーバーの公開エンドポイントであり、[server](../server/layout.md) の routes と同じ認証、認可、入力の検証を受ける。クライアントへ送るコンポーネントとサーバーだけで動くコンポーネントの境界は、ファイルの置き場か宣言で見分けられるようにする。

- 実現する: [proportional-mechanisms](../../../../principles/scope/proportional-mechanisms.md)、[evaluate-at-entry](../../../../concerns/authorization/evaluate-at-entry.md)
- 判定:
  - 初回の表示か検索インデックスの要件を測らずに、サーバーでの描画を入れている。
  - サーバーアクションかサーバーでの描画の処理が、routes の認可と入力の検証を通らずに core を呼んでいる。
  - コンポーネントがクライアントへ送られるかサーバーだけで動くかが、置き場か宣言で見分けられない。
  - 初回の表示かインデックスの要件の対象外のページまで、サーバーでの描画に移している。
  - 操作を受け付けないコンポーネントが、操作を受け付けるコンポーネントと同じ境界の中にあるために、クライアントへ送られている。

## 状態は正本の所在と寿命で分けて置く

remote の状態（正本が surface の外のシステムにあり、viewer は取得したコピーを保持する）は、キャッシュ、再取得、無効化を備えた仕組みで扱い、ローカルの入れ物へコピーしない。型は generated の型を使う。
ローカルの状態は種類ごとに置き場を分け、種類の違う状態を一つの入れ物に混ぜない。URL の状態（遷移と共有で寿命が決まる）は pages に、一時的な状態（一つのコンポーネントに閉じる）は各コンポーネントに、横断的な状態（複数のコンポーネントで共有する）は共有する複数のスライスより下の層に置く。

- 実現する: [bounded-staleness](../../../../concerns/caching/bounded-staleness.md)、[information-owners](../../../../principles/documentation/information-owners.md)
- 判定:
  - remote の値がローカルのストアにコピーされ、再取得の後に食い違う。
  - 書き込みの後に、関係する remote の状態の無効化が無い。

## 一覧と詳細は、ルートを分けるなら別のページに、並置するなら一つのページのウィジェットにし、一覧の条件を URL に置く

ルートを分ける組み方では、一覧のページと詳細のページを分け、検索の条件、絞り込み、選択を一覧の URL の状態に置いて、詳細から戻ったときに復元する。
並置する組み方では、一つのページを一覧と詳細のウィジェットで構成し、選択を URL の状態に置く。
どちらを選ぶかの判断基準は [workflow-aligned-navigation](../../../../concerns/presentation/workflow-aligned-navigation.md) が定める。

- 実現する: [workflow-aligned-navigation](../../../../concerns/presentation/workflow-aligned-navigation.md)
- 判定:
  - 一覧の検索の条件か選択が、コンポーネントの一時的な状態にだけあり、詳細から戻ると消える。
  - 並置の組み方で、一覧と詳細が別のページの状態を読み合っている。

## 選択肢は入力先の操作が公開する集合から ui port で受け、区分は識別子で送る

業務の区分の識別子と表示名を分け、表示名や表示順から送る区分を復元しない。
選択肢は、入力先の操作が公開する選択可能な集合から ui port を通して受け取り、認可、現在の状態、廃止による制限を viewer で別に定めない。
同じ値の選択は、どの画面でも entities か shared の同じコンポーネントで受ける。

- 実現する: [constrained-input](../../../../concerns/interaction/constrained-input.md)、[consistent-components](../../../../concerns/interaction/consistent-components.md)
- 判定:
  - viewer が独自の一覧で選択肢を絞り、操作が受け付けない値を送れる。
  - 同じ値の選択が、画面ごとに別のコンポーネントか別の候補のソースで受けられている。

## 見た目の値はデザイントークンに集め、振る舞いはヘッドレスのコンポーネントに置く

色、間隔、タイポグラフィの値は shared のデザイントークンに集め、コンポーネントはトークンを用途で参照する（値が同じでも用途が違えば別のトークンにする）。
配置は host に依存しないレイアウトプリミティブで組む。
振る舞いとアクセシビリティ（フォーカス、キーボード、ARIA）は、見た目を持たないヘッドレスのコンポーネントが受け持つ。テーマで外観を変えても、状態の条件と可能な操作は変えない。

- 実現する: [consistent-components](../../../../concerns/interaction/consistent-components.md)、[keyboard-operation](../../../../concerns/accessibility/keyboard-operation.md)
- 判定:
  - コンポーネントに、色や間隔の値が直接書かれている。
  - 同じ目的の操作を担うコンポーネントが、画面ごとに異なるキーボード操作の振る舞いをする。

## 文言は単一のロケールで作り、多言語化は要求が現れたときに足す

viewer は単一のロケールで作り、文言は shared にある一つの文言リソースに置いて、コンポーネントは識別子で参照する。

- 実現する: [no-speculation](../../../../principles/scope/no-speculation.md)、[message-resources](../../../../concerns/localization/message-resources.md)
- 前提: `ロケール: 一つ`。
- 判定:
  - 多言語の要求が無いのに、文言の翻訳の仕組みと複数のロケールのリソースがある。
  - コンポーネントに、画面に出す文言が直に書かれている。
