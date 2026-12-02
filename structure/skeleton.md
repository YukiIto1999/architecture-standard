# skeleton

skeleton は、対象プロジェクトの root の形という手段を置く。
どの仕組みを置くかの判断は [proportional-mechanisms](../principles/construction/proportional-mechanisms.md) が持ち、ここは前提が成り立ったときの置き方を書く。
下の節の前提に当たらない成果物は、最後の節の一般の置き方に従う。

## 業務の判断を値と純粋な関数に置き、I/O を adapter と入口に置く

最小の形でも、業務の判断と I/O を別の関数かモジュールに分ける。

- 実現する: [effects-at-boundaries](../principles/separation/effects-at-boundaries.md)
- 判定: 業務の判断の関数が、ファイル、データストア、ネットワーク、時刻を直接読み書きする。

## 一つの入口と一つの core から始め、一つのパッケージで足りる間はモジュールで分ける

```
<project>/
├─ core/              業務の判断と、それが使う I/O の adapter
└─ surfaces/<入口>/    利用者が使う一つの入口と、core を組み立てる組立点
```

一つの言語の一つのパッケージで足りる間は、core と入口を同じパッケージの中のモジュールとして分ける。
ファイルの配置は言語の規約（[languages](../languages/)）に、core の内部は [core/layout](./core/layout.md) の最小の形に従う。
テストは言語の規約の置き場に置く。
下の節の単位は、それぞれの前提が成り立つまで置かない。
`利用者: 所有者だけ`、`到達範囲: 同じ計算機`、`同時に書く主体: 一つ`、`成果物の流通: 主体の中で完結する` の系では、server、データストアのサーバー、BFF、認可の基盤、worker、deploy の前提がどれも成り立たない。

- 実現する: [proportional-mechanisms](../principles/construction/proportional-mechanisms.md)、[simplicity-by-default](../principles/construction/simplicity-by-default.md)
- 判定: 下の節のどの前提にも当たらない単位が root にある。

## 正本が系の外の既存の置き場にあれば、core の adapter がそこを直接読み書きする

利用者のファイル群、利用者が別のアプリケーションで編集する文書、外部のサービスを読み書きする adapter を core の infrastructure に置き、port の背後でその置き場を正本として扱う。
速く読むための控えを持つなら、置き場から作り直す処理を同じ adapter の側に置く。

- 実現する: [source-stays-in-place](../principles/data/source-stays-in-place.md)
- 判定:
  - 置き場の内容を取り込むデータストアが core の中にあり、書き込みがそこだけに向かう。
  - 控えを置き場から作り直す処理が無い。

## 一つの主体だけが書く系の中の状態は、ローカルのファイルか組み込みのデータストアに置く

- 実現する: [proportional-mechanisms](../principles/construction/proportional-mechanisms.md)
- 前提: `同時に書く主体: 一つ`。
- 判定: データストアのサーバーがある。

## 複数の主体が同時に書く状態は、core の infrastructure の store から共有のデータストアで持つ

- 実現する: [no-shared-mutable-state](../concerns/concurrency/no-shared-mutable-state.md)、[single-write-path](../concerns/transaction/single-write-path.md)
- 前提: `同時に書く主体: 複数`。
- 判定: 複数のプロセスが、同期の仕組みを持たないファイルを同時に書く。

## core をコンテキストごとに分け、組み立てを core/composition に置く

- 実現する: [context-relationships](../principles/separation/context-relationships.md)、[split-by-change-reason](../principles/separation/split-by-change-reason.md)
- 前提: 業務のコンテキストが二つ以上ある。
- 判定: 二つのコンテキストの判断と状態が、一つのモジュールに混ざっている。

## core と各入口を root の別のパッケージにする

- 実現する: [information-hiding](../principles/separation/information-hiding.md)
- 前提: core を使う入口が二つ以上あるか、入口と core の言語かパッケージが違う。
- 判定: 入口が core のパッケージの内部のモジュールへ到達している。

## 外の利用側と交わす契約は contracts に置き、両端のコードが分かれるなら生成物も contracts に置く

`contracts/canonical` と、通信に応じた `http` か `protocol`、core へつなぐ `adapters` を置く。
主体の外のスクリプトが読む CLI の出力の形だけの契約は、contracts を置かずに surface の型を正本にしてよい。
契約の両端のコードが分かれるなら `contracts/generated` と `contracts/toolchain` を足す。

- 実現する: [contract-model-separation](../principles/modeling/contract-model-separation.md)、[single-contract-source](../principles/modeling/single-contract-source.md)
- 前提: `外の利用側: いる`。
- 判定:
  - core の型が、そのまま外の利用側への応答の形になっている。
  - 両端のコードが分かれるのに、generated が無く、両端が手書きの型で同じ契約を写している。

