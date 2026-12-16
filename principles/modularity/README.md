# modularity

modularity が守るのは、一つの変更が一つの単位の中で済み、単位の外へ広がらないことである。これが壊れると、変更のたびに離れた単位を同時に直すことになり、直し漏れが誤りとして残る。言語のメモリ安全性の外に出る操作が単位の外へ広がると、メモリの破損が安全とセキュリティを損なう。
最適化するのは、単位の中を読むだけでその振る舞いが分かり、依存される単位の実装を差し替えても依存する側を直さずに済むことである。

- 対象: コードの単位（関数、型、ファイル、モジュール、パッケージ）の分け方と、単位の間の依存の向き（業務のコンテキストとデプロイの単位は architecture、副作用の置き場は effects）

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 言語のメモリ安全性の外に出る操作を、どこまで広げてよいか。 | [言語のメモリ安全性の外に出る操作は最小の範囲に限定し、安全な公開 API の裏に隠す](./memory-safety-boundary.md) | 必須 | 常に |
| 同じ階層に置く兄弟を、何で揃えるか。 | [同じ階層の兄弟は、同じ分類の問いに同じ粒度で答える](./classification-granularity.md) | 既定 | 常に |
| 具体の詳細の選択と配線をどこで行い、構成要素は依存をどう受け取るか。 | [具体の選択はコンポジションルートだけが行い、構成要素は依存を型に現れる形で受け取る](./composition-root.md) | 既定 | 常に |
| 要素の間の結合を、どこまで強くしてよいか。 | [結合の強さを、要素の距離と変わりやすさに見合わせる](./coupling-by-distance.md) | 既定 | 常に |
| モジュールの公開 API に何を出し、何を隠すか。 | [モジュールは変わりやすい決定を隠し、目的を表す最小の契約だけを公開する](./information-hiding.md) | 既定 | 常に |
| 外界との接点の port を、何で分けて名付けるか。 | [外界との接点は、技術でなく目的で名付けた port にする](./purpose-driven-ports.md) | 既定 | 常に |
| 業務モデルとモジュールを、何で分けて何でまとめるか。 | [業務モデルは変更を求める役割と理由で分け、形の似たデータや処理を理由にまとめない](./split-by-change-reason.md) | 既定 | 常に |
| 関数、型、ファイルを、何を基準に分けるか。 | [分割は凝集で決め、大きさのしきい値は見直しの契機に使う](./split-by-cohesion.md) | 既定 | `寿命: 期限つき / 継続する` |
| ソースの依存を、どちらへ向けるか。 | [依存は変わりにくい方針へ一方向に向け、循環を作らない](./stable-abstract-dependencies.md) | 既定 | 常に |

### 手段

