# contracts

contracts は、外部の利用者との契約をどう表し、どこから導くかを決める規範のグループである。
契約の型は業務モデルの型と別に用意して境界で変換する。契約の両端のコードは一つの正本から導く。格納と転送の表現は、値の範囲、精度、不在、バリアントを黙って狭めない。

契約を変えるときに何を保つかは [compatibility](../compatibility/README.md)、API におけるエラーとページの意味は [apis](../apis/README.md)、イベントの契約は [messaging](../messaging/README.md) が扱う。
HTTP での実現は [structure/contracts/http](../../structure/contracts/http.md) が扱う。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [契約と保存の表現は、値の範囲、精度、不在、バリアントを業務の値のまま保ち、黙って狭めない](./unambiguous-values.md) | 必須 | `外部の利用者: いる` か `永続データ: 作り直せない`。 |
| [外部の利用者との契約の型は業務モデルの型と別に用意し、境界で変換する](./contract-model-separation.md) | 既定 | `外部の利用者: いる`。 |
| [業務の意味のモデルと、格納や転送の表現を分ける](./logical-physical-separation.md) | 既定 | 物理的な表現が業務の意味と異なるか、意味と独立して変わる場合（インデックス、パーティション分割、非正規化、バージョンの異なるエンコーディング）。 |
| [契約の両端のコードは一つの契約の正本から導き、導いた結果を手で補わない](./single-contract-source.md) | 既定 | 契約の両端のコードが別の言語か別のデプロイに分かれる。 |

### 手段

