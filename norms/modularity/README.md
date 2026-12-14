# modularity

modularity は、コードの単位をどう分け、依存をどの向きにするかを決める規範の群である。
何を同じモデルやモジュールに入れて何を分けるか、境界を越える結合をどこまで弱めるか、依存をどちらへ向けるかを決める。
組立点と port は、依存の向きを実現する既定のやり方である。
同じ階層の兄弟を同じ分類の問いに同じ粒度で答えさせることも、ここで決める。

業務のコンテキストと配備の単位の切り方は [architecture](../architecture/README.md)、副作用の置き場と効果の表し方は [effects](../effects/README.md)、プロセスと core の組み立ての置き場は [structure/core/composition](../../structure/core/composition.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [同じ階層の兄弟は、同じ分類の問いに同じ粒度で答える](./classification-granularity.md) | 既定 | 兄弟が増え、読み手に分類の基準が要るようになった階層。 |
| [具体の選択は組立点だけが行い、構成要素は依存を型に現れる形で受け取る](./composition-root.md) | 既定 | 系が差し替える詳細を持つアプリケーションである。 |
| [結合の強さを、要素の距離と変わりやすさに見合わせる](./coupling-by-distance.md) | 既定 | モジュールの境界の外へ出る依存。 |
| [モジュールは変わりやすい決定を隠し、目的を表す最小の契約だけを公開する](./information-hiding.md) | 既定 | モジュールの外に利用者がいる公開面。 |
| [外界との接点は、技術でなく目的で名付けた port にする](./purpose-driven-ports.md) | 既定 | 同じ目的に複数の実装（本番と代役、提供元や製品の切り替え）がありうる接点か、戻せない製品の選択を [defer-decisions](../change/defer-decisions.md) に従って先送りする接点。 |
| [業務モデルは変更を求める役割と理由で分け、形の似たデータや処理を理由にまとめない](./split-by-change-reason.md) | 既定 | 対象に変更の理由が二つ以上ある。 |
| [依存は変わりにくい方針へ一方向に向け、循環を作らない](./stable-abstract-dependencies.md) | 既定 | 方針と、それより頻繁に変わるか差し替える詳細が同じ系にある。 |

### 手段

- [classification-granularity](./classification-granularity.md)
  - [host の中で動く surface と host を、surfaces と runtimes に分けて置く](../../structure/skeleton.md#host-の中で動く-surface-と-host-をsurfaces-と-runtimes-に分けて置く)（structure/skeleton.md）
- [composition-root](./composition-root.md)
  - [依存は constructor か能力の interface で受け、プロジェクトの中で一つの形に揃える](../../languages/csharp/connection.md#依存は-constructor-か能力の-interface-で受けプロジェクトの中で一つの形に揃える)（languages/csharp/connection.md）
  - [配線は Program.cs と構築 API に置き、処理の本体で IServiceProvider から依存を引かない](../../languages/csharp/connection.md#配線は-programcs-と構築-api-に置き処理の本体で-iserviceprovider-から依存を引かない)（languages/csharp/connection.md）
  - [use-case は依存を環境への trait bound か、port を持つ struct への構成子で受け取る](../../languages/rust/connection.md#use-case-は依存を環境への-trait-bound-かport-を持つ-struct-への構成子で受け取る)（languages/rust/connection.md）
  - [runtime の構築と executor の起動を組立点のファイルに限る](../../languages/rust/connection.md#runtime-の構築と-executor-の起動を組立点のファイルに限る)（languages/rust/connection.md）
  - [依存は env の型か引数で受け、時刻、乱数、通信の host API は adapter の中でだけ呼ぶ](../../languages/typescript/connection.md#依存は-env-の型か引数で受け時刻乱数通信の-host-api-は-adapter-の中でだけ呼ぶ)（languages/typescript/connection.md）
  - [viewer は composition が ui port を注入してから mount する](../../languages/typescript/publication.md#viewer-は-composition-が-ui-port-を注入してから-mount-する)（languages/typescript/publication.md）
  - [adapter は公開操作ごとに置き、generated と core の公開面の間だけに依存する](../../structure/contracts/adapters.md#adapter-は公開操作ごとに置きgenerated-と-core-の公開面の間だけに依存する)（structure/contracts/adapters.md）
  - [port は application の ports/ に能力の名で置き、use-case は port を直接受け取る](../../structure/core/application.md#port-は-application-の-ports-に能力の名で置きuse-case-は-port-を直接受け取る)（structure/core/application.md）
  - [build_core は組立点から設定と技術能力を受け取り、各コンテキストの構築 API だけを呼ぶ](../../structure/core/composition.md#build_core-は組立点から設定と技術能力を受け取り各コンテキストの構築-api-だけを呼ぶ)（structure/core/composition.md）
  - [adapter は port を実装し、DB driver、HTTP client、ファイルシステム、時刻、乱数、外部 SDK はこの層でだけ使う](../../structure/core/infrastructure.md#adapter-は-port-を実装しdb-driverhttp-clientファイルシステム時刻乱数外部-sdk-はこの層でだけ使う)（structure/core/infrastructure.md）
  - [コンテキストは利用側への公開面と組み立てのための公開面だけを出し、port と adapter の結合を構築 API の内側で行う](../../structure/core/layout.md#コンテキストは利用側への公開面と組み立てのための公開面だけを出しport-と-adapter-の結合を構築-api-の内側で行う)（structure/core/layout.md）
  - [console の単位は commands と composition に分け、起動は main から一方向に流す](../../structure/surfaces/console/layout.md#console-の単位は-commands-と-composition-に分け起動は-main-から一方向に流す)（structure/surfaces/console/layout.md）
  - [組み立てと起動](../../structure/surfaces/console/layout.md#組み立てと起動)（structure/surfaces/console/layout.md）
  - [埋め込み surface の単位は endpoints と composition に分ける](../../structure/surfaces/embedded/layout.md#埋め込み-surface-の単位は-endpoints-と-composition-に分ける)（structure/surfaces/embedded/layout.md）
  - [extension の単位は features、shared、composition に分ける](../../structure/surfaces/extension/layout.md#extension-の単位は-featuressharedcomposition-に分ける)（structure/surfaces/extension/layout.md）
  - [server の単位は routes、authentication、bff、composition に分ける](../../structure/surfaces/server/layout.md#server-の単位は-routesauthenticationbffcomposition-に分ける)（structure/surfaces/server/layout.md）
  - [組み立てと起動](../../structure/surfaces/server/layout.md#組み立てと起動)（structure/surfaces/server/layout.md）
  - [worker の単位は jobs、queue、schedule、composition に分ける](../../structure/surfaces/worker/layout.md#worker-の単位は-jobsqueueschedulecomposition-に分ける)（structure/surfaces/worker/layout.md）
  - [組み立てと起動](../../structure/surfaces/worker/layout.md#組み立てと起動)（structure/surfaces/worker/layout.md）
- [information-hiding](./information-hiding.md)
  - [コンテキストを一つの assembly にし、構築 API だけを public にして port と adapter を内側で結ぶ](../../languages/csharp/publication.md#コンテキストを一つの-assembly-にし構築-api-だけを-public-にして-port-と-adapter-を内側で結ぶ)（languages/csharp/publication.md）
  - [mobile へ埋め込む core は Native AOT の共有ライブラリにし、blittable な C ABI だけを公開する](../../languages/csharp/publication.md#mobile-へ埋め込む-core-は-native-aot-の共有ライブラリにしblittable-な-c-abi-だけを公開する)（languages/csharp/publication.md）
  - [crate は利用側への公開面と構築 API だけを pub にし、ほかを pub(crate) 以下に保つ](../../languages/rust/publication.md#crate-は利用側への公開面と構築-api-だけを-pub-にしほかを-pubcrate-以下に保つ)（languages/rust/publication.md）
  - [パッケージの公開面は exports で閉じる](../../languages/typescript/publication.md#パッケージの公開面は-exports-で閉じる)（languages/typescript/publication.md）
  - [build_core は組立点から設定と技術能力を受け取り、各コンテキストの構築 API だけを呼ぶ](../../structure/core/composition.md#build_core-は組立点から設定と技術能力を受け取り各コンテキストの構築-api-だけを呼ぶ)（structure/core/composition.md）
  - [コンテキストは利用側への公開面と組み立てのための公開面だけを出し、port と adapter の結合を構築 API の内側で行う](../../structure/core/layout.md#コンテキストは利用側への公開面と組み立てのための公開面だけを出しport-と-adapter-の結合を構築-api-の内側で行う)（structure/core/layout.md）
  - [機構は公開 domain と application だけを外へ見せ、業務と core を参照せず、機構のあいだを循環させない](../../structure/libs/layout.md#機構は公開-domain-と-application-だけを外へ見せ業務と-core-を参照せず機構のあいだを循環させない)（structure/libs/layout.md）
  - [機構は対象プロジェクトの中と配布で同じ実装を使う](../../structure/libs/layout.md#機構は対象プロジェクトの中と配布で同じ実装を使う)（structure/libs/layout.md）
  - [core と各入口を root の別のパッケージにする](../../structure/skeleton.md#core-と各入口を-root-の別のパッケージにする)（structure/skeleton.md）
  - [core の操作を外から受ける入口として、surfaces/server か埋め込みの surface を置く](../../structure/skeleton.md#core-の操作を外から受ける入口としてsurfacesserver-か埋め込みの-surface-を置く)（structure/skeleton.md）
  - [製品がライブラリなら、公開 API を利用側への公開面にし、入口と deploy を置かない](../../structure/skeleton.md#製品がライブラリなら公開-api-を利用側への公開面にし入口と-deploy-を置かない)（structure/skeleton.md）
  - [依存は入口と adapter から業務の判断へ一方向に張り、root をまたぐ依存は表の辺を既定にする](../../structure/skeleton.md#依存は入口と-adapter-から業務の判断へ一方向に張りroot-をまたぐ依存は表の辺を既定にする)（structure/skeleton.md）
- [purpose-driven-ports](./purpose-driven-ports.md)
  - [生成した契約の型と通信処理を手書きの型で補わず、そのまま使う](../../languages/csharp/translation.md#生成した契約の型と通信処理を手書きの型で補わずそのまま使う)（languages/csharp/translation.md）
  - [use-case は依存を環境への trait bound か、port を持つ struct への構成子で受け取る](../../languages/rust/connection.md#use-case-は依存を環境への-trait-bound-かport-を持つ-struct-への構成子で受け取る)（languages/rust/connection.md）
  - [型・構築・codec と通信処理を別の依存単位にし、通信は所有する単位にだけ置く](../../structure/contracts/generated.md#型構築codec-と通信処理を別の依存単位にし通信は所有する単位にだけ置く)（structure/contracts/generated.md）
  - [port は application の ports/ に能力の名で置き、use-case は port を直接受け取る](../../structure/core/application.md#port-は-application-の-ports-に能力の名で置きuse-case-は-port-を直接受け取る)（structure/core/application.md）
  - [同じ能力を提供する外部の連携先は、同じ port の別の adapter として置く](../../structure/core/infrastructure.md#同じ能力を提供する外部の連携先は同じ-port-の別の-adapter-として置く)（structure/core/infrastructure.md）
  - [core は remote で使い、実行 context ごとの entry を composition に置く](../../structure/runtimes/browser-extension/layout.md#core-は-remote-で使い実行-context-ごとの-entry-を-composition-に置く)（structure/runtimes/browser-extension/layout.md）
  - [対象の OS のすべてで同じ viewer と core を動かし、OS ごとの差は adapters と composition に閉じる](../../structure/runtimes/desktop/layout.md#対象の-os-のすべてで同じ-viewer-と-core-を動かしos-ごとの差は-adapters-と-composition-に閉じる)（structure/runtimes/desktop/layout.md）
  - [webview と host のあいだの IPC は contracts/protocol に置き、host の技術操作は adapters に置く](../../structure/runtimes/desktop/layout.md#webview-と-host-のあいだの-ipc-は-contractsprotocol-に置きhost-の技術操作は-adapters-に置く)（structure/runtimes/desktop/layout.md）
  - [host の中で動く surface と host を、surfaces と runtimes に分けて置く](../../structure/skeleton.md#host-の中で動く-surface-と-host-をsurfaces-と-runtimes-に分けて置く)（structure/skeleton.md）
  - [port は目的と操作を表し、host の型を port と公開契約に入れない](../../structure/surfaces/extension/layout.md#port-は目的と操作を表しhost-の型を-port-と公開契約に入れない)（structure/surfaces/extension/layout.md）
  - [core へは host が注入する接続で届き、extension は core を埋め込まない](../../structure/surfaces/extension/layout.md#core-へは-host-が注入する接続で届きextension-は-core-を埋め込まない)（structure/surfaces/extension/layout.md）
  - [viewer は host の API を参照せず、通信と観測の収集を ui port で受ける](../../structure/surfaces/viewer/layout.md#viewer-は-host-の-api-を参照せず通信と観測の収集を-ui-port-で受ける)（structure/surfaces/viewer/layout.md）
- [split-by-change-reason](./split-by-change-reason.md)
  - [canonical は、公開の変わる理由、公開先、互換を管理する単位で分ける](../../structure/contracts/canonical.md#canonical-は公開の変わる理由公開先互換を管理する単位で分ける)（structure/contracts/canonical.md）
  - [use-case は一つの業務動作を一つのファイルに置き、別の use-case を呼ばない](../../structure/core/application.md#use-case-は一つの業務動作を一つのファイルに置き別の-use-case-を呼ばない)（structure/core/application.md）
  - [配備先は宣言で定義し、同じ宣言から同じ配備先を再現する](../../structure/deploy/layout.md#配備先は宣言で定義し同じ宣言から同じ配備先を再現する)（structure/deploy/layout.md）
  - [自分の実行ファイルを子プロセスとして使う技術機構は、子の入口を機構の公開面に置く](../../structure/libs/layout.md#自分の実行ファイルを子プロセスとして使う技術機構は子の入口を機構の公開面に置く)（structure/libs/layout.md）
  - [core をコンテキストごとに分け、組み立てを core/composition に置く](../../structure/skeleton.md#core-をコンテキストごとに分け組み立てを-corecomposition-に置く)（structure/skeleton.md）
  - [製品が読む model を同じリポジトリで学習するなら、学習の工程を root の training に置き、製品との境界を版の付いた包みだけにする](../../structure/skeleton.md#製品が読む-model-を同じリポジトリで学習するなら学習の工程を-root-の-training-に置き製品との境界を版の付いた包みだけにする)（structure/skeleton.md）
  - [自作する業務を知らない技術契約は libs/\<mechanism\> に置き、各消費側が直接依存する](../../structure/skeleton.md#自作する業務を知らない技術契約は-libsmechanism-に置き各消費側が直接依存する)（structure/skeleton.md）
  - [上の節に当たらない成果物は、変更理由を共有する最も近い単位の内側に置く](../../structure/skeleton.md#上の節に当たらない成果物は変更理由を共有する最も近い単位の内側に置く)（structure/skeleton.md）
  - [画面の種類ごとの入口は、要る応答の形か認証の流れが種類ごとに違うときだけ分け、業務の規則を持たせない](../../structure/surfaces/server/layout.md#画面の種類ごとの入口は要る応答の形か認証の流れが種類ごとに違うときだけ分け業務の規則を持たせない)（structure/surfaces/server/layout.md）
  - [viewer は app、pages、widgets、features、entities、shared の層に分け、参照を下へだけ向ける](../../structure/surfaces/viewer/layout.md#viewer-は-apppageswidgetsfeaturesentitiesshared-の層に分け参照を下へだけ向ける)（structure/surfaces/viewer/layout.md）
- [stable-abstract-dependencies](./stable-abstract-dependencies.md)
  - [依存の向きと境界は ArchUnitNET の規則として検証の入口で実行する](../../languages/csharp/inspection.md#依存の向きと境界は-archunitnet-の規則として検証の入口で実行する)（languages/csharp/inspection.md）
  - [use-case は依存を環境への trait bound か、port を持つ struct への構成子で受け取る](../../languages/rust/connection.md#use-case-は依存を環境への-trait-bound-かport-を持つ-struct-への構成子で受け取る)（languages/rust/connection.md）
  - [依存の向きは workspace の crate 依存で強制し、crate に乗らない規則は syn で検査する](../../languages/rust/inspection.md#依存の向きは-workspace-の-crate-依存で強制しcrate-に乗らない規則は-syn-で検査する)（languages/rust/inspection.md）
  - [依存の向きと公開面は、解決した import の edge に規則を当てて止める](../../languages/typescript/inspection.md#依存の向きと公開面は解決した-import-の-edge-に規則を当てて止める)（languages/typescript/inspection.md）
  - [被ホストの surface は host の API を import も参照もせず、port で受ける](../../languages/typescript/publication.md#被ホストの-surface-は-host-の-api-を-import-も参照もせずport-で受ける)（languages/typescript/publication.md）
  - [生成した通信処理は host の adapter だけが使い、結果の分類を作り直さない](../../languages/typescript/translation.md#生成した通信処理は-host-の-adapter-だけが使い結果の分類を作り直さない)（languages/typescript/translation.md）
  - [具体の選択は組立点だけが行い、構成要素は依存を型に現れる形で受け取る](./composition-root.md)（norms/modularity/composition-root.md）
  - [外界との接点は、技術でなく目的で名付けた port にする](./purpose-driven-ports.md)（norms/modularity/purpose-driven-ports.md）
  - [層の間の依存は、意味の正本から binding、導出物、写像へ一方向に向ける](../../structure/contracts/layout.md#層の間の依存は意味の正本から-binding導出物写像へ一方向に向ける)（structure/contracts/layout.md）
  - [依存は infrastructure から application、application から domain へ向け、コンテキストどうしは参照しない](../../structure/core/layout.md#依存は-infrastructure-から-applicationapplication-から-domain-へ向けコンテキストどうしは参照しない)（structure/core/layout.md）
  - [deploy は成果物と、その起動と設定の公開契約だけを入力にする](../../structure/deploy/layout.md#deploy-は成果物とその起動と設定の公開契約だけを入力にする)（structure/deploy/layout.md）
  - [機構は公開 domain と application だけを外へ見せ、業務と core を参照せず、機構のあいだを循環させない](../../structure/libs/layout.md#機構は公開-domain-と-application-だけを外へ見せ業務と-core-を参照せず機構のあいだを循環させない)（structure/libs/layout.md）
  - [依存は入口と adapter から業務の判断へ一方向に張り、root をまたぐ依存は表の辺を既定にする](../../structure/skeleton.md#依存は入口と-adapter-から業務の判断へ一方向に張りroot-をまたぐ依存は表の辺を既定にする)（structure/skeleton.md）
  - [root の tests は検証する対象の公開面だけを参照し、他の root と製品のコードはテストを参照しない](../../structure/tests/layout.md#root-の-tests-は検証する対象の公開面だけを参照し他の-root-と製品のコードはテストを参照しない)（structure/tests/layout.md）

<!-- generated:end -->
