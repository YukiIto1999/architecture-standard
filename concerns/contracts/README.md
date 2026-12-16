# contracts

contracts は、外部の利用者との契約をどう表し、どこから導くかを決める規範のグループである。
契約の型は業務モデルの型と別に用意して境界で変換する。契約の両端のコードは一つの正本から導く。格納と転送の表現は、値の範囲、精度、不在、バリアントを黙って狭めない。

契約を変えるときに何を保つかは [compatibility](../compatibility/README.md)、API におけるエラーとページの意味は [apis](../apis/README.md)、イベントの契約は [messaging](../messaging/README.md) が扱う。
HTTP での実現は [means/skeleton/contracts/http](../../means/skeleton/contracts/http.md) が扱う。

- 対象: 外部と結ぶ契約の表し方と出所
- 前提: `外部の利用者: いる` か `呼び出し元: 別プロセスか別マシン`

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [外部の利用者との契約の型は業務モデルの型と別に用意し、境界で変換する](./contract-model-separation.md) | 既定 | `外部の利用者: いる`。 |
| [契約の両端のコードは一つの契約の正本から導き、導いた結果を手で補わない](./single-contract-source.md) | 既定 | 契約の両端のコードが別の言語か別のデプロイに分かれる。 |

### 手段

- [contract-model-separation](./contract-model-separation.md)
  - [生成した契約の型と通信処理を手書きの型で補わず、そのまま使う](../../means/csharp/translation.md#生成した契約の型と通信処理を手書きの型で補わずそのまま使う)（means/csharp/translation.md）
  - [core は生成したクレートを参照せず、生成 DTO と application の入出力を contracts/adapters のマッパーで変換する](../../means/rust/translation.md#core-は生成したクレートを参照せず生成-dto-と-application-の入出力を-contractsadapters-のマッパーで変換する)（means/rust/translation.md）
  - [外部の利用者と交わす契約は contracts に置き、両端のコードが分かれるなら生成物も contracts に置く](../../means/skeleton/README.md#外部の利用者と交わす契約は-contracts-に置き両端のコードが分かれるなら生成物も-contracts-に置く)（means/skeleton/README.md）
  - [マッピングは adapter が手書きで実装し、業務の不変条件は domain の検証付きコンストラクターに通す](../../means/skeleton/contracts/adapters.md#マッピングは-adapter-が手書きで実装し業務の不変条件は-domain-の検証付きコンストラクターに通す)（means/skeleton/contracts/adapters.md）
  - [core と contracts は公開 application のエントリポイントでだけつなぎ、マッピングは adapters に置く](../../means/skeleton/contracts/layout.md#core-と-contracts-は公開-application-のエントリポイントでだけつなぎマッピングは-adapters-に置く)（means/skeleton/contracts/layout.md）
  - [公開する入力の型を構築するときは受け取った項目を domain の検証付きコンストラクターに通し、保護を適用する位置を公開エントリポイントに設ける](../../means/skeleton/core/application.md#公開する入力の型を構築するときは受け取った項目を-domain-の検証付きコンストラクターに通し保護を適用する位置を公開エントリポイントに設ける)（means/skeleton/core/application.md）
  - [生成した契約の型は adapter で業務の型へマッピングし、業務の保証は業務側の構築で検証する](../../means/typescript/translation.md#生成した契約の型は-adapter-で業務の型へマッピングし業務の保証は業務側の構築で検証する)（means/typescript/translation.md）
- [single-contract-source](./single-contract-source.md)
  - [生成した契約の型と通信処理を手書きの型で補わず、そのまま使う](../../means/csharp/translation.md#生成した契約の型と通信処理を手書きの型で補わずそのまま使う)（means/csharp/translation.md）
  - [モデルの学習と推論で言語を分けるなら、モデルと前処理と後処理を一つのバージョン付きパッケージにして受け渡す](../../means/languages.md#モデルの学習と推論で言語を分けるならモデルと前処理と後処理を一つのバージョン付きパッケージにして受け渡す)（means/languages.md）
  - [公開契約の型、codec、接続は contract-generator が生成したクレートを使い、手書きで補わない](../../means/rust/translation.md#公開契約の型codec接続は-contract-generator-が生成したクレートを使い手書きで補わない)（means/rust/translation.md）
  - [契約の HTTP 表現は生成した提供側の接続に任せ、surface 固有の表現だけを surface の型への From で変換する](../../means/rust/translation.md#契約の-http-表現は生成した提供側の接続に任せsurface-固有の表現だけを-surface-の型への-from-で変換する)（means/rust/translation.md）
  - [外部の利用者と交わす契約は contracts に置き、両端のコードが分かれるなら生成物も contracts に置く](../../means/skeleton/README.md#外部の利用者と交わす契約は-contracts-に置き両端のコードが分かれるなら生成物も-contracts-に置く)（means/skeleton/README.md）
  - [契約の両端のコードが分かれるときは契約から生成する](../../means/skeleton/contracts/generated.md#契約の両端のコードが分かれるときは契約から生成する)（means/skeleton/contracts/generated.md）
  - [契約の形は canonical と binding だけで保守し、generated は再生成だけで作る](../../means/skeleton/contracts/generated.md#契約の形は-canonical-と-binding-だけで保守しgenerated-は再生成だけで作る)（means/skeleton/contracts/generated.md）
  - [契約の意味は canonical だけに書き、binding は媒体への対応だけを定める](../../means/skeleton/contracts/layout.md#契約の意味は-canonical-だけに書きbinding-は媒体への対応だけを定める)（means/skeleton/contracts/layout.md）
  - [WebView と host のあいだの IPC は contracts/protocol に置き、host の技術的な操作は adapters に置く](../../means/skeleton/runtimes/desktop/layout.md#webview-と-host-のあいだの-ipc-は-contractsprotocol-に置きhost-の技術的な操作は-adapters-に置く)（means/skeleton/runtimes/desktop/layout.md）
  - [公開契約は生成した型と codec で扱い、手書きでコピーしない](../../means/typescript/translation.md#公開契約は生成した型と-codec-で扱い手書きでコピーしない)（means/typescript/translation.md）

<!-- generated:end -->
