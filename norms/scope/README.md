# scope

scope は、何を作り何を作らないかと、作るものをどの形と重さにするかを決める規範の群である。
作る前に既製のものと既にあるもので足りるかを確かめ、仕組みは前提が成り立つものだけを置き、単純な形を既定にし、要求されていないものを作らない。
依存と製品は、保守の続き、提供条件、持ち込む依存と権限、独立に確かめた保証で選ぶ。
単純な形を崩す最適化は、計測が根拠を示した箇所に限る。

型に何を持たせるかは [types](../types/README.md)、副作用の置き場は [effects](../effects/README.md)、置き場と名前と書き方の約束は [consistent-patterns](../code/consistent-patterns.md) が持つ。
性能、容量、可用性の目標は [reliability](../reliability/README.md) が決める。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [依存と製品は、保守の続き、提供条件、持ち込む依存と権限、独立に確かめた保証で選び、版は保守されている系に追随する](./dependency-adoption.md) | 既定 | 新しい依存、製品、道具を採るか、採った依存の版の系を決める場面。 |
| [現に要求されていない要素を作らず、共通化は知識の一致で決める](./no-speculation.md) | 既定 | 残すコードと設定を足す変更。 |
| [単純な形を崩す最適化は、計測が根拠を示した箇所にだけ入れる](./optimize-after-measurement.md) | 既定 | 性能のために単純な形を崩す変更。 |
| [仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](./proportional-mechanisms.md) | 既定 | 仕組みを置くか、どの重さで置くかを決める場面。 |
| [作る前に、既製のものと既にあるもので目的を満たせるかを順に確かめ、満たす最初の段で止める](./reuse-before-new.md) | 既定 | 何かを新しく作るか足すかを決める場面。 |
| [要求を満たす形のうち、変更理由と処理の流れを追える最も単純な形を既定にする](./simplicity-by-default.md) | 既定 | 要求されたものの作り方を選ぶ場面。 |

### 手段

