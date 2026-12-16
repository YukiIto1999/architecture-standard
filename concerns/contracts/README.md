# contracts

contracts が守るのは、契約、保存した形、残っているメッセージを読み書きする両端が同じ形と意味を扱い、形を変えた後も、依存する利用者が呼び出し、読み、同じ意味に受け取れることである。これが壊れると、片方の端だけが変わって両端が食い違い、どちらが契約かを後から決められなくなる。古い形に依存する利用者が黙って壊れ、保存したデータと未処理のメッセージが読めなくなる。業務モデルを変えるたびに契約が黙って変わり、契約を保つために業務モデルが歪む。逆に、名指しできる利用者のいない互換の仕組みを作ると、それが後の変更の前提になって消せなくなる。
最適化するのは、業務モデルを契約から独立に変えられ、契約の両端のコードを一つの正本から機械的に導け、実在する利用者がいる形だけを保ってそれ以外の形はその場で変えられることである。利用者がいる形の変更は、配布の前に機械で見つけ、利用者が移行できる期間と経路を示してから古い形をやめる。

- 対象: 契約、保存形式、メッセージの形をどう表し、両端のコードをどこから導き、形を変えるときに誰のために何を保ち、いつ古い形をやめるか（変更の刻み方は change、値の範囲と精度と不在の表し方は types、契約の上で操作の意味と限界をどう示すかは apis、イベントの配送と消費は messaging、保存したデータのスキーマと置き場の移し方は migration）
- 前提: 常に

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| イベントと永続化したジョブの形を、新旧が並行して届く間にどう変えるか。 | [イベントと永続化したジョブの形は、新旧が並行して届く間もコンシューマーを壊さずに変える](./event-contract-versioning.md) | 必須 | 常に |
| 実在する利用者が依存する形を、どう変えるか。 | [実在する利用者が依存する形は、互換を保つか、利用者を移行してから変える](./keep-contracts-for-real-consumers.md) | 必須 | 常に |
| 公開した契約、バージョン、機能を止めるとき、利用者へ何を示し、何を用意するか。 | [公開した契約、バージョン、機能を止めるときは、止める日と移行先を、利用者が読む案内と機械が読むマーカーの両方に載せ、移行の手順を止める側が用意する](./announced-retirement.md) | 既定 | `外部の利用者: いる` |
| 契約の互換性を壊す変更を、いつ、何で見つけるか。 | [契約の互換性を壊す変更は、配布する前に機械の照合で見つける](./check-contract-changes.md) | 既定 | 常に |
| 作ると決めた互換の仕組みを、どこに置くか。 | [互換性の処理は契約の境界に閉じ込め、正本のモデルは現在の意味だけで保つ](./compatibility-isolation.md) | 既定 | 常に |
| 古い形を受け入れ続ける互換の仕組みを、誰のために作り、いつ撤去するか。 | [互換の仕組みは特定できる実在の利用者のためにだけ作り、その利用者がいなくなることを撤去の条件にする](./compatibility-only-for-real-consumers.md) | 既定 | 常に |
| 外部の利用者が依存する契約の型を、業務モデルの型とどう分けるか。 | [外部の利用者との契約の型は業務モデルの型と別に用意し、境界で変換する](./contract-model-separation.md) | 既定 | `外部の利用者: いる` |
| 契約の両端のコードを、何から導くか。 | [契約の両端のコードは一つの契約の正本から導き、導いた結果を手で補わない](./single-contract-source.md) | 既定 | 常に |
| 別々にデプロイする相手から受けた本文の未知の項目を、どう扱うか。 | [別々にデプロイする相手から受けた本文の未知の項目は、拒まずに無視し、無視したことを記録する](./unknown-fields-ignored-and-recorded.md) | 既定 | 常に |

### 手段

