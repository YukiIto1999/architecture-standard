# skeleton

skeleton は、対象プロジェクトの root の形という手段を置く。
どの仕組みを置くかの判断は [proportional-mechanisms](../norms/scope/proportional-mechanisms.md) が持ち、ここは前提が成り立ったときの置き方を書く。
下の節の前提に当たらない成果物は、最後の節の一般の置き方に従う。

## 既存の構成が下の置き方と違えば、規範に反する差と手段だけの差を分け、手段だけの差は揃える便益と費用を比べてから揃えるか残すかを決める

既存のプロジェクトに当てるときは、差ごとに、下の節の判定が実現する規範（必須か、前提が成り立つ既定）に反するのか、規範は満たしていて置き場やディレクトリの名などの手段だけが違うのかを先に分ける。
必須の規範に反する差は逸脱にできないので、直す計画に入れる。前提が成り立つ既定の規範に反する差は、直すか、その規範からの逸脱として記録する。
手段だけの差は、揃えると守れる性質（読み手が置き場を探せる、arch テストか生成の入口を共有できる）と、移す変更、試験の作り直し、利用側への影響、運用の費用を比べ、便益が費用を上回るときだけ揃える。揃えないなら、外した既定、代わりの形、理由、見直しの契機を逸脱の一覧に書き、変更の多い単位から少しずつ揃える計画にするか、そのまま残す。

- 実現する: [decision-records](../norms/documentation/decision-records.md)、[proportional-mechanisms](../norms/scope/proportional-mechanisms.md)
- 前提: 既存のプロジェクトに標準を当てる。
- 判定:
  - 規範に反するか手段だけの差かを分けずに、既存の構成を一括で置き方へ移している。
  - 手段だけの差を揃える変更に、守れる性質と費用の比べが無い。
  - 揃えないと決めた手段の差が、逸脱の一覧に無い。

## 業務の判断を値と純粋な関数に置き、I/O を adapter と入口に置く

最小の形でも、業務の判断と I/O を別の関数かモジュールに分ける。

- 実現する: [effects-at-boundaries](../norms/effects/effects-at-boundaries.md)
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

- 実現する: [proportional-mechanisms](../norms/scope/proportional-mechanisms.md)、[simplicity-by-default](../norms/scope/simplicity-by-default.md)、[deployment-units](../norms/architecture/deployment-units.md)
- 判定: 下の節のどの前提にも当たらない単位が root にある。

## 正本が系の外の既存の置き場にあれば、core の adapter がそこを直接読み書きする

利用者のファイル群、利用者が別のアプリケーションで編集する文書、外部のサービスを読み書きする adapter を core の infrastructure に置き、port の背後でその置き場を正本として扱う。
速く読むための控えを持つなら、置き場から作り直す処理を同じ adapter の側に置く。

- 実現する: [source-stays-in-place](../norms/facts/source-stays-in-place.md)
- 判定:
  - 置き場の内容を取り込むデータストアが core の中にあり、書き込みがそこだけに向かう。
  - 控えを置き場から作り直す処理が無い。

## 一つの主体だけが書く系の中の状態は、ローカルのファイルか組み込みのデータストアに置く

全体を一度に読み書きする小さな状態（設定、一つの文書）はファイルに置き、書くときは一時ファイルへ書いてから置き換えて、途中で止まっても壊れた中身を残さない。
一部だけを探すか更新する状態、複数の箇所を一緒に変える状態、全体を読むと遅くなる大きさの状態は、組み込みのデータストア（SQLite のようなプロセス内の DB）に置き、問い合わせ、部分の更新、原子性をデータストアに任せる。

- 実現する: [proportional-mechanisms](../norms/scope/proportional-mechanisms.md)
- 前提: `同時に書く主体: 一つ`。
- 判定:
  - データストアのサーバーがある。
  - ファイルの状態を、その場で上書きして書いている。
  - ファイルの状態の一部を探すか更新するために、全体を読み直して書き直す処理を自分で持っている。

## 複数の主体が同時に書く状態は、core の infrastructure の store から共有のデータストアで持つ

- 実現する: [no-shared-mutable-state](../norms/concurrency/no-shared-mutable-state.md)、[single-write-path](../norms/consistency/single-write-path.md)
- 前提: `同時に書く主体: 複数`。
- 判定: 複数のプロセスが、同期の仕組みを持たないファイルを同時に書く。

## core をコンテキストごとに分け、組み立てを core/composition に置く