- [memory-safety-boundary](./memory-safety-boundary.md)
  - [`unsafe` と P/Invoke は一つの相互運用のプロジェクトに閉じ、SafeHandle と範囲を検証する安全な API の裏に置く](../../means/csharp/connection.md#unsafe-と-pinvoke-は一つの相互運用のプロジェクトに閉じsafehandle-と範囲を検証する安全な-api-の裏に置く)（means/csharp/connection.md）
  - [mobile へ埋め込む core は Native AOT の共有ライブラリにし、blittable な C ABI だけを公開する](../../means/csharp/publication.md#mobile-へ埋め込む-core-は-native-aot-の共有ライブラリにしblittable-な-c-abi-だけを公開する)（means/csharp/publication.md）
  - [言語の違う単位は別のプロセスと protocol でつなぎ、同じプロセスのネイティブの ABI は別のプロセスを置けない host か計測の根拠があるときに限る](../../means/languages.md#言語の違う単位は別のプロセスと-protocol-でつなぎ同じプロセスのネイティブの-abi-は別のプロセスを置けない-host-か計測の根拠があるときに限る)（means/languages.md）
  - [`unsafe` と FFI は専用モジュールの安全なラッパーに閉じ込め、各 `unsafe` ブロックに `// SAFETY:` で前提を書く](../../means/rust/connection.md#unsafe-と-ffi-は専用モジュールの安全なラッパーに閉じ込め各-unsafe-ブロックに--safety-で前提を書く)（means/rust/connection.md）
- [classification-granularity](./classification-granularity.md)
  - [host の中で動く surface と host を、surfaces と runtimes に分けて置く](../../means/skeleton/README.md#host-の中で動く-surface-と-host-をsurfaces-と-runtimes-に分けて置く)（means/skeleton/README.md）
- [composition-root](./composition-root.md)
  - [依存はコンストラクターか能力のインターフェースで受け、プロジェクトの中で一つの形に揃える](../../means/csharp/connection.md#依存はコンストラクターか能力のインターフェースで受けプロジェクトの中で一つの形に揃える)（means/csharp/connection.md）
  - [配線は Program.cs と構築 API に置き、処理の本体で IServiceProvider から依存を取得しない](../../means/csharp/connection.md#配線は-programcs-と構築-api-に置き処理の本体で-iserviceprovider-から依存を取得しない)（means/csharp/connection.md）
  - [use-case は依存を、型引数のトレイト境界か、port を持つ構造体のコンストラクターで受け取る](../../means/rust/connection.md#use-case-は依存を型引数のトレイト境界かport-を持つ構造体のコンストラクターで受け取る)（means/rust/connection.md）
  - [ランタイムの構築とエグゼキューターの起動をコンポジションルートのファイルに限る](../../means/rust/connection.md#ランタイムの構築とエグゼキューターの起動をコンポジションルートのファイルに限る)（means/rust/connection.md）
  - [adapter は公開する操作ごとに置き、generated と core の公開 API の間だけに依存する](../../means/skeleton/contracts/adapters.md#adapter-は公開する操作ごとに置きgenerated-と-core-の公開-api-の間だけに依存する)（means/skeleton/contracts/adapters.md）
  - [port は application の ports/ に能力の名で置き、use-case は port を直接受け取る](../../means/skeleton/core/application.md#port-は-application-の-ports-に能力の名で置きuse-case-は-port-を直接受け取る)（means/skeleton/core/application.md）
  - [build_core はコンポジションルートから設定と技術的な依存を受け取り、各コンテキストの構築 API だけを呼ぶ](../../means/skeleton/core/composition.md#build_core-はコンポジションルートから設定と技術的な依存を受け取り各コンテキストの構築-api-だけを呼ぶ)（means/skeleton/core/composition.md）
  - [adapter は port を実装し、DB ドライバー、HTTP クライアント、ファイルシステム、時刻、乱数、外部 SDK はこの層でだけ使う](../../means/skeleton/core/infrastructure.md#adapter-は-port-を実装しdb-ドライバーhttp-クライアントファイルシステム時刻乱数外部-sdk-はこの層でだけ使う)（means/skeleton/core/infrastructure.md）
  - [コンテキストは呼び出し側への公開 API と組み立てのための公開 API だけを公開し、port と adapter の結合を構築 API の内側で行う](../../means/skeleton/core/layout.md#コンテキストは呼び出し側への公開-api-と組み立てのための公開-api-だけを公開しport-と-adapter-の結合を構築-api-の内側で行う)（means/skeleton/core/layout.md）
  - [各 host は adapters と composition の二つの単位を持ち、host 固有の処理をそこに閉じる](../../means/skeleton/runtimes/README.md#各-host-は-adapters-と-composition-の二つの単位を持ちhost-固有の処理をそこに閉じる)（means/skeleton/runtimes/README.md）
  - [コンポジションルートはプロセスごとに一つにし、surface が所有する](../../means/skeleton/surfaces/README.md#コンポジションルートはプロセスごとに一つにしsurface-が所有する)（means/skeleton/surfaces/README.md）
  - [console の単位は commands と composition に分け、起動は `main` から一方向に流す](../../means/skeleton/surfaces/console/layout.md#console-の単位は-commands-と-composition-に分け起動は-main-から一方向に流す)（means/skeleton/surfaces/console/layout.md）
  - [組み立てと起動](../../means/skeleton/surfaces/console/layout.md#組み立てと起動)（means/skeleton/surfaces/console/layout.md）
  - [埋め込み surface の単位は endpoints と composition に分ける](../../means/skeleton/surfaces/embedded/layout.md#埋め込み-surface-の単位は-endpoints-と-composition-に分ける)（means/skeleton/surfaces/embedded/layout.md）
  - [extension の単位は features、shared、composition に分ける](../../means/skeleton/surfaces/extension/layout.md#extension-の単位は-featuressharedcomposition-に分ける)（means/skeleton/surfaces/extension/layout.md）
  - [server の単位は routes、authentication、throttle、bff、composition に分ける](../../means/skeleton/surfaces/server/layout.md#server-の単位は-routesauthenticationthrottlebffcomposition-に分ける)（means/skeleton/surfaces/server/layout.md）
  - [組み立てと起動](../../means/skeleton/surfaces/server/layout.md#組み立てと起動)（means/skeleton/surfaces/server/layout.md）
  - [worker の単位は jobs、queue、schedule、composition に分ける](../../means/skeleton/surfaces/worker/layout.md#worker-の単位は-jobsqueueschedulecomposition-に分ける)（means/skeleton/surfaces/worker/layout.md）
  - [組み立てと起動](../../means/skeleton/surfaces/worker/layout.md#組み立てと起動)（means/skeleton/surfaces/worker/layout.md）
  - [依存は `env` の型か引数で受け、時刻、乱数、通信の host API は adapter の中でだけ呼ぶ](../../means/typescript/connection.md#依存は-env-の型か引数で受け時刻乱数通信の-host-api-は-adapter-の中でだけ呼ぶ)（means/typescript/connection.md）
  - [viewer は composition が ui port を注入してからマウントする](../../means/typescript/publication.md#viewer-は-composition-が-ui-port-を注入してからマウントする)（means/typescript/publication.md）
- [information-hiding](./information-hiding.md)
  - [コンテキストを一つのアセンブリにし、構築 API だけを `public` にして port と adapter を内側で結ぶ](../../means/csharp/publication.md#コンテキストを一つのアセンブリにし構築-api-だけを-public-にして-port-と-adapter-を内側で結ぶ)（means/csharp/publication.md）
  - [mobile へ埋め込む core は Native AOT の共有ライブラリにし、blittable な C ABI だけを公開する](../../means/csharp/publication.md#mobile-へ埋め込む-core-は-native-aot-の共有ライブラリにしblittable-な-c-abi-だけを公開する)（means/csharp/publication.md）
  - [クレートは呼び出し側への公開 API と構築 API だけを `pub` にし、ほかを `pub(crate)` 以下に保つ](../../means/rust/publication.md#クレートは呼び出し側への公開-api-と構築-api-だけを-pub-にしほかを-pubcrate-以下に保つ)（means/rust/publication.md）
  - [core と各エントリポイントをルートの別のパッケージにする](../../means/skeleton/README.md#core-と各エントリポイントをルートの別のパッケージにする)（means/skeleton/README.md）
  - [core の操作を外から受けるエントリポイントとして、surfaces/server か埋め込みの surface を置く](../../means/skeleton/README.md#core-の操作を外から受けるエントリポイントとしてsurfacesserver-か埋め込みの-surface-を置く)（means/skeleton/README.md）
  - [製品がライブラリなら、公開 API を製品の契約にし、エントリポイントと deploy を置かない](../../means/skeleton/README.md#製品がライブラリなら公開-api-を製品の契約にしエントリポイントと-deploy-を置かない)（means/skeleton/README.md）
  - [依存はエントリポイントと adapter から業務の判断へ一方向に張り、ルートの単位をまたぐ依存は表と許可リストの辺に限る](../../means/skeleton/README.md#依存はエントリポイントと-adapter-から業務の判断へ一方向に張りルートの単位をまたぐ依存は表と許可リストの辺に限る)（means/skeleton/README.md）
  - [build_core はコンポジションルートから設定と技術的な依存を受け取り、各コンテキストの構築 API だけを呼ぶ](../../means/skeleton/core/composition.md#build_core-はコンポジションルートから設定と技術的な依存を受け取り各コンテキストの構築-api-だけを呼ぶ)（means/skeleton/core/composition.md）
  - [コンテキストは呼び出し側への公開 API と組み立てのための公開 API だけを公開し、port と adapter の結合を構築 API の内側で行う](../../means/skeleton/core/layout.md#コンテキストは呼び出し側への公開-api-と組み立てのための公開-api-だけを公開しport-と-adapter-の結合を構築-api-の内側で行う)（means/skeleton/core/layout.md）
  - [機構は公開 domain と application だけを外へ見せ、業務と core を参照せず、機構のあいだを循環させない](../../means/skeleton/libs/layout.md#機構は公開-domain-と-application-だけを外へ見せ業務と-core-を参照せず機構のあいだを循環させない)（means/skeleton/libs/layout.md）
  - [機構は対象プロジェクトの中と配布で同じ実装を使う](../../means/skeleton/libs/layout.md#機構は対象プロジェクトの中と配布で同じ実装を使う)（means/skeleton/libs/layout.md）
  - [host が core を使う形は、remote、プロセス内、埋め込みの surface の同梱の三つから選ぶ](../../means/skeleton/runtimes/README.md#host-が-core-を使う形はremoteプロセス内埋め込みの-surface-の同梱の三つから選ぶ)（means/skeleton/runtimes/README.md）
  - [パッケージの公開 API は `exports` で閉じる](../../means/typescript/publication.md#パッケージの公開-api-は-exports-で閉じる)（means/typescript/publication.md）
- [purpose-driven-ports](./purpose-driven-ports.md)
  - [生成した契約の型と通信処理を手書きの型で補わず、そのまま使う](../../means/csharp/translation.md#生成した契約の型と通信処理を手書きの型で補わずそのまま使う)（means/csharp/translation.md）
  - [use-case は依存を、型引数のトレイト境界か、port を持つ構造体のコンストラクターで受け取る](../../means/rust/connection.md#use-case-は依存を型引数のトレイト境界かport-を持つ構造体のコンストラクターで受け取る)（means/rust/connection.md）
  - [host の中で動く surface と host を、surfaces と runtimes に分けて置く](../../means/skeleton/README.md#host-の中で動く-surface-と-host-をsurfaces-と-runtimes-に分けて置く)（means/skeleton/README.md）
  - [型・構築・codec と通信処理を別の依存単位にし、通信処理は通信を所有する単位にだけ置く](../../means/skeleton/contracts/generated.md#型構築codec-と通信処理を別の依存単位にし通信処理は通信を所有する単位にだけ置く)（means/skeleton/contracts/generated.md）
  - [port は application の ports/ に能力の名で置き、use-case は port を直接受け取る](../../means/skeleton/core/application.md#port-は-application-の-ports-に能力の名で置きuse-case-は-port-を直接受け取る)（means/skeleton/core/application.md）
  - [同じ能力を提供する外部の連携先は、同じ port の別の adapter として置く](../../means/skeleton/core/infrastructure.md#同じ能力を提供する外部の連携先は同じ-port-の別の-adapter-として置く)（means/skeleton/core/infrastructure.md）
  - [各 host は adapters と composition の二つの単位を持ち、host 固有の処理をそこに閉じる](../../means/skeleton/runtimes/README.md#各-host-は-adapters-と-composition-の二つの単位を持ちhost-固有の処理をそこに閉じる)（means/skeleton/runtimes/README.md）
  - [web は core を remote で使い、ブラウザの中で動かす要件があるときだけプロセス内の形を使う](../../means/skeleton/runtimes/README.md#web-は-core-を-remote-で使いブラウザの中で動かす要件があるときだけプロセス内の形を使う)（means/skeleton/runtimes/README.md）
  - [ide は core をプロセス内に組み立てず、ローカルの関心は同梱した埋め込みの surface に任せる](../../means/skeleton/runtimes/README.md#ide-は-core-をプロセス内に組み立てずローカルの関心は同梱した埋め込みの-surface-に任せる)（means/skeleton/runtimes/README.md）
  - [core は remote で使い、実行コンテキストごとのエントリポイントを composition に置く](../../means/skeleton/runtimes/browser-extension/layout.md#core-は-remote-で使い実行コンテキストごとのエントリポイントを-composition-に置く)（means/skeleton/runtimes/browser-extension/layout.md）
  - [対象の OS のすべてで同じ viewer と core を動かし、OS ごとの差は adapters と composition に閉じる](../../means/skeleton/runtimes/desktop/layout.md#対象の-os-のすべてで同じ-viewer-と-core-を動かしos-ごとの差は-adapters-と-composition-に閉じる)（means/skeleton/runtimes/desktop/layout.md）
  - [WebView と host のあいだの IPC は contracts/protocol に置き、host の技術的な操作は adapters に置く](../../means/skeleton/runtimes/desktop/layout.md#webview-と-host-のあいだの-ipc-は-contractsprotocol-に置きhost-の技術的な操作は-adapters-に置く)（means/skeleton/runtimes/desktop/layout.md）
  - [host ごとの違いは runtimes にある host の実装に置き、ホストされる surface では host によって分岐しない](../../means/skeleton/surfaces/README.md#host-ごとの違いは-runtimes-にある-host-の実装に置きホストされる-surface-では-host-によって分岐しない)（means/skeleton/surfaces/README.md）
  - [port は目的と操作を表し、host の型を port と公開契約に入れない](../../means/skeleton/surfaces/extension/layout.md#port-は目的と操作を表しhost-の型を-port-と公開契約に入れない)（means/skeleton/surfaces/extension/layout.md）
  - [core へは host が注入する接続で届き、extension は core を埋め込まない](../../means/skeleton/surfaces/extension/layout.md#core-へは-host-が注入する接続で届きextension-は-core-を埋め込まない)（means/skeleton/surfaces/extension/layout.md）
  - [viewer は host の API を参照せず、通信と観測の収集を ui port で受ける](../../means/skeleton/surfaces/viewer/layout.md#viewer-は-host-の-api-を参照せず通信と観測の収集を-ui-port-で受ける)（means/skeleton/surfaces/viewer/layout.md）
- [split-by-change-reason](./split-by-change-reason.md)
  - [core をコンテキストごとに分け、組み立てを core/composition に置く](../../means/skeleton/README.md#core-をコンテキストごとに分け組み立てを-corecomposition-に置く)（means/skeleton/README.md）
  - [製品が読むモデルを同じリポジトリで学習するなら、学習の工程をルートの training に置き、製品との境界をバージョンの付いたパッケージだけにする](../../means/skeleton/README.md#製品が読むモデルを同じリポジトリで学習するなら学習の工程をルートの-training-に置き製品との境界をバージョンの付いたパッケージだけにする)（means/skeleton/README.md）
  - [自作する、業務を知らない技術契約は libs/\<mechanism\> に置き、使う側が直接依存する](../../means/skeleton/README.md#自作する業務を知らない技術契約は-libsmechanism-に置き使う側が直接依存する)（means/skeleton/README.md）
  - [どの単位の前提にも当たらない成果物は、変更理由を共有する最も近い単位の内側に置く](../../means/skeleton/README.md#どの単位の前提にも当たらない成果物は変更理由を共有する最も近い単位の内側に置く)（means/skeleton/README.md）
  - [canonical は、公開の変わる理由、公開先、互換を管理する単位で分ける](../../means/skeleton/contracts/canonical.md#canonical-は公開の変わる理由公開先互換を管理する単位で分ける)（means/skeleton/contracts/canonical.md）
  - [use-case は一つの業務操作を一つのファイルに置き、別の use-case を呼ばない](../../means/skeleton/core/application.md#use-case-は一つの業務操作を一つのファイルに置き別の-use-case-を呼ばない)（means/skeleton/core/application.md）
  - [デプロイ先は宣言で定義し、同じ宣言から同じデプロイ先を再現する](../../means/skeleton/deploy/layout.md#デプロイ先は宣言で定義し同じ宣言から同じデプロイ先を再現する)（means/skeleton/deploy/layout.md）
  - [自分の実行ファイルを子プロセスとして使う技術機構は、子のエントリポイントを機構の公開 API に置く](../../means/skeleton/libs/layout.md#自分の実行ファイルを子プロセスとして使う技術機構は子のエントリポイントを機構の公開-api-に置く)（means/skeleton/libs/layout.md）
  - [画面の種類ごとのエンドポイントは、必要な応答の形か認証フローが種類ごとに違うときだけ分け、業務ルールを持たせない](../../means/skeleton/surfaces/server/layout.md#画面の種類ごとのエンドポイントは必要な応答の形か認証フローが種類ごとに違うときだけ分け業務ルールを持たせない)（means/skeleton/surfaces/server/layout.md）
  - [viewer は app、pages、widgets、features、entities、shared の層に分け、参照を下へだけ向ける](../../means/skeleton/surfaces/viewer/layout.md#viewer-は-apppageswidgetsfeaturesentitiesshared-の層に分け参照を下へだけ向ける)（means/skeleton/surfaces/viewer/layout.md）
- [split-by-cohesion](./split-by-cohesion.md)
  - [大きさと複雑さのしきい値を S104、S138、S134、S3776 で止め、超過はメンバーの理由つきの抑制で外す](../../means/csharp/sonaranalyzer-csharp.md#大きさと複雑さのしきい値を-s104s138s134s3776-で止め超過はメンバーの理由つきの抑制で外す)（means/csharp/sonaranalyzer-csharp.md）
  - [大きさと複雑さのしきい値を lint で止め、緩めるときは理由を残す](../../means/typescript/inspection.md#大きさと複雑さのしきい値を-lint-で止め緩めるときは理由を残す)（means/typescript/inspection.md）
- [stable-abstract-dependencies](./stable-abstract-dependencies.md)
  - [依存の向きと境界は ArchUnitNET の規則として検証のコマンドで実行する](../../means/csharp/inspection.md#依存の向きと境界は-archunitnet-の規則として検証のコマンドで実行する)（means/csharp/inspection.md）
  - [use-case は依存を、型引数のトレイト境界か、port を持つ構造体のコンストラクターで受け取る](../../means/rust/connection.md#use-case-は依存を型引数のトレイト境界かport-を持つ構造体のコンストラクターで受け取る)（means/rust/connection.md）
  - [依存の向きはワークスペースのクレート依存で強制し、クレートに乗らない規則は syn で検査する](../../means/rust/inspection.md#依存の向きはワークスペースのクレート依存で強制しクレートに乗らない規則は-syn-で検査する)（means/rust/inspection.md）
  - [依存はエントリポイントと adapter から業務の判断へ一方向に張り、ルートの単位をまたぐ依存は表と許可リストの辺に限る](../../means/skeleton/README.md#依存はエントリポイントと-adapter-から業務の判断へ一方向に張りルートの単位をまたぐ依存は表と許可リストの辺に限る)（means/skeleton/README.md）
  - [層の間の依存は、意味の正本から binding、導出物、マッピングへ一方向に向ける](../../means/skeleton/contracts/layout.md#層の間の依存は意味の正本から-binding導出物マッピングへ一方向に向ける)（means/skeleton/contracts/layout.md）
  - [依存は infrastructure から application、application から domain へ向け、コンテキストどうしは参照しない](../../means/skeleton/core/layout.md#依存は-infrastructure-から-applicationapplication-から-domain-へ向けコンテキストどうしは参照しない)（means/skeleton/core/layout.md）
  - [deploy は成果物と、その起動と設定の公開契約だけを入力にする](../../means/skeleton/deploy/layout.md#deploy-は成果物とその起動と設定の公開契約だけを入力にする)（means/skeleton/deploy/layout.md）
  - [機構は公開 domain と application だけを外へ見せ、業務と core を参照せず、機構のあいだを循環させない](../../means/skeleton/libs/layout.md#機構は公開-domain-と-application-だけを外へ見せ業務と-core-を参照せず機構のあいだを循環させない)（means/skeleton/libs/layout.md）
  - [ルートの tests は検証する対象の公開 API だけを参照し、ルートの他の単位と製品のコードはテストを参照しない](../../means/skeleton/tests/layout.md#ルートの-tests-は検証する対象の公開-api-だけを参照しルートの他の単位と製品のコードはテストを参照しない)（means/skeleton/tests/layout.md）
  - [依存の向きと公開 API は、解決したインポートのエッジに規則を適用して止める](../../means/typescript/inspection.md#依存の向きと公開-api-は解決したインポートのエッジに規則を適用して止める)（means/typescript/inspection.md）
  - [ホストされる surface は host の API をインポートも参照もせず、port で受ける](../../means/typescript/publication.md#ホストされる-surface-は-host-の-api-をインポートも参照もせずport-で受ける)（means/typescript/publication.md）
  - [生成した通信処理は host の adapter だけが使い、結果の分類を作り直さない](../../means/typescript/translation.md#生成した通信処理は-host-の-adapter-だけが使い結果の分類を作り直さない)（means/typescript/translation.md）

<!-- generated:end -->