- [no-speculation](./no-speculation.md)
  - [未使用のファイル、export、依存を、entry からの到達可能性で止める](../../languages/typescript/inspection.md#未使用のファイルexport依存をentry-からの到達可能性で止める)（languages/typescript/inspection.md）
  - [入口の横断の処理は reverse proxy か gateway の宣言に置いて業務の判断を持たせず、サービスメッシュは各サービスで揃えきれなくなるまで置かない](../../structure/deploy/layout.md#入口の横断の処理は-reverse-proxy-か-gateway-の宣言に置いて業務の判断を持たせずサービスメッシュは各サービスで揃えきれなくなるまで置かない)（structure/deploy/layout.md）
  - [手元で使う成果物と配る成果物は一つの実装にし、配布の経路ごとの違いはビルドの入力で組み立てる](../../structure/deploy/layout.md#手元で使う成果物と配る成果物は一つの実装にし配布の経路ごとの違いはビルドの入力で組み立てる)（structure/deploy/layout.md）
  - [機構は対象プロジェクトの中と配布で同じ実装を使う](../../structure/libs/layout.md#機構は対象プロジェクトの中と配布で同じ実装を使う)（structure/libs/layout.md）
  - [文言は単一の locale で作り、多言語化は要求が現れたときに足す](../../structure/surfaces/viewer/layout.md#文言は単一の-locale-で作り多言語化は要求が現れたときに足す)（structure/surfaces/viewer/layout.md）
- [optimize-after-measurement](./optimize-after-measurement.md)
  - [host が求めない Native AOT と trimming は、起動と大きさの計測と依存の互換を確かめてから、出荷する設定の解析と合わせて採る](../../languages/csharp/publication.md#host-が求めない-native-aot-と-trimming-は起動と大きさの計測と依存の互換を確かめてから出荷する設定の解析と合わせて採る)（languages/csharp/publication.md）
  - [言語の違う単位は既定で別のプロセスと protocol でつなぎ、同じプロセスの native の ABI は別のプロセスを置けない host か計測の根拠があるときに限る](../../languages/selection.md#言語の違う単位は既定で別のプロセスと-protocol-でつなぎ同じプロセスの-native-の-abi-は別のプロセスを置けない-host-か計測の根拠があるときに限る)（languages/selection.md）
  - [一つの操作が返す範囲は、利用側の一つの仕事を少ない往復で済ませる大きさにし、返す項目の選択で大きさを絞らせる](../../structure/contracts/canonical.md#一つの操作が返す範囲は利用側の一つの仕事を少ない往復で済ませる大きさにし返す項目の選択で大きさを絞らせる)（structure/contracts/canonical.md）
- [proportional-mechanisms](./proportional-mechanisms.md)
  - [契約の両端のコードが分かれるときは契約から生成する](../../structure/contracts/generated.md#契約の両端のコードが分かれるときは契約から生成する)（structure/contracts/generated.md）
  - [contracts と各層は、その層の契機があるときだけ置く](../../structure/contracts/layout.md#contracts-と各層はその層の契機があるときだけ置く)（structure/contracts/layout.md）
  - [更新と参照の use-case を分け、書き込みの判断はコミットの範囲の正本か同じコミットで更新する控えだけを読む](../../structure/core/application.md#更新と参照の-use-case-を分け書き込みの判断はコミットの範囲の正本か同じコミットで更新する控えだけを読む)（structure/core/application.md）
  - [集約は業務の不変条件を持つコンテキストに置き、同じ不変条件の確かめが use-case に重なったら集約へ移す](../../structure/core/domain.md#集約は業務の不変条件を持つコンテキストに置き同じ不変条件の確かめが-use-case-に重なったら集約へ移す)（structure/core/domain.md）
  - [domain event は遷移の結果の値にとどめ、保持と配送は application と infrastructure に置く](../../structure/core/domain.md#domain-event-は遷移の結果の値にとどめ保持と配送は-application-と-infrastructure-に置く)（structure/core/domain.md）
  - [core の層は要るものだけ置き、コンテキストが二つ以上になったらコンテキストごとに分けて composition を足す](../../structure/core/layout.md#core-の層は要るものだけ置きコンテキストが二つ以上になったらコンテキストごとに分けて-composition-を足す)（structure/core/layout.md）
  - [区画は前提が成り立つものだけ置く](../../structure/deploy/layout.md#区画は前提が成り立つものだけ置く)（structure/deploy/layout.md）
  - [viewer を共有し、ローカルの core は同じプロセスに組み込む](../../structure/runtimes/mobile/layout.md#viewer-を共有しローカルの-core-は同じプロセスに組み込む)（structure/runtimes/mobile/layout.md）
  - [既存の構成が下の置き方と違えば、規範に反する差と手段だけの差を分け、手段だけの差は揃える便益と費用を比べてから揃えるか残すかを決める](../../structure/skeleton.md#既存の構成が下の置き方と違えば規範に反する差と手段だけの差を分け手段だけの差は揃える便益と費用を比べてから揃えるか残すかを決める)（structure/skeleton.md）
  - [一つの入口と一つの core から始め、一つのパッケージで足りる間はモジュールで分ける](../../structure/skeleton.md#一つの入口と一つの-core-から始め一つのパッケージで足りる間はモジュールで分ける)（structure/skeleton.md）
  - [一つの主体だけが書く系の中の状態は、ローカルのファイルか組み込みのデータストアに置く](../../structure/skeleton.md#一つの主体だけが書く系の中の状態はローカルのファイルか組み込みのデータストアに置く)（structure/skeleton.md）
  - [core の操作を外から受ける入口として、surfaces/server か埋め込みの surface を置く](../../structure/skeleton.md#core-の操作を外から受ける入口としてsurfacesserver-か埋め込みの-surface-を置く)（structure/skeleton.md）
  - [認可は公開入口で強制する](../../structure/skeleton.md#認可は公開入口で強制する)（structure/skeleton.md）
  - [応答の後も続く処理を別のプロセスに分けるかは、worker の構造の前提で決める](../../structure/skeleton.md#応答の後も続く処理を別のプロセスに分けるかはworker-の構造の前提で決める)（structure/skeleton.md）
  - [配備と配布の定義は deploy に置く](../../structure/skeleton.md#配備と配布の定義は-deploy-に置く)（structure/skeleton.md）
  - [所有者だけが使う extension は、host が認めるローカルの読み込みで導入し、そのために権限を広げない](../../structure/surfaces/extension/layout.md#所有者だけが使う-extension-はhost-が認めるローカルの読み込みで導入しそのために権限を広げない)（structure/surfaces/extension/layout.md）
  - [画面の種類ごとの入口は、要る応答の形か認証の流れが種類ごとに違うときだけ分け、業務の規則を持たせない](../../structure/surfaces/server/layout.md#画面の種類ごとの入口は要る応答の形か認証の流れが種類ごとに違うときだけ分け業務の規則を持たせない)（structure/surfaces/server/layout.md）
  - [viewer は app、pages、widgets、features、entities、shared の層に分け、参照を下へだけ向ける](../../structure/surfaces/viewer/layout.md#viewer-は-apppageswidgetsfeaturesentitiesshared-の層に分け参照を下へだけ向ける)（structure/surfaces/viewer/layout.md）
  - [viewer は client で描画し、初回の表示か検索の索引が要件になったときだけ server で描画する](../../structure/surfaces/viewer/layout.md#viewer-は-client-で描画し初回の表示か検索の索引が要件になったときだけ-server-で描画する)（structure/surfaces/viewer/layout.md）
  - [背景の処理は、要求の処理と資源や停止を分けたいときだけ worker のプロセスに分ける](../../structure/surfaces/worker/layout.md#背景の処理は要求の処理と資源や停止を分けたいときだけ-worker-のプロセスに分ける)（structure/surfaces/worker/layout.md）
- [reuse-before-new](./reuse-before-new.md)
  - [集約は業務の不変条件を持つコンテキストに置き、同じ不変条件の確かめが use-case に重なったら集約へ移す](../../structure/core/domain.md#集約は業務の不変条件を持つコンテキストに置き同じ不変条件の確かめが-use-case-に重なったら集約へ移す)（structure/core/domain.md）
  - [同じ能力を提供する外部の連携先は、同じ port の別の adapter として置く](../../structure/core/infrastructure.md#同じ能力を提供する外部の連携先は同じ-port-の別の-adapter-として置く)（structure/core/infrastructure.md）
  - [サービスの起動、監督、再起動、資源の制限、定時の起動は実行基盤の宣言に置き、アプリケーションに再実装しない](../../structure/deploy/layout.md#サービスの起動監督再起動資源の制限定時の起動は実行基盤の宣言に置きアプリケーションに再実装しない)（structure/deploy/layout.md）
  - [自作すると決めた技術契約を、機構ごとのフォルダに要る層だけで置く](../../structure/libs/layout.md#自作すると決めた技術契約を機構ごとのフォルダに要る層だけで置く)（structure/libs/layout.md）
  - [自作する業務を知らない技術契約は libs/\<mechanism\> に置き、各消費側が直接依存する](../../structure/skeleton.md#自作する業務を知らない技術契約は-libsmechanism-に置き各消費側が直接依存する)（structure/skeleton.md）
  - [deploy の実行基盤への委譲は、systemd の unit の設定で宣言する](../../tools/platforms/nixos.md#deploy-の実行基盤への委譲はsystemd-の-unit-の設定で宣言する)（tools/platforms/nixos.md）
  - [定時起動は systemd の timer で宣言し、一度だけの実行は予定時刻の鍵で守る](../../tools/platforms/nixos.md#定時起動は-systemd-の-timer-で宣言し一度だけの実行は予定時刻の鍵で守る)（tools/platforms/nixos.md）
- [simplicity-by-default](./simplicity-by-default.md)
  - [実装単位の役割と接続の要件で言語を選ぶ](../../languages/selection.md#実装単位の役割と接続の要件で言語を選ぶ)（languages/selection.md）
  - [構造化データは JSON、ファイル本体はそのファイル形式の media type で表す](../../structure/contracts/http.md#構造化データは-jsonファイル本体はそのファイル形式の-media-type-で表す)（structure/contracts/http.md）
  - [ヘッダーは標準のものを先に使い、独自のヘッダーは接頭辞なしの構造化した値にする](../../structure/contracts/http.md#ヘッダーは標準のものを先に使い独自のヘッダーは接頭辞なしの構造化した値にする)（structure/contracts/http.md）
  - [通信は往復を既定とし、HTTP の server push が要るときは SSE か WebSocket を使う](../../structure/contracts/http.md#通信は往復を既定としhttp-の-server-push-が要るときは-sse-か-websocket-を使う)（structure/contracts/http.md）
  - [contracts と各層は、その層の契機があるときだけ置く](../../structure/contracts/layout.md#contracts-と各層はその層の契機があるときだけ置く)（structure/contracts/layout.md）
  - [バイトの流れの上の protocol は、メッセージの境界を枠に持たせ、部分の読み書きを繰り返す](../../structure/contracts/protocol.md#バイトの流れの上の-protocol-はメッセージの境界を枠に持たせ部分の読み書きを繰り返す)（structure/contracts/protocol.md）
  - [一つの入口と一つの core から始め、一つのパッケージで足りる間はモジュールで分ける](../../structure/skeleton.md#一つの入口と一つの-core-から始め一つのパッケージで足りる間はモジュールで分ける)（structure/skeleton.md）

<!-- generated:end -->