- [unambiguous-values](./unambiguous-values.md)
  - [値の範囲、精度、バリアントを、IDL のスカラー、制約、判別付き直和型で書く](../../structure/contracts/canonical.md#値の範囲精度バリアントをidl-のスカラー制約判別付き直和型で書く)（structure/contracts/canonical.md）
  - [項目を省略できるか（必須か省略可能か）と、値に `null` を許すか（Nullable と NonNullable）を別の軸で指定する](../../structure/contracts/canonical.md#項目を省略できるか必須か省略可能かと値に-null-を許すかnullable-と-nonnullableを別の軸で指定する)（structure/contracts/canonical.md）
  - [操作のすべての結果を、ステータスコード、メディアタイプ、判別子で一意に識別できる応答へマッピングする](../../structure/contracts/http.md#操作のすべての結果をステータスコードメディアタイプ判別子で一意に識別できる応答へマッピングする)（structure/contracts/http.md）
  - [操作のすべての結果を、識別情報で一意に復元できる要求と応答へマッピングする](../../structure/contracts/protocol.md#操作のすべての結果を識別情報で一意に復元できる要求と応答へマッピングする)（structure/contracts/protocol.md）
- [contract-model-separation](./contract-model-separation.md)
  - [生成した契約の型と通信処理を手書きの型で補わず、そのまま使う](../../languages/csharp/translation.md#生成した契約の型と通信処理を手書きの型で補わずそのまま使う)（languages/csharp/translation.md）
  - [core は生成したクレートを参照せず、生成 DTO と application の入出力を contracts/adapters のマッパーで変換する](../../languages/rust/translation.md#core-は生成したクレートを参照せず生成-dto-と-application-の入出力を-contractsadapters-のマッパーで変換する)（languages/rust/translation.md）
  - [生成した契約の型は adapter で業務の型へマッピングし、業務の保証は業務側の構築で検証する](../../languages/typescript/translation.md#生成した契約の型は-adapter-で業務の型へマッピングし業務の保証は業務側の構築で検証する)（languages/typescript/translation.md）
  - [マッピングは adapter が手書きで実装し、業務の不変条件は domain の検証付きコンストラクターに通す](../../structure/contracts/adapters.md#マッピングは-adapter-が手書きで実装し業務の不変条件は-domain-の検証付きコンストラクターに通す)（structure/contracts/adapters.md）
  - [core と contracts は公開 application のエントリポイントでだけつなぎ、マッピングは adapters に置く](../../structure/contracts/layout.md#core-と-contracts-は公開-application-のエントリポイントでだけつなぎマッピングは-adapters-に置く)（structure/contracts/layout.md）
  - [公開する入力の型を構築するときは受け取った項目を domain の検証付きコンストラクターに通し、保護を適用する位置を公開エントリポイントに設ける](../../structure/core/application.md#公開する入力の型を構築するときは受け取った項目を-domain-の検証付きコンストラクターに通し保護を適用する位置を公開エントリポイントに設ける)（structure/core/application.md）
  - [外部の利用者と交わす契約は contracts に置き、両端のコードが分かれるなら生成物も contracts に置く](../../structure/skeleton.md#外部の利用者と交わす契約は-contracts-に置き両端のコードが分かれるなら生成物も-contracts-に置く)（structure/skeleton.md）
- [logical-physical-separation](./logical-physical-separation.md)
  - [構造化データは JSON、ファイル本体はそのファイル形式のメディアタイプで表す](../../structure/contracts/http.md#構造化データは-jsonファイル本体はそのファイル形式のメディアタイプで表す)（structure/contracts/http.md）
  - [ネイティブの ABI では、生成した codec のペイロードを渡し、両端のスタブを同じ定義から生成する](../../structure/contracts/protocol.md#ネイティブの-abi-では生成した-codec-のペイロードを渡し両端のスタブを同じ定義から生成する)（structure/contracts/protocol.md）
  - [domain は値と純粋な関数だけで書き、レコード、wire の型、公開契約の型を参照しない](../../structure/core/domain.md#domain-は値と純粋な関数だけで書きレコードwire-の型公開契約の型を参照しない)（structure/core/domain.md）
  - [ストアはレコードの型と domain との間のマッピングを担い、use-case が制御するコミットの中で書き込む](../../structure/core/infrastructure.md#ストアはレコードの型と-domain-との間のマッピングを担いuse-case-が制御するコミットの中で書き込む)（structure/core/infrastructure.md）
- [single-contract-source](./single-contract-source.md)
  - [生成した契約の型と通信処理を手書きの型で補わず、そのまま使う](../../languages/csharp/translation.md#生成した契約の型と通信処理を手書きの型で補わずそのまま使う)（languages/csharp/translation.md）
  - [公開契約の型、codec、接続は contract-generator が生成したクレートを使い、手書きで補わない](../../languages/rust/translation.md#公開契約の型codec接続は-contract-generator-が生成したクレートを使い手書きで補わない)（languages/rust/translation.md）
  - [契約の HTTP 表現は生成した提供側の接続に任せ、surface 固有の表現だけを surface の型への From で変換する](../../languages/rust/translation.md#契約の-http-表現は生成した提供側の接続に任せsurface-固有の表現だけを-surface-の型への-from-で変換する)（languages/rust/translation.md）
  - [モデルの学習と推論で言語を分けるなら、モデルと前処理と後処理を一つのバージョン付きパッケージにして受け渡す](../../languages/selection.md#モデルの学習と推論で言語を分けるならモデルと前処理と後処理を一つのバージョン付きパッケージにして受け渡す)（languages/selection.md）
  - [公開契約は生成した型と codec で扱い、手書きでコピーしない](../../languages/typescript/translation.md#公開契約は生成した型と-codec-で扱い手書きでコピーしない)（languages/typescript/translation.md）
  - [契約の両端のコードが分かれるときは契約から生成する](../../structure/contracts/generated.md#契約の両端のコードが分かれるときは契約から生成する)（structure/contracts/generated.md）
  - [契約の形は canonical と binding だけで保守し、generated は再生成だけで作る](../../structure/contracts/generated.md#契約の形は-canonical-と-binding-だけで保守しgenerated-は再生成だけで作る)（structure/contracts/generated.md）
  - [契約の意味は canonical だけに書き、binding は媒体への対応だけを定める](../../structure/contracts/layout.md#契約の意味は-canonical-だけに書きbinding-は媒体への対応だけを定める)（structure/contracts/layout.md）
  - [WebView と host のあいだの IPC は contracts/protocol に置き、host の技術的な操作は adapters に置く](../../structure/runtimes/desktop/layout.md#webview-と-host-のあいだの-ipc-は-contractsprotocol-に置きhost-の技術的な操作は-adapters-に置く)（structure/runtimes/desktop/layout.md）
  - [外部の利用者と交わす契約は contracts に置き、両端のコードが分かれるなら生成物も contracts に置く](../../structure/skeleton.md#外部の利用者と交わす契約は-contracts-に置き両端のコードが分かれるなら生成物も-contracts-に置く)（structure/skeleton.md）

<!-- generated:end -->