## core の操作を外から受ける入口として、surfaces/server か埋め込みの surface を置く

- 実現する: [proportional-mechanisms](../principles/construction/proportional-mechanisms.md)
- 前提: `呼び出し元: 別のプロセスか計算機がある`。
- 判定: 同じプロセスの中だけで使う core の前に、server がある。

## 認可は公開入口で強制する

- 実現する: [declarative-access-guards](../concerns/authorization/declarative-access-guards.md)、[evaluate-at-entry](../concerns/authorization/evaluate-at-entry.md)、[proportional-mechanisms](../principles/construction/proportional-mechanisms.md)
- 前提: `権限の差: あり`。
- 判定: `権限の差: なし` の系に、認可の基盤がある。

## server が配るページの利用者を認証するなら、server に token を持つ BFF を置く

- 実現する: [browser-session](../concerns/authentication/browser-session.md)
- 前提: server が配るページ（Web の viewer）の利用者を、server が認証する。
- 判定: server が配るページの viewer が、access token を自分で持って API を呼んでいる。

## 背景の処理を worker のプロセスに分けるかは、worker の構造の節で決める

worker を置く前提と判定は [worker](./surfaces/worker/layout.md) の「背景の処理は、要求の処理と資源や停止を分けたいときだけ worker のプロセスに分ける」が持つ。どこで動かすかによらず、応答の後も続く処理には所有者を置く。

- 実現する: [structured-concurrency](../concerns/concurrency/structured-concurrency.md)
- 前提: 要求への応答の後も続く処理か、時刻で始まる処理がある。
- 判定: 要求の処理が、応答の後も続く処理を所有者なしに始めている。

## host の中で動く surface と host を、surfaces と runtimes に分けて置く

surfaces には抽象の対話様式（viewer、extension）を、runtimes には具体の host の名を置き、両方に同じ名を並べない。

- 実現する: [purpose-driven-ports](../principles/separation/purpose-driven-ports.md)、[classification-granularity](../principles/separation/classification-granularity.md)
- 前提: GUI をブラウザ、desktop の shell、mobile の shell で動かすか、IDE、ブラウザ、application の拡張として動く。
- 判定: viewer か extension のソースに、host の API の型が現れる。

## 自作する業務を知らない技術契約は libs/\<mechanism\> に置き、各消費側が直接依存する

- 実現する: [reuse-before-new](../principles/construction/reuse-before-new.md)、[split-by-change-reason](../principles/separation/split-by-change-reason.md)
- 前提: 業務を知らない技術契約を自作すると決めた。
- 判定: 業務を知らない技術の部品が core の中にあり、入口がそれを core 経由で使っている。

## 検証は同じ task 名で、リポジトリの入口の一つのコマンドから走らせる

単一の言語の単一のパッケージなら、言語の native な task 実行を使う。
言語かパッケージが二つ以上なら root を workspace にし、orchestrator（採用は [tools/build/nx](../tools/build/nx.md)）は task graph の順序、affected の選択、cache だけを担う。

- 実現する: [machine-enforced-constraints](../principles/verification/machine-enforced-constraints.md)、[consistent-patterns](../principles/construction/consistent-patterns.md)
- 判定: 検証を走らせるのに、パッケージごとに別のコマンドを順に打つ必要がある。

## root をまたぐ依存の表を、root の tests の arch テストで検査する

arch テストは、ソースの依存を runtime、ビルド、テストの phase ごとに、成果物の消費と区別して検査し、ビルドかテストの依存が production の成果物へ混入したら失敗する。
検査の対象の単位（コンテキスト、機構、surface、runtime）は実際のフォルダから導き、単位を足しても検査から漏れないようにする。
言語ごとの検査は [languages](../languages/) の inspection が実現する。

- 実現する: [machine-enforced-constraints](../principles/verification/machine-enforced-constraints.md)、[enforce-existence](../principles/verification/enforce-existence.md)
- 前提: root が二つ以上のパッケージに分かれている。
- 判定:
  - 依存の表に無い辺が、検査に落ちずに入っている。
  - 検査の対象の単位を手で列挙していて、足した単位が検査から漏れる。

## 配備と配布の定義は deploy に置く

- 実現する: [proportional-mechanisms](../principles/construction/proportional-mechanisms.md)
- 前提: `成果物の流通: 主体の外へ配る` か、作った計算機の外の配備先で動かす。
- 判定: 作った計算機でだけ使う成果物に、deploy がある。

## 製品がライブラリなら、公開 API を利用側への公開面にし、入口と deploy を置かない