- [event-contract-versioning](./event-contract-versioning.md)
  - [予約と内部のジョブを積むローカルキューは永続化し、旧バージョンのメッセージがストアに残る間は旧バージョンを読む](../../means/csharp/publication.md#予約と内部のジョブを積むローカルキューは永続化し旧バージョンのメッセージがストアに残る間は旧バージョンを読む)（means/csharp/publication.md）
  - [契約に無い項目は `deny_unknown_fields` で拒まず、受けて記録する](../../means/rust/translation.md#契約に無い項目は-deny_unknown_fields-で拒まず受けて記録する)（means/rust/translation.md）
- [keep-contracts-for-real-consumers](./keep-contracts-for-real-consumers.md)
  - [機械向けの結果は標準出力にだけ、契約にした形で出す](../../means/cli.md#機械向けの結果は標準出力にだけ契約にした形で出す)（means/cli.md）
  - [契約に無い項目は `deny_unknown_fields` で拒まず、受けて記録する](../../means/rust/translation.md#契約に無い項目は-deny_unknown_fields-で拒まず受けて記録する)（means/rust/translation.md）
  - [公開した契約は追加で進化させ、破壊的な変更はバージョンを分けて期限を決めて移行する](../../means/skeleton/contracts/canonical.md#公開した契約は追加で進化させ破壊的な変更はバージョンを分けて期限を決めて移行する)（means/skeleton/contracts/canonical.md）
  - [シェルと同梱するバックエンドは、一つの配布と更新の単位にする](../../means/skeleton/runtimes/desktop/layout.md#シェルと同梱するバックエンドは一つの配布と更新の単位にする)（means/skeleton/runtimes/desktop/layout.md）
  - [機械向けの出力の型を公開契約として定義する](../../means/skeleton/surfaces/console/layout.md#機械向けの出力の型を公開契約として定義する)（means/skeleton/surfaces/console/layout.md）
- [announced-retirement](./announced-retirement.md)
  - [破壊的なバージョンはパスの先頭のメジャーバージョンで分け、止める経路は廃止のヘッダーで知らせる](../../means/http.md#破壊的なバージョンはパスの先頭のメジャーバージョンで分け止める経路は廃止のヘッダーで知らせる)（means/http.md）
- [check-contract-changes](./check-contract-changes.md)
  - [配布するパッケージは、前回公開したバージョンをベースラインにしたパッケージの検証と、診断 ID のリリース追跡を `dotnet pack` で通す](../../means/csharp/publication.md#配布するパッケージは前回公開したバージョンをベースラインにしたパッケージの検証と診断-id-のリリース追跡を-dotnet-pack-で通す)（means/csharp/publication.md）
  - [依存する外部の API の応答の Deprecation と Sunset のヘッダーを記録し、届いたら知らせる](../../means/http.md#依存する外部の-api-の応答の-deprecation-と-sunset-のヘッダーを記録し届いたら知らせる)（means/http.md）
  - [配るクレートは、前回公開したバージョンとの公開 API の差を cargo-semver-checks で確かめてからバージョンを決める](../../means/rust/publication.md#配るクレートは前回公開したバージョンとの公開-api-の差を-cargo-semver-checks-で確かめてからバージョンを決める)（means/rust/publication.md）
  - [公開した契約は追加で進化させ、破壊的な変更はバージョンを分けて期限を決めて移行する](../../means/skeleton/contracts/canonical.md#公開した契約は追加で進化させ破壊的な変更はバージョンを分けて期限を決めて移行する)（means/skeleton/contracts/canonical.md）
- [compatibility-only-for-real-consumers](./compatibility-only-for-real-consumers.md)
  - [破壊的なバージョンはパスの先頭のメジャーバージョンで分け、止める経路は廃止のヘッダーで知らせる](../../means/http.md#破壊的なバージョンはパスの先頭のメジャーバージョンで分け止める経路は廃止のヘッダーで知らせる)（means/http.md）
- [contract-model-separation](./contract-model-separation.md)
  - [core は生成したクレートを参照せず、生成 DTO と application の入出力を contracts/adapters のマッパーで変換する](../../means/rust/translation.md#core-は生成したクレートを参照せず生成-dto-と-application-の入出力を-contractsadapters-のマッパーで変換する)（means/rust/translation.md）
  - [外部の利用者と交わす契約は contracts に置き、両端のコードが分かれるなら生成物も contracts に置く](../../means/skeleton/README.md#外部の利用者と交わす契約は-contracts-に置き両端のコードが分かれるなら生成物も-contracts-に置く)（means/skeleton/README.md）
  - [マッピングは adapter が手書きで実装し、業務の不変条件は domain の検証付きコンストラクターに通す](../../means/skeleton/contracts/adapters.md#マッピングは-adapter-が手書きで実装し業務の不変条件は-domain-の検証付きコンストラクターに通す)（means/skeleton/contracts/adapters.md）
  - [core と contracts は公開 application のエントリポイントでだけつなぎ、マッピングは adapters に置く](../../means/skeleton/contracts/layout.md#core-と-contracts-は公開-application-のエントリポイントでだけつなぎマッピングは-adapters-に置く)（means/skeleton/contracts/layout.md）
  - [公開する入力の型を構築するときは受け取った項目を domain の検証付きコンストラクターに通し、保護を適用する位置を公開エントリポイントに設ける](../../means/skeleton/core/application.md#公開する入力の型を構築するときは受け取った項目を-domain-の検証付きコンストラクターに通し保護を適用する位置を公開エントリポイントに設ける)（means/skeleton/core/application.md）
- [single-contract-source](./single-contract-source.md)
  - [生成した契約の型と通信処理を手書きの型で補わず、そのまま使う](../../means/csharp/translation.md#生成した契約の型と通信処理を手書きの型で補わずそのまま使う)（means/csharp/translation.md）
  - [公開契約の型、codec、接続は contract-generator が生成したクレートを使い、手書きで補わない](../../means/rust/translation.md#公開契約の型codec接続は-contract-generator-が生成したクレートを使い手書きで補わない)（means/rust/translation.md）
  - [契約の HTTP 表現は生成した提供側の接続に任せ、surface 固有の表現だけを surface の型への From で変換する](../../means/rust/translation.md#契約の-http-表現は生成した提供側の接続に任せsurface-固有の表現だけを-surface-の型への-from-で変換する)（means/rust/translation.md）
  - [Schemathesis の入力は、契約の正本から導いた OpenAPI にする](../../means/schemathesis.md#schemathesis-の入力は契約の正本から導いた-openapi-にする)（means/schemathesis.md）
  - [公開する HTTP API は、Schemathesis を検証のコマンドで走らせ、宣言に無い応答を不合格にする](../../means/schemathesis.md#公開する-http-api-はschemathesis-を検証のコマンドで走らせ宣言に無い応答を不合格にする)（means/schemathesis.md）
  - [外部の利用者と交わす契約は contracts に置き、両端のコードが分かれるなら生成物も contracts に置く](../../means/skeleton/README.md#外部の利用者と交わす契約は-contracts-に置き両端のコードが分かれるなら生成物も-contracts-に置く)（means/skeleton/README.md）
  - [契約の両端のコードが分かれるときは契約から生成する](../../means/skeleton/contracts/generated.md#契約の両端のコードが分かれるときは契約から生成する)（means/skeleton/contracts/generated.md）
  - [契約の形は canonical と binding だけで保守し、generated は再生成だけで作る](../../means/skeleton/contracts/generated.md#契約の形は-canonical-と-binding-だけで保守しgenerated-は再生成だけで作る)（means/skeleton/contracts/generated.md）
  - [契約の意味は canonical だけに書き、binding は媒体への対応だけを定める](../../means/skeleton/contracts/layout.md#契約の意味は-canonical-だけに書きbinding-は媒体への対応だけを定める)（means/skeleton/contracts/layout.md）
  - [WebView と host のあいだの IPC は contracts/protocol に置き、host の技術的な操作は adapters に置く](../../means/skeleton/runtimes/desktop/layout.md#webview-と-host-のあいだの-ipc-は-contractsprotocol-に置きhost-の技術的な操作は-adapters-に置く)（means/skeleton/runtimes/desktop/layout.md）
  - [公開契約は生成した型と codec で扱い、手書きでコピーしない](../../means/typescript/translation.md#公開契約は生成した型と-codec-で扱い手書きでコピーしない)（means/typescript/translation.md）
  - [契約の正本は TypeSpec で書き、両端の型、codec、接続を contract-generator で生成し、投影を生成の入力にしない](../../means/typespec.md#契約の正本は-typespec-で書き両端の型codec接続を-contract-generator-で生成し投影を生成の入力にしない)（means/typespec.md）
- [unknown-fields-ignored-and-recorded](./unknown-fields-ignored-and-recorded.md)
  - [別々にデプロイする相手から受ける JSON の本文は additionalProperties を false にせず、未知のメンバーの名前を記録する](../../means/json.md#別々にデプロイする相手から受ける-json-の本文は-additionalproperties-を-false-にせず未知のメンバーの名前を記録する)（means/json.md）
  - [契約に無い項目は `deny_unknown_fields` で拒まず、受けて記録する](../../means/rust/translation.md#契約に無い項目は-deny_unknown_fields-で拒まず受けて記録する)（means/rust/translation.md）

<!-- generated:end -->