- 実現する: [context-boundaries](../norms/architecture/context-boundaries.md)、[context-relationships](../norms/architecture/context-relationships.md)、[split-by-change-reason](../norms/modularity/split-by-change-reason.md)
- 前提: 業務のコンテキストが二つ以上ある。
- 判定: 二つのコンテキストの判断と状態が、一つのモジュールに混ざっている。

## core と各入口を root の別のパッケージにする

- 実現する: [information-hiding](../norms/modularity/information-hiding.md)
- 前提: core を使う入口が二つ以上あるか、入口と core の言語かパッケージが違う。
- 判定: 入口が core のパッケージの内部のモジュールへ到達している。

## 外の利用側と交わす契約は contracts に置き、両端のコードが分かれるなら生成物も contracts に置く

`contracts/canonical` と、通信に応じた `http`、`protocol`、`rpc` のいずれか、core へつなぐ `adapters` を置く。
同じ言語の同じプロセスから core を直接呼ぶだけの host は外の利用側に当たらず、contracts を置かずに core の公開 application の入口を呼ぶ（[surfaces](./surfaces/README.md#入口は業務判断を持たずcore-の公開入口か-remote-の操作へ渡す)）。
contracts を置かずに surface の型を契約の正本にする場合は、[contracts/layout](./contracts/layout.md#contracts-と各層はその層の契機があるときだけ置く) が決める。
契約の両端のコードが分かれるなら `contracts/generated` と `contracts/toolchain` を足す。

- 実現する: [contract-model-separation](../norms/contracts/contract-model-separation.md)、[single-contract-source](../norms/contracts/single-contract-source.md)
- 前提: `外の利用側: いる`。
- 判定:
  - core の型が、そのまま外の利用側への応答の形になっている。
  - 両端のコードが分かれるのに、generated が無く、両端が手書きの型で同じ契約を写している。

## core の操作を外から受ける入口として、surfaces/server か埋め込みの surface を置く

core を呼ぶ相手の居場所で、入口を次から選ぶ。

| 呼ぶ相手 | 入口 | 節 |
|---|---|---|
| 別の計算機か、host が起動しない別のプロセスから、待っている API を呼ぶ | surfaces/server | [server](./surfaces/server/layout.md) |
| host が同梱して起動する別のプロセスか、別の言語から native ライブラリ（ABI）として同じプロセスに読み込む | 埋め込みの surface | [embedded](./surfaces/embedded/layout.md) |
| 同じ言語の同じプロセスから直接呼ぶ | 入口を置かず、core の公開 application の入口を呼ぶ | [runtimes](./runtimes/README.md#host-が-core-を使う形はremoteプロセス内埋め込みの-surface-の同梱の三つから選ぶ) |

- 実現する: [proportional-mechanisms](../norms/scope/proportional-mechanisms.md)、[information-hiding](../norms/modularity/information-hiding.md)
- 前提: `呼び出し元: 別のプロセスか計算機がある` か、別の言語から core を native ライブラリとして読み込む。
- 判定:
  - 同じプロセスの中だけで使う core の前に、server がある。
  - 同じ言語の同じプロセスから core を呼ぶだけの host のために、contracts の層か埋め込みの surface を置いている。
  - 別の言語の host が、ABI を埋め込みの surface として置かずに core の内部の型へ直接結び付いている。

## 認可は公開入口で強制する

- 実現する: [declarative-access-guards](../norms/authorization/declarative-access-guards.md)、[evaluate-at-entry](../norms/authorization/evaluate-at-entry.md)、[proportional-mechanisms](../norms/scope/proportional-mechanisms.md)
- 前提: `権限の差: あり`。
- 判定:
  - `権限の差: なし` の系に、認可の基盤がある。
  - 公開入口に認可の宣言が無く、入口の後ろの業務の関数の中で利用者の権限を確かめている。

## server が配るページの利用者を認証するなら、server に token を持つ BFF を置く

- 実現する: [browser-session](../norms/authentication/browser-session.md)
- 前提: server が配るページ（Web の viewer）の利用者を、server が認証する。
- 判定: server が配るページの viewer が、access token を自分で持って API を呼んでいる。

## 応答の後も続く処理を別のプロセスに分けるかは、worker の構造の前提で決める

応答の後も続く処理と時刻で始まる処理は、要求を処理するプロセスの中で始め、資源か停止を要求の処理と分ける理由ができたときに surfaces/worker へ分ける。分ける前提と判定は [worker](./surfaces/worker/layout.md#背景の処理は要求の処理と資源や停止を分けたいときだけ-worker-のプロセスに分ける) が持つ。
どちらに置いても、処理の所有、失敗の受け取り、停止での合流は [structured-concurrency](../norms/concurrency/structured-concurrency.md) に従う。

- 実現する: [proportional-mechanisms](../norms/scope/proportional-mechanisms.md)
- 前提: 要求への応答の後も続く処理か、時刻で始まる処理がある。
- 判定: worker の節の前提（資源か停止を分ける理由）が無いのに、背景の処理のためだけに別のプロセスか queue の基盤がある。

## host の中で動く surface と host を、surfaces と runtimes に分けて置く

surfaces には抽象の対話様式（viewer、extension）を、runtimes には具体の host の名を置き、両方に同じ名を並べない。

- 実現する: [purpose-driven-ports](../norms/modularity/purpose-driven-ports.md)、[classification-granularity](../norms/modularity/classification-granularity.md)
- 前提: GUI をブラウザ、desktop の shell、mobile の shell で動かすか、IDE、ブラウザ、application の拡張として動く。
- 判定: viewer か extension のソースに、host の API の型が現れる。

## 製品が読む model を同じリポジトリで学習するなら、学習の工程を root の training に置き、製品との境界を版の付いた包みだけにする

```
<project>/
└─ training/      学習の素材の取得と合成、学習、評価、交換形式と包みの書き出し
```

学習の工程は、製品の単位と別の理由（model の族、学習の手順、素材）で変わり、言語と依存が製品と違うことが多いので、root の `training/` に置く。
製品の source、build、test、実行時は training を参照せず、training も製品の source を参照しない。両者の境界は training が書き出す版の付いた包みだけで、包みの形と両側の確かめは [languages/selection](../languages/selection.md#model-の学習と推論で言語を分けるならmodel-と前処理と後処理を一つの版の包みにして受け渡す) が持つ。
training は学習の言語の依存の固定と開発環境を自分で持ち、製品のパッケージの workspace に入れなくてよい。それでも検証は下の「検証は同じ task 名で、リポジトリの入口の一つのコマンドから走らせる」に従い、入口の一つのコマンドの task graph に training の検査を入れる。
training が製品の source を参照しないことと、training の検査が何を読むかは別である。検査を選ぶ条件は、ディレクトリでなく、その task が読む入力（`training/` のファイルに加え、検査を登録して引数を決める root の task 定義、学習の言語の lock と toolchain の固定）を task の入力に宣言して決める（[tools/build/nx](../tools/build/nx.md#受入の入口は-nx-affected-にしtask-が読む入力を-inputs-に宣言して選択と-cache-の鍵の両方に使う)）。製品だけの変更では選ばれず、root の定義の変更では選ばれる。
学習の重みと合成したデータは製品へ包みとして運び、製品の試験が training の作ったファイルを使うなら、写して由来を添えて追跡し、試験から training を呼ばない。

- 実現する: [split-by-change-reason](../norms/modularity/split-by-change-reason.md)、[versioned-model-changes](../norms/ai/versioned-model-changes.md)、[eval-data-separation](../norms/ai/eval-data-separation.md)、[proportional-verification](../norms/verification/proportional-verification.md)
- 前提: `確率的な部品: あり` の系で、製品が実行時に読む model を同じリポジトリで学習するか調整する。外部の model をそのまま使う系には効かない。
- 判定:
  - 製品の source、build、test、実行時のどれかが training を参照している。
  - 学習の工程が core か libs の中にあり、製品のパッケージが学習の依存を持つ。
  - 製品の試験が、training の工程を呼んで試験の入力を作っている。
  - training の検査が、リポジトリの入口の一つのコマンドから走らない。
  - training の検査の選択が `training/` の下の変更だけで決まり、検査を登録する root の task 定義か、学習の lock、toolchain の変更では選ばれない。

## 自作する業務を知らない技術契約は libs/\<mechanism\> に置き、各消費側が直接依存する

- 実現する: [reuse-before-new](../norms/scope/reuse-before-new.md)、[split-by-change-reason](../norms/modularity/split-by-change-reason.md)
- 前提: 業務を知らない技術契約を自作すると決めた。
- 判定: 業務を知らない技術の部品が core の中にあり、入口がそれを core 経由で使っている。

## 検証は同じ task 名で、リポジトリの入口の一つのコマンドから走らせる

単一の言語の単一のパッケージなら、言語の native な task 実行を使う。
言語かパッケージが二つ以上なら root を workspace にし、orchestrator（採用は [tools/build/nx](../tools/build/nx.md)）は task graph の順序、affected の選択、cache だけを担う。

- 実現する: [machine-enforced-constraints](../norms/verification/machine-enforced-constraints.md)、[consistent-patterns](../norms/code/consistent-patterns.md)
- 判定: 検証を走らせるのに、パッケージごとに別のコマンドを順に打つ必要がある。

## 配備と配布の定義は deploy に置く

- 実現する: [proportional-mechanisms](../norms/scope/proportional-mechanisms.md)
- 前提: `成果物の流通: 主体の外へ配る` か、作った計算機の外の配備先で動かす。
- 判定: 作った計算機でだけ使う成果物に、deploy がある。

## 製品がライブラリなら、公開 API を利用側への公開面にし、入口と deploy を置かない

- 実現する: [information-hiding](../norms/modularity/information-hiding.md)
- 前提: 製品がライブラリで、`外の利用側: いる`。
- 判定: ライブラリに、利用側が使わない入口か deploy がある。

## 上の節に当たらない成果物は、変更理由を共有する最も近い単位の内側に置く

生成のスクリプト、性能の計測、子プロセスの入口などは、変更理由を共有する root の単位、パッケージ、コンテキストの中に置き、その単位の依存の規則に従う。

- 実現する: [split-by-change-reason](../norms/modularity/split-by-change-reason.md)、[consistent-patterns](../norms/code/consistent-patterns.md)
- 判定: root の直下に、どの単位とも変更理由を共有しない置き場がある。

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
| 契約を検査するテストパッケージ | contracts/canonical、http、protocol、rpc |

成果物の消費:

| 消費元 | 消費してよい成果物 |
|---|---|
| deploy | 配備する surface と runtime の成果物、スキーマの移行の成果物と適用時の設定、training が書き出した包み |
| 埋め込みの surface を同梱する runtime | その埋め込みの surface の成果物 |
| root の tests | 検証する成果物 |

- core は composition を含め、contracts、surfaces、runtimes、deploy、tests を参照しない。
- deploy と tests は、他の root のソースの依存先にしない。tests は deploy のスクリプト、設定、secret を実行の部品として再利用しない。
- training は他の root を参照せず、他の root のソースの依存先にもしない。製品と training の間は包みの受け渡しだけである。
- contracts/canonical、http、protocol、rpc は生成と契約の検査の入力であり、実行時の依存先ではない。contracts/toolchain はビルドだけの入力である。
- 各消費側は、使う libs の機構へ直接依存して自分のパッケージで宣言し、core や別の入口を経由した再公開を求めない。
- canonical の operation を HTTP へ束ねる写像の正本は contracts/http である。runtime が HTTP の surface を自己ホストするときは、その routes を参照し、同じ写像を二度作らない。

- 実現する: [stable-abstract-dependencies](../norms/modularity/stable-abstract-dependencies.md)、[information-hiding](../norms/modularity/information-hiding.md)
- 判定:
  - 業務の判断のモジュールが、入口か adapter のモジュールを import している。
  - 入口を足すのに、core か他の入口を変えている。
  - 表に無い辺のソースの依存があり、許可表にも無い。
  - 同じリポジトリの中で、参照先のパッケージの内部へ到達している。
  - 同じ HTTP の写像が、contracts/http の外にもある。

## root をまたぐ依存の表を、root の tests の arch テストで検査する

arch テストは、ソースの依存を runtime、ビルド、テストの phase ごとに、成果物の消費と区別して検査し、ビルドかテストの依存が production の成果物へ混入したら失敗する。
検査の対象の単位（コンテキスト、機構、surface、runtime）は実際のフォルダから導き、単位を足しても検査から漏れないようにする。
言語ごとの検査は [languages](../languages/) の inspection に従う。該当する inspection がなければ、同じ依存の表を検査する手段をプロジェクトが選ぶ。

- 実現する: [machine-enforced-constraints](../norms/verification/machine-enforced-constraints.md)
- 前提: root が二つ以上のパッケージに分かれている。
- 判定:
  - 依存の表に無い辺が、検査に落ちずに入っている。
  - 検査の対象の単位を手で列挙していて、足した単位が検査から漏れる。