- 実現する: [information-hiding](../principles/separation/information-hiding.md)
- 前提: 製品がライブラリで、`外の利用側: いる`。
- 判定: ライブラリに、利用側が使わない入口か deploy がある。

## 上の節に当たらない成果物は、変更理由を共有する最も近い単位の内側に置く

生成のスクリプト、性能の計測、子プロセスの入口などは、変更理由を共有する root の単位、パッケージ、コンテキストの中に置き、その単位の依存の規則に従う。

- 実現する: [split-by-change-reason](../principles/separation/split-by-change-reason.md)、[consistent-patterns](../principles/construction/consistent-patterns.md)
- 判定: root の直下に、どの単位とも変更理由を共有しない置き場がある。

## root の単位

| 単位 | 文書 |
|---|---|
| core | [core/layout](./core/layout.md) |
| libs | [libs](./libs/layout.md) |
| contracts | [contracts](./contracts/layout.md) |
| surfaces | [surfaces](./surfaces/README.md) |
| runtimes | [runtimes](./runtimes/README.md) |
| deploy | [deploy](./deploy/layout.md) |
| tests | [tests](./tests/layout.md) |

## 依存は入口と adapter から業務の判断へ一方向に張り、root をまたぐ依存は表の辺を既定にする

一つのパッケージの中でも、入口と adapter のモジュールから業務の判断のモジュールへ一方向に依存させ、循環させない。
入口の追加は surfaces の直下に閉じ、既存の core と他の入口を変えない。
root をまたぐときは、同じリポジトリの中でも参照先の公開面だけを使う。
表の「依存してよい先」は許可された辺であり、その先へ依存しないことは違反ではない。
表に無い辺が要るときは、依存を一方向に保てるかに照らして決め、プロジェクトの arch テストの許可表へ加える。
成果物の消費、localhost のサービスやファイルシステムへの接続は、ソースの依存と区別する。

production のソースの依存:

| 参照元 | 依存してよい先 |
|---|---|
| core | libs |
| libs | 他の libs の機構の公開 domain と application |
| contracts/generated | libs |
| contracts/adapters | core の利用側への公開面、libs、contracts/generated の型・構築・codec と提供側の Interface |
| server、console、worker、埋め込みの surface | core、libs、contracts/adapters、contracts/generated の型・構築・codec と提供側の接続 |
| viewer、extension | libs、contracts/generated の型・構築・codec。UI を持つ extension は viewer の公開 API |
| runtimes/\<host\> | libs、ホストする surface の公開面、host の API、contracts/generated の型・構築・codec と通信クライアント。core を埋め込む host は core と contracts/adapters。HTTP の surface を自己ホストする host は、その surface の routes |
| deploy | 配備の機構に使う libs の公開 API |

ビルドとテストにだけある依存:

| 参照元 | 依存してよい先 |
|---|---|
| 各単位のビルド | libs の compile 時の道具 |
| root の tests | 各 root の公開面 |
| root の tests と各単位のテストパッケージ | libs の機構の testing パッケージ |
| 契約を検査するテストパッケージ | contracts/canonical、http、protocol |

成果物の消費:

| 消費元 | 消費してよい成果物 |
|---|---|
| deploy | 配備する surface と runtime の成果物、スキーマの移行の成果物と適用時の設定 |
| 埋め込みの surface を同梱する runtime | その埋め込みの surface の成果物 |
| root の tests | 検証する成果物 |

- core は composition を含め、contracts、surfaces、runtimes、deploy、tests を参照しない。
- deploy と tests は、他の root のソースの依存先にしない。tests は deploy のスクリプト、設定、secret を実行の部品として再利用しない。
- contracts/canonical、http、protocol は生成と契約の検査の入力であり、実行時の依存先ではない。contracts/toolchain はビルドだけの入力である。
- 各消費側は、使う libs の機構へ直接依存して自分のパッケージで宣言し、core や別の入口を経由した再公開を求めない。
- canonical の operation を HTTP へ束ねる写像の正本は contracts/http である。runtime が HTTP の surface を自己ホストするときは、その routes を参照し、同じ写像を二度作らない。

- 実現する: [stable-abstract-dependencies](../principles/separation/stable-abstract-dependencies.md)、[information-hiding](../principles/separation/information-hiding.md)
- 判定:
  - 業務の判断のモジュールが、入口か adapter のモジュールを import している。
  - 入口を足すのに、core か他の入口を変えている。
  - 表に無い辺のソースの依存があり、許可表にも無い。
  - 同じリポジトリの中で、参照先のパッケージの内部へ到達している。
  - 同じ HTTP の写像が、contracts/http の外にもある。
