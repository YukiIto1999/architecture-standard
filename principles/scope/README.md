# scope

scope が守るのは、作ったものの一つ一つが現に要求された責務か前提の成り立つ規範に対応し、変更する人がその理由と処理の流れを追えることである。これが壊れると、使われない要素、前提の成り立たない仕組み、根拠の無い最適化が積もり、どの変更も読む量と壊す範囲が大きくなる。
最適化するのは、要求を満たすのに作って保守し続ける量の少なさである。作った要素の費用は作る手間で終わらず、その後のすべての変更で読まれ、変更に合わせて直され、壊れうる箇所として確かめられ続ける。この費用は、要素が要求された責務を果たしている間は払う価値があり、要求の無い要素、前提の成り立たない仕組み、効果を測っていない最適化では、得るもの無しに払い続ける。要素を足すか形を重くする判断では、作る手間よりも、使い続ける間に払う読む量と直す量を、それで満たす要求と比べる。

- 対象: 何を作り何を作らないかと、作るものの形と仕組みの重さ（依存の採否は dependencies、型に何を持たせるかは types、副作用の置き場は effects、コードの規約は code）

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| どの要素を作り、重複をいつ一箇所にまとめるか。 | [現に要求されていない要素を作らず、共通化は知識の一致で決める](./no-speculation.md) | 既定 | 常に |
| 性能のために単純な形を崩す最適化を、どこに入れるか。 | [単純な形を崩す最適化は、計測が根拠を示した箇所にだけ入れる](./optimize-after-measurement.md) | 既定 | 常に |
| 仕組みを置くか、どの重さで置くかを、何で決めるか。 | [仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](./proportional-mechanisms.md) | 既定 | 常に |
| 目的を満たす手段を、どの順で選ぶか。 | [目的を満たす手段は、作らない、既にあるものを使う、依存を足す、新しく実装する、の順で、要件を満たす最初のステップから選ぶ](./reuse-before-new.md) | 既定 | 常に |
| 要求されたものを、どの形で作るか。 | [要求を満たす形のうち、変更理由と処理の流れを追える最も単純な形を既定にする](./simplicity-by-default.md) | 既定 | 常に |

### 手段

