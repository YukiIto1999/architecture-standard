# skeleton

skeleton は、対象プロジェクトのルートの構成という手段を置く。
どの仕組みを置くかは [proportional-mechanisms](../../principles/scope/proportional-mechanisms.md) が判断し、ここでは前提が成り立ったときの置き方を書く。
下の節の前提に当たらない成果物は、最後の節の一般の置き方に従う。


## 地図

ルートは [skeleton](./README.md) の最小の形から始め、前提が成り立った単位だけを足す。次の図はソースの参照の向きを示す。点線は成果物の利用である。

```mermaid
flowchart TB
    T["tests"] --> S["surface / runtime"]
    T --> C["contracts"]
    T --> K["core"]
    T --> L["libs"]
    S --> C
    S --> K
    S --> L
    C --> K
    C --> L
    K --> L
    S -. "成果物を出力" .-> A["デプロイ成果物"]
    D["deploy"] -. "デプロイ対象として利用" .-> A
    R["training"] -. "パッケージを出力" .-> A
```

| 部 | 文書 |
|---|---|
| ルートの形とルートの単位をまたぐ依存 | [skeleton](./README.md) |
| core | [layout](./core/layout.md)、[domain](./core/domain.md)、[application](./core/application.md)、[infrastructure](./core/infrastructure.md)、[composition](./core/composition.md) |
| libs | [layout](./libs/layout.md) |
| contracts | [layout](./contracts/layout.md) |
| surfaces | [README](./surfaces/README.md) |
| runtimes | [README](./runtimes/README.md) |
| deploy | [layout](./deploy/layout.md) |
| tests | [layout](./tests/layout.md) |
| training | [skeleton](./README.md#製品が読むモデルを同じリポジトリで学習するなら学習の工程をルートの-training-に置き製品との境界をバージョンの付いたパッケージだけにする) |

## 部に固有の語

composition、adapters、infrastructure は、複数の部に同じ名のフォルダとして現れ、部ごとに指すものが違う。
意味は、その部の文書の冒頭で定める。ある部の手段を、フォルダの名前が同じというだけで別の部へ当てはめない。

| 語 | 定める文書 |
|---|---|
| composition | [core/layout](./core/layout.md)、[surfaces](./surfaces/README.md)、[runtimes](./runtimes/README.md) |
| adapters | [core/layout](./core/layout.md)、[contracts/adapters](./contracts/adapters.md)、[runtimes](./runtimes/README.md) |
| infrastructure | [core/layout](./core/layout.md)、[libs](./libs/layout.md)、[deploy](./deploy/layout.md) |

## 既存の構成が下の置き方と違えば、規範に反する差と手段だけの差を分け、手段だけの差は揃える便益とコストを比べてから揃えるか残すかを決める

既存のプロジェクトに適用するときは、差ごとに、下の節の判定が実現する規範（必須か、前提が成り立つ既定）に反するのか、規範は満たしていて置き場やディレクトリ名などの手段だけが違うのかを先に分ける。
必須の規範に反する差は逸脱にできないので、直す計画に入れる。前提が成り立つ既定の規範に反する差は、直すか、その規範からの逸脱として記録する。
手段だけの差は、揃えると守れる性質（読み手が置き場を探せる、アーキテクチャテストか生成のエントリポイントを共有できる）と、置き場を移す変更、テストの作り直し、利用者への影響、運用のコストを比べ、便益がコストを上回るときだけ揃える。揃えないなら、外した既定、代わりの形、理由、見直しの契機を逸脱の一覧に書き、変更の多い単位から少しずつ揃える計画にするか、そのまま残す。

- 実現する: [decision-records](../../principles/documentation/decision-records.md)、[proportional-mechanisms](../../principles/scope/proportional-mechanisms.md)
- 前提: 既存のプロジェクトに標準を適用する。
- 判定:
  - 規範に反するか手段だけの差かを分けずに、既存の構成を一括で置き方へ移している。
  - 手段だけの差を揃える変更で、守れる性質とコストを比べていない。
  - 揃えないと決めた手段の差が、逸脱の一覧に無い。

## 業務の判断を値と純粋な関数に置き、I/O を adapter とエントリポイントに置く

最小の形でも、業務の判断と I/O を別の関数かモジュールに分ける。

- 実現する: [effects-at-boundaries](../../principles/effects/effects-at-boundaries.md)
- 判定: 業務の判断の関数が、ファイル、データストア、ネットワーク、時刻を直接読み書きする。

## 一つのエントリポイントと一つの core から始め、一つのパッケージで足りる間はモジュールで分ける

```
<project>/
├─ core/              業務の判断と、それが使う I/O の adapter
└─ surfaces/<入口>/    利用者が使う一つの入口と、core を組み立てるコンポジションルート
```

一つの言語の一つのパッケージで足りる間は、core とエントリポイントを同じパッケージ内のモジュールとして分ける。
ファイルの配置は言語の規約（[means](../README.md)）に、core の内部は [core/layout](./core/layout.md) の最小の形に従う。
テストは言語の規約の置き場に置く。
下の節の単位は、それぞれの前提が成り立つまで置かない。
`利用者: 所有者だけ`、`アクセス元: 同じマシン`、`同時更新: なし`、`配布: しない` のシステムでは、サーバー、データストアのサーバー、BFF、認可の基盤、worker、デプロイの前提がどれも成り立たない。

- 実現する: [proportional-mechanisms](../../principles/scope/proportional-mechanisms.md)、[simplicity-by-default](../../principles/scope/simplicity-by-default.md)、[deployment-units](../../principles/architecture/deployment-units.md)
- 判定: 下の節のどの前提にも当たらない単位がルートにある。

## 正本がシステムの外の既存の置き場にあれば、core の adapter がそこを直接読み書きする

利用者のファイル群、利用者が別のアプリケーションで編集する文書、外部のサービスを読み書きする adapter を core の infrastructure に置き、port の背後でその置き場を正本として扱う。
高速に読むための導出データを持つなら、置き場から作り直す処理を同じ adapter の側に置く。

- 実現する: [source-stays-in-place](../../principles/data/source-stays-in-place.md)
- 判定:
  - 置き場の内容を取り込むデータストアが core の中にあり、書き込みがそこだけに向かう。
  - 導出データを置き場から作り直す処理が無い。

## 一つの主体だけが書くシステムの中の状態は、ローカルのファイルか組み込みのデータストアに置く

全体を一度に読み書きする小さな状態（設定、一つの文書）はファイルに置く。書くときは一時ファイルへ書いてから置き換え、途中で止まっても壊れた中身を残さない。
一部だけを検索または更新する状態、複数の箇所を一緒に変える状態、全体を読むと遅くなる大きさの状態は、組み込みのデータストア（SQLite のようなプロセス内の DB）に置き、クエリ、部分更新、原子性をデータストアに任せる。

- 実現する: [proportional-mechanisms](../../principles/scope/proportional-mechanisms.md)
- 前提: `同時更新: なし`。
- 判定:
  - データストアのサーバーがある。
  - ファイルの状態を、その場で上書きして書いている。
  - ファイルの状態の一部を検索または更新するために、全体を読み直して書き直す処理を自前で実装している。

## 複数の主体が同時に書く状態は、core の infrastructure のストアを通じて共有のデータストアに置く

- 実現する: [no-shared-mutable-state](../../concerns/concurrency/no-shared-mutable-state.md)、[single-write-path](../../concerns/consistency/single-write-path.md)
- 前提: `同時更新: あり`。
- 判定: 同期の仕組みの無いファイルに、複数のプロセスが同時に書き込む。

## core をコンテキストごとに分け、組み立てを core/composition に置く

- 実現する: [context-boundaries](../../principles/architecture/context-boundaries.md)、[context-relationships](../../principles/architecture/context-relationships.md)、[split-by-change-reason](../../principles/modularity/split-by-change-reason.md)
- 前提: 業務のコンテキストが二つ以上ある。
- 判定: 二つのコンテキストの判断と状態が、一つのモジュールに混ざっている。

## core と各エントリポイントをルートの別のパッケージにする

- 実現する: [information-hiding](../../principles/modularity/information-hiding.md)
- 前提: core を使うエントリポイントが二つ以上あるか、エントリポイントと core で言語かパッケージが違う。
- 判定: エントリポイントが core のパッケージ内部のモジュールへ直接アクセスしている。

## 外部の利用者と交わす契約は contracts に置き、両端のコードが分かれるなら生成物も contracts に置く

`contracts/canonical` と、通信に応じた `http`、`protocol`、`rpc` のいずれか、core へつなぐ `adapters` を置く。
同じ言語の同じプロセスから core を直接呼ぶだけの host は外部の利用者に当たらない。contracts を置かずに core の公開 application のエントリポイントを呼ぶ（[surfaces](./surfaces/README.md#エントリポイントは業務判断を持たずcore-の公開エントリポイントか-remote-の操作へ渡す)）。
contracts を置かずに surface の型を契約の正本にする場合の扱いは、[contracts/layout](./contracts/layout.md#contracts-と各層はその層の契機があるときだけ置く) が決める。
契約の両端のコードが分かれるなら `contracts/generated` と `contracts/toolchain` を足す。

- 実現する: [contract-model-separation](../../concerns/contracts/contract-model-separation.md)、[single-contract-source](../../concerns/contracts/single-contract-source.md)
- 前提: `外部の利用者: いる`。
- 判定:
  - core の型が、そのまま外部の利用者への応答の形になっている。
  - 両端のコードが分かれるのに generated が無く、両端が同じ契約を手書きの型で写し取っている。

## core の操作を外から受けるエントリポイントとして、surfaces/server か埋め込みの surface を置く

core の呼び出し元がどこにあるかによって、エントリポイントを次から選ぶ。

| 呼び出し元 | エントリポイント | 節 |
|---|---|---|
| 別のマシンか、host が起動しない別のプロセスから、待ち受けている API を呼ぶ | surfaces/server | [server](./surfaces/server/layout.md) |
| host が同梱して起動する別のプロセスか、別の言語からネイティブライブラリ（ABI）として同じプロセスに読み込む | 埋め込みの surface | [embedded](./surfaces/embedded/layout.md) |
| 同じ言語の同じプロセスから直接呼ぶ | エントリポイントを置かず、core の公開 application のエントリポイントを呼ぶ | [runtimes](./runtimes/README.md#host-が-core-を使う形はremoteプロセス内埋め込みの-surface-の同梱の三つから選ぶ) |

- 実現する: [proportional-mechanisms](../../principles/scope/proportional-mechanisms.md)、[information-hiding](../../principles/modularity/information-hiding.md)
- 前提: `呼び出し元: 別プロセスか別マシン` か、別の言語から core をネイティブライブラリとして読み込む。
- 判定:
  - 同じプロセスの中だけで使う core の前に、server がある。
  - 同じ言語の同じプロセスから core を呼ぶだけの host のために、contracts の層か埋め込みの surface を置いている。
  - 別の言語の host が、ABI を埋め込みの surface として置かずに core の内部の型へ直接結び付いている。

## 認可は公開エントリポイントで強制する

- 実現する: [declarative-access-guards](../../concerns/authorization/declarative-access-guards.md)、[evaluate-at-entry](../../concerns/authorization/evaluate-at-entry.md)、[proportional-mechanisms](../../principles/scope/proportional-mechanisms.md)
- 前提: `権限の差: あり`。
- 判定:
  - `権限の差: なし` のシステムに、認可の基盤がある。
  - 公開エントリポイントに認可の宣言が無く、その後ろの業務の関数の中で利用者の権限を確かめている。

## server が配信するページの利用者を認証するなら、server にトークンを保持する BFF を置く

- 実現する: [browser-session](../../concerns/authentication/browser-session.md)
- 前提: server が配信するページ（Web の viewer）の利用者を、server が認証する。
- 判定: server が配信するページの viewer が、アクセストークンを自分で保持して API を呼んでいる。

## 応答の後も続く処理を別のプロセスに分けるかは、worker の構造の前提で決める

応答の後も続く処理と時刻で始まる処理は、リクエストを処理するプロセスの中で始める。リソースか停止をリクエストの処理と分ける理由ができたときに surfaces/worker へ分ける。分ける前提と判定は [worker](./surfaces/worker/layout.md#バックグラウンド処理はリクエスト処理とリソースや停止を分けたいときだけ-worker-のプロセスに分ける) に書く。
どちらに置いても、処理の所有、失敗の受け取り、停止時の待ち合わせ（join）は [structured-concurrency](../../concerns/concurrency/structured-concurrency.md) に従う。

- 実現する: [proportional-mechanisms](../../principles/scope/proportional-mechanisms.md)
- 前提: リクエストへの応答の後も続く処理か、時刻で始まる処理がある。
- 判定: worker の節の前提（リソースか停止を分ける理由）が無いのに、バックグラウンド処理のためだけに別のプロセスかキューの基盤がある。

## host の中で動く surface と host を、surfaces と runtimes に分けて置く

surfaces には抽象的な対話の様式（viewer、extension）を、runtimes には具体的な host の名前を置き、両方に同じ名前を並べない。

- 実現する: [purpose-driven-ports](../../principles/modularity/purpose-driven-ports.md)、[classification-granularity](../../principles/modularity/classification-granularity.md)
- 前提: GUI をブラウザ、デスクトップのシェル、モバイルのシェルで動かすか、IDE、ブラウザ、アプリケーションの拡張として動かす。
- 判定: viewer か extension のソースに、host の API の型が現れる。

## 製品が読むモデルを同じリポジトリで学習するなら、学習の工程をルートの training に置き、製品との境界をバージョンの付いたパッケージだけにする

```
<project>/
└─ training/      学習の素材の取得と合成、学習、評価、交換形式とパッケージの書き出し
```

学習の工程は、製品の単位とは別の理由（モデルの系統、学習の手順、素材）で変わり、言語と依存も製品と違うことが多い。そのためルートの `training/` に置く。
製品のソース、ビルド、テスト、実行時は training を参照せず、training も製品のソースを参照しない。両者の境界は training が書き出すバージョンの付いたパッケージだけである。パッケージの形と両側での確認は [means/languages](../languages.md#モデルの学習と推論で言語を分けるならモデルと前処理と後処理を一つのバージョン付きパッケージにして受け渡す) が定める。
training は学習に使う言語の依存の固定と開発環境を自分で管理し、製品のパッケージのワークスペースに入れなくてよい。それでも検証は下の「検証は同じタスク名で、リポジトリの一つのコマンドから実行する」に従い、検証のコマンドのタスクグラフに training の検査を入れる。
training が製品のソースを参照しないことと、training の検査が何を読むかは別である。検査を選ぶ条件はディレクトリで決めず、そのタスクが読む入力をタスクの入力に宣言して決める。入力には `training/` のファイルに加え、検査を登録して引数を決めるルートのタスク定義、学習の言語のロックファイルとツールチェーンの固定を含める（[means/nx](../nx.md#受入のコマンドは-nx-affected-にしタスクが読む入力を-inputs-に宣言して選択とキャッシュキーの両方に使う)）。製品だけの変更では選ばれず、ルートの定義の変更では選ばれる。
学習した重みと合成したデータはパッケージとして製品へ渡す。製品のテストが training の作ったファイルを使うなら、コピーして由来を添えて追跡し、テストから training を呼ばない。

- 実現する: [split-by-change-reason](../../principles/modularity/split-by-change-reason.md)、[versioned-model-changes](../../concerns/ai/versioned-model-changes.md)、[eval-data-separation](../../concerns/ai/eval-data-separation.md)、[proportional-verification](../../principles/verification/proportional-verification.md)
- 前提: `AI モデル: あり` のシステムで、製品が実行時に読むモデルを同じリポジトリで学習するか調整する。外部のモデルをそのまま使うシステムには当てはまらない。
- 判定:
  - 製品のソース、ビルド、テスト、実行時のどれかが training を参照している。
  - 学習の工程が core か libs の中にあり、製品のパッケージが学習用の依存を持つ。
  - 製品のテストが、training の工程を呼んでテストの入力を作っている。
  - training の検査が、リポジトリの検証のコマンドから実行されない。
  - training の検査の選択が `training/` の下の変更だけで決まり、検査を登録するルートのタスク定義か、学習のロックファイル、ツールチェーンの変更では選ばれない。

## 自作する、業務を知らない技術契約は libs/\<mechanism\> に置き、使う側が直接依存する

- 実現する: [reuse-before-new](../../principles/scope/reuse-before-new.md)、[split-by-change-reason](../../principles/modularity/split-by-change-reason.md)
- 前提: 業務を知らない技術契約を自作すると決めた。
- 判定: 業務を知らない技術のコンポーネントが core の中にあり、エントリポイントがそれを core 経由で使っている。

## 検証は同じタスク名で、リポジトリの一つのコマンドから実行する

単一の言語で単一のパッケージなら、言語ネイティブのタスク実行を使う。
言語かパッケージが二つ以上ならルートをワークスペースにし、オーケストレーター（採用は [means/nx](../nx.md)）はタスクグラフの順序、`affected` による選択、キャッシュだけを担う。

- 実現する: [machine-enforced-constraints](../../principles/verification/machine-enforced-constraints.md)、[consistent-patterns](../../principles/code/consistent-patterns.md)
- 判定: 検証を実行するのに、パッケージごとに別のコマンドを順に打つ必要がある。

## デプロイと配布の定義は deploy に置く

- 実現する: [proportional-mechanisms](../../principles/scope/proportional-mechanisms.md)
- 前提: `配布: する` か、作ったマシンの外のデプロイ先で動かす。
- 判定: 作ったマシンでだけ使う成果物に、deploy がある。

## 製品がライブラリなら、公開 API を製品の契約にし、エントリポイントと deploy を置かない

- 実現する: [information-hiding](../../principles/modularity/information-hiding.md)
- 前提: 製品がライブラリで、`外部の利用者: いる`。
- 判定: ライブラリに、利用者が使わないエントリポイントか deploy がある。

## 上の節に当たらない成果物は、変更理由を共有する最も近い単位の内側に置く

生成のスクリプト、性能の計測、子プロセスのエントリポイントなどは、変更理由を共有するルートの単位、パッケージ、コンテキストの中に置き、その単位の依存の規則に従う。

- 実現する: [split-by-change-reason](../../principles/modularity/split-by-change-reason.md)、[consistent-patterns](../../principles/code/consistent-patterns.md)
- 判定: ルートの直下に、どの単位とも変更理由を共有しない置き場がある。

## 依存はエントリポイントと adapter から業務の判断へ一方向に張り、ルートの単位をまたぐ依存は表の辺を既定にする

一つのパッケージの中でも、エントリポイントと adapter のモジュールから業務の判断のモジュールへ一方向に依存させ、循環させない。
エントリポイントの追加は surfaces の直下に閉じ、既存の core と他のエントリポイントを変えない。
ルートの単位をまたぐときは、同じリポジトリの中でも参照先の公開 API だけを使う。
表の「依存してよい先」は許可された辺であり、その先へ依存しないことは違反ではない。
表に無い辺が要るときは、依存を一方向に保てるかに照らして決め、プロジェクトのアーキテクチャテストの許可リストへ加える。
成果物の消費、`localhost` のサービスやファイルシステムへの接続は、ソースの依存と区別する。

本番のソースの依存:

| 参照元 | 依存してよい先 |
|---|---|
| core | libs |
| libs | 他の libs の機構の公開 domain と application |
| contracts/generated | libs |
| contracts/adapters | core の呼び出し側への公開 API、libs、contracts/generated の型・構築・codec と提供側の Interface |
| server、console、worker、埋め込みの surface | core、libs、contracts/adapters、contracts/generated の型・構築・codec と提供側の接続 |
| viewer、extension | libs、contracts/generated の型・構築・codec。UI を持つ extension は viewer の公開 API |
| runtimes/\<host\> | libs、ホストする surface の公開 API、host の API、contracts/generated の型・構築・codec と通信クライアント。core を埋め込む host は core と contracts/adapters。HTTP の surface を自己ホストする host は、その surface の routes |
| deploy | デプロイの機構に使う libs の公開 API |

ビルドとテストにだけある依存:

| 参照元 | 依存してよい先 |
|---|---|
| 各単位のビルド | libs のコンパイル時のツール |
| ルートの tests | ルートの各単位の公開 API |
| ルートの tests と各単位のテストパッケージ | libs の機構の testing パッケージ |
| 契約を検査するテストパッケージ | contracts/canonical、http、protocol、rpc |

成果物の消費:

| 消費元 | 消費してよい成果物 |
|---|---|
| deploy | デプロイする surface と runtime の成果物、スキーマ移行の成果物と適用時の設定、training が書き出したパッケージ |
| 埋め込みの surface を同梱する runtime | その埋め込みの surface の成果物 |
| ルートの tests | 検証する成果物 |

- core は composition を含め、contracts、surfaces、runtimes、deploy、tests を参照しない。
- deploy と tests は、ルートの他の単位のソースの依存先にしない。tests は deploy のスクリプト、設定、シークレットを実行のコンポーネントとして再利用しない。
- training はルートの他の単位を参照せず、ルートの他の単位のソースの依存先にもしない。製品と training の間はパッケージの受け渡しだけである。
- contracts/canonical、http、protocol、rpc は生成と契約の検査の入力であり、実行時の依存先ではない。contracts/toolchain はビルドだけの入力である。
- libs の機構を使う側は、その機構へ直接依存して自分のパッケージで宣言し、core や別のエントリポイントを経由した再公開を求めない。
- canonical の操作から HTTP へのマッピングの正本は contracts/http である。runtime が HTTP の surface を自己ホストするときは、その routes を参照し、同じマッピングを二度作らない。

- 実現する: [stable-abstract-dependencies](../../principles/modularity/stable-abstract-dependencies.md)、[information-hiding](../../principles/modularity/information-hiding.md)
- 判定:
  - 業務の判断のモジュールが、エントリポイントか adapter のモジュールをインポートしている。
  - エントリポイントを足すのに、core か他のエントリポイントを変えている。
  - 表に無い辺のソースの依存があり、許可リストにも無い。
  - 同じリポジトリの中で、参照先のパッケージの内部へ到達している。
  - 同じ HTTP のマッピングが、contracts/http の外にもある。

## ルートの単位をまたぐ依存の表を、ルートの tests のアーキテクチャテストで検査する

アーキテクチャテストは、ソースの依存を実行時、ビルド、テストの段階ごとに、成果物の消費と区別して検査し、ビルドかテストの依存が本番の成果物へ混入したら失敗する。
検査の対象の単位（コンテキスト、機構、surface、runtime）は実際のフォルダから導き、単位を足しても検査から漏れないようにする。
言語ごとの検査は [means](../README.md) の各言語の `inspection.md` に従う。該当する `inspection.md` がなければ、同じ依存の表を検査する手段をプロジェクトが選ぶ。

- 実現する: [machine-enforced-constraints](../../principles/verification/machine-enforced-constraints.md)
- 前提: ルートが二つ以上のパッケージに分かれている。
- 判定:
  - 依存の表に無い辺が、検査に落ちずに入っている。
  - 検査の対象の単位を手で列挙していて、足した単位が検査から漏れる。