- [no-speculation](./no-speculation.md)
  - [未使用の型とメンバーを、コンパイラの警告と SonarAnalyzer の未使用の規則で止める](../../means/csharp/inspection.md#未使用の型とメンバーをコンパイラの警告と-sonaranalyzer-の未使用の規則で止める)（means/csharp/inspection.md）
  - [未使用のコードと依存を、rustc の `dead_code` と Cargo の `unused_dependencies` で止める](../../means/rust/inspection.md#未使用のコードと依存をrustc-の-dead_code-と-cargo-の-unused_dependencies-で止める)（means/rust/inspection.md）
  - [入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせず、サービスメッシュは各サービスで揃えきれなくなるまで導入しない](../../means/skeleton/deploy/layout.md#入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせずサービスメッシュは各サービスで揃えきれなくなるまで導入しない)（means/skeleton/deploy/layout.md）
  - [手元で使う成果物と配る成果物は一つの実装にし、配布の経路ごとの違いはビルドの入力で組み立てる](../../means/skeleton/deploy/layout.md#手元で使う成果物と配る成果物は一つの実装にし配布の経路ごとの違いはビルドの入力で組み立てる)（means/skeleton/deploy/layout.md）
  - [機構は対象プロジェクトの中と配布で同じ実装を使う](../../means/skeleton/libs/layout.md#機構は対象プロジェクトの中と配布で同じ実装を使う)（means/skeleton/libs/layout.md）
  - [文言は単一のロケールで作り、多言語化は要求が現れたときに足す](../../means/skeleton/surfaces/viewer/layout.md#文言は単一のロケールで作り多言語化は要求が現れたときに足す)（means/skeleton/surfaces/viewer/layout.md）
  - [未使用のファイル、エクスポート、依存を、エントリポイントからの到達可能性で止める](../../means/typescript/inspection.md#未使用のファイルエクスポート依存をエントリポイントからの到達可能性で止める)（means/typescript/inspection.md）
- [optimize-after-measurement](./optimize-after-measurement.md)
  - [host が求めない Native AOT とトリミングは、起動時間とサイズの計測が必要を示したときに限って採用し、出荷する設定の発行で解析の警告をエラーにする](../../means/csharp/publication.md#host-が求めない-native-aot-とトリミングは起動時間とサイズの計測が必要を示したときに限って採用し出荷する設定の発行で解析の警告をエラーにする)（means/csharp/publication.md）
  - [言語の違う単位は別のプロセスと protocol でつなぎ、同じプロセスのネイティブの ABI は別のプロセスを置けない host か計測の根拠があるときに限る](../../means/languages.md#言語の違う単位は別のプロセスと-protocol-でつなぎ同じプロセスのネイティブの-abi-は別のプロセスを置けない-host-か計測の根拠があるときに限る)（means/languages.md）
  - [一つの操作が返す範囲は、利用者の一つのタスクを少ない往復で済ませる大きさにし、返す項目を選択させて大きさを絞らせる](../../means/skeleton/contracts/canonical.md#一つの操作が返す範囲は利用者の一つのタスクを少ない往復で済ませる大きさにし返す項目を選択させて大きさを絞らせる)（means/skeleton/contracts/canonical.md）
- [proportional-mechanisms](./proportional-mechanisms.md)
  - [一つのエントリポイントと一つの core から始め、一つのパッケージで足りる間はモジュールで分ける](../../means/skeleton/README.md#一つのエントリポイントと一つの-core-から始め一つのパッケージで足りる間はモジュールで分ける)（means/skeleton/README.md）
  - [一つの主体だけが書くシステムの中の状態は、ローカルのファイルか組み込みのデータストアに置く](../../means/skeleton/README.md#一つの主体だけが書くシステムの中の状態はローカルのファイルか組み込みのデータストアに置く)（means/skeleton/README.md）
  - [core の操作を外から受けるエントリポイントとして、surfaces/server か埋め込みの surface を置く](../../means/skeleton/README.md#core-の操作を外から受けるエントリポイントとしてsurfacesserver-か埋め込みの-surface-を置く)（means/skeleton/README.md）
  - [認可の基盤は、利用者の間に権限の差があるときだけ置く](../../means/skeleton/README.md#認可の基盤は利用者の間に権限の差があるときだけ置く)（means/skeleton/README.md）
  - [デプロイと配布の定義は deploy に置く](../../means/skeleton/README.md#デプロイと配布の定義は-deploy-に置く)（means/skeleton/README.md）
  - [契約の両端のコードが分かれるときは契約から生成する](../../means/skeleton/contracts/generated.md#契約の両端のコードが分かれるときは契約から生成する)（means/skeleton/contracts/generated.md）
  - [contracts と各層は、その層の契機があるときだけ置く](../../means/skeleton/contracts/layout.md#contracts-と各層はその層の契機があるときだけ置く)（means/skeleton/contracts/layout.md）
  - [更新と参照の use-case を分け、書き込みの判断はコミットの範囲にある正本か同じコミットで更新する導出データだけを読む](../../means/skeleton/core/application.md#更新と参照の-use-case-を分け書き込みの判断はコミットの範囲にある正本か同じコミットで更新する導出データだけを読む)（means/skeleton/core/application.md）
  - [集約は業務の不変条件を持つコンテキストに置き、同じ不変条件の検証が use-case に重複したら集約へ移す](../../means/skeleton/core/domain.md#集約は業務の不変条件を持つコンテキストに置き同じ不変条件の検証が-use-case-に重複したら集約へ移す)（means/skeleton/core/domain.md）
  - [ドメインイベントは遷移の結果の値にとどめ、保持と配送は application と infrastructure に置く](../../means/skeleton/core/domain.md#ドメインイベントは遷移の結果の値にとどめ保持と配送は-application-と-infrastructure-に置く)（means/skeleton/core/domain.md）
  - [core の層は要るものだけ置き、コンテキストが二つ以上になったらコンテキストごとに分けて composition を足す](../../means/skeleton/core/layout.md#core-の層は要るものだけ置きコンテキストが二つ以上になったらコンテキストごとに分けて-composition-を足す)（means/skeleton/core/layout.md）
  - [ディレクトリは前提が成り立つものだけ置く](../../means/skeleton/deploy/layout.md#ディレクトリは前提が成り立つものだけ置く)（means/skeleton/deploy/layout.md）
  - [host が core を使う形は、remote、プロセス内、埋め込みの surface の同梱の三つから選ぶ](../../means/skeleton/runtimes/README.md#host-が-core-を使う形はremoteプロセス内埋め込みの-surface-の同梱の三つから選ぶ)（means/skeleton/runtimes/README.md）
  - [web は core を remote で使い、ブラウザの中で動かす要件があるときだけプロセス内の形を使う](../../means/skeleton/runtimes/README.md#web-は-core-を-remote-で使いブラウザの中で動かす要件があるときだけプロセス内の形を使う)（means/skeleton/runtimes/README.md）
  - [viewer を共有し、ローカルの core は同じプロセスに組み込む](../../means/skeleton/runtimes/mobile/layout.md#viewer-を共有しローカルの-core-は同じプロセスに組み込む)（means/skeleton/runtimes/mobile/layout.md）
  - [所有者だけが使う extension は、host が認めるローカルの読み込みで導入し、そのために権限を広げない](../../means/skeleton/surfaces/extension/layout.md#所有者だけが使う-extension-はhost-が認めるローカルの読み込みで導入しそのために権限を広げない)（means/skeleton/surfaces/extension/layout.md）
  - [画面の種類ごとのエンドポイントは、必要な応答の形か認証フローが種類ごとに違うときだけ分け、業務ルールを持たせない](../../means/skeleton/surfaces/server/layout.md#画面の種類ごとのエンドポイントは必要な応答の形か認証フローが種類ごとに違うときだけ分け業務ルールを持たせない)（means/skeleton/surfaces/server/layout.md）
  - [viewer は app、pages、widgets、features、entities、shared の層に分け、参照を下へだけ向ける](../../means/skeleton/surfaces/viewer/layout.md#viewer-は-apppageswidgetsfeaturesentitiesshared-の層に分け参照を下へだけ向ける)（means/skeleton/surfaces/viewer/layout.md）
  - [viewer はクライアントで描画し、初回の表示か検索インデックスが要件になったときだけサーバーで描画する](../../means/skeleton/surfaces/viewer/layout.md#viewer-はクライアントで描画し初回の表示か検索インデックスが要件になったときだけサーバーで描画する)（means/skeleton/surfaces/viewer/layout.md）
  - [バックグラウンド処理は、リクエスト処理と計算資源か停止を分けたいときだけ worker のプロセスに分ける](../../means/skeleton/surfaces/worker/layout.md#バックグラウンド処理はリクエスト処理と計算資源か停止を分けたいときだけ-worker-のプロセスに分ける)（means/skeleton/surfaces/worker/layout.md）
- [reuse-before-new](./reuse-before-new.md)
  - [deploy の実行基盤への委譲は、systemd のユニットの設定で宣言する](../../means/nixos.md#deploy-の実行基盤への委譲はsystemd-のユニットの設定で宣言する)（means/nixos.md）
  - [定時起動は systemd のタイマーで宣言し、一度だけの実行は予定時刻から導いたキーで守る](../../means/nixos.md#定時起動は-systemd-のタイマーで宣言し一度だけの実行は予定時刻から導いたキーで守る)（means/nixos.md）
  - [自作する、業務を知らない技術契約は libs/\<mechanism\> に置き、使う側が直接依存する](../../means/skeleton/README.md#自作する業務を知らない技術契約は-libsmechanism-に置き使う側が直接依存する)（means/skeleton/README.md）
  - [集約は業務の不変条件を持つコンテキストに置き、同じ不変条件の検証が use-case に重複したら集約へ移す](../../means/skeleton/core/domain.md#集約は業務の不変条件を持つコンテキストに置き同じ不変条件の検証が-use-case-に重複したら集約へ移す)（means/skeleton/core/domain.md）
  - [同じ能力を提供する外部の連携先は、同じ port の別の adapter として置く](../../means/skeleton/core/infrastructure.md#同じ能力を提供する外部の連携先は同じ-port-の別の-adapter-として置く)（means/skeleton/core/infrastructure.md）
  - [サービスの起動、監督、再起動、計算資源の制限、定時の起動は実行基盤の宣言に置き、アプリケーションに再実装しない](../../means/skeleton/deploy/layout.md#サービスの起動監督再起動計算資源の制限定時の起動は実行基盤の宣言に置きアプリケーションに再実装しない)（means/skeleton/deploy/layout.md）
  - [自作すると決めた技術契約を、機構ごとのフォルダに要る層だけで置く](../../means/skeleton/libs/layout.md#自作すると決めた技術契約を機構ごとのフォルダに要る層だけで置く)（means/skeleton/libs/layout.md）
- [simplicity-by-default](./simplicity-by-default.md)
  - [バイトストリーム上の protocol は、メッセージの境界をフレームで表し、部分的な読み書きを繰り返す](../../means/byte-stream.md#バイトストリーム上の-protocol-はメッセージの境界をフレームで表し部分的な読み書きを繰り返す)（means/byte-stream.md）
  - [構造化データは JSON、ファイル本体はそのファイル形式のメディアタイプで表す](../../means/http.md#構造化データは-jsonファイル本体はそのファイル形式のメディアタイプで表す)（means/http.md）
  - [ヘッダーは標準のものを先に使い、独自のヘッダーは接頭辞なしの構造化した値にする](../../means/http.md#ヘッダーは標準のものを先に使い独自のヘッダーは接頭辞なしの構造化した値にする)（means/http.md）
  - [通信はリクエストとレスポンスの往復で行い、サーバーからの配信が必要なときだけ SSE か WebSocket を使う](../../means/http.md#通信はリクエストとレスポンスの往復で行いサーバーからの配信が必要なときだけ-sse-か-websocket-を使う)（means/http.md）
  - [実装単位の役割と接続の要件で言語を選ぶ](../../means/languages.md#実装単位の役割と接続の要件で言語を選ぶ)（means/languages.md）
  - [モデルの学習に Python が要っても、交換形式のランタイムで推論が足りるなら、推論は製品の言語で行う](../../means/languages.md#モデルの学習に-python-が要っても交換形式のランタイムで推論が足りるなら推論は製品の言語で行う)（means/languages.md）
  - [一つのエントリポイントと一つの core から始め、一つのパッケージで足りる間はモジュールで分ける](../../means/skeleton/README.md#一つのエントリポイントと一つの-core-から始め一つのパッケージで足りる間はモジュールで分ける)（means/skeleton/README.md）
  - [contracts と各層は、その層の契機があるときだけ置く](../../means/skeleton/contracts/layout.md#contracts-と各層はその層の契機があるときだけ置く)（means/skeleton/contracts/layout.md）

<!-- generated:end -->
