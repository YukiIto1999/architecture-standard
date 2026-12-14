# contracts

contracts は、外の利用側との契約をどう表し、どこから導くかを決める規範の群である。
契約の型は業務モデルの型と別に持って境界で写し、契約の両端のコードは一つの正本から導き、格納と転送の表現は値の範囲、精度、不在、変種を黙って狭めない。

契約を変えるときに何を保つかは [compatibility](../compatibility/README.md)、呼び出しの面での誤りと頁の意味は [apis](../apis/README.md)、event の契約は [messaging](../messaging/README.md) が持つ。
HTTP での実現は [structure/contracts/http](../../structure/contracts/http.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [契約と保存の表現は、値の範囲、精度、不在、変種を業務の値のまま保ち、黙って狭めない](./unambiguous-values.md) | 必須 | `外の利用側: いる` か `永続データ: 作り直せない`。 |
| [外の利用側との契約の型は業務モデルの型と別に持ち、境界で写す](./contract-model-separation.md) | 既定 | `外の利用側: いる`。 |
| [業務の意味のモデルと、格納や転送の表現を分ける](./logical-physical-separation.md) | 既定 | 物理の表現が業務の意味と異なるか、意味と独立して変わる場合（索引、分割、非正規化、版の異なる符号化）。 |
| [契約の両端のコードは一つの契約の正本から導き、導いた結果を手で補わない](./single-contract-source.md) | 既定 | 契約の両端のコードが別の言語か別の配備に分かれる。 |

### 手段

- [unambiguous-values](./unambiguous-values.md)
  - [値の範囲、精度、変種を、契約記述言語の scalar、制約、判別付き直和で書く](../../structure/contracts/canonical.md#値の範囲精度変種を契約記述言語の-scalar制約判別付き直和で書く)（structure/contracts/canonical.md）
  - [項目を省略できるか（required と optional）と、値に null を許すか（Nullable と NonNullable）を別の軸で指定する](../../structure/contracts/canonical.md#項目を省略できるかrequired-と-optionalと値に-null-を許すかnullable-と-nonnullableを別の軸で指定する)（structure/contracts/canonical.md）
  - [操作のすべての結果を、status、media type、判別子で一意に識別できる応答へ写す](../../structure/contracts/http.md#操作のすべての結果をstatusmedia-type判別子で一意に識別できる応答へ写す)（structure/contracts/http.md）
  - [操作のすべての結果を、識別情報で一意に復元できる要求と応答へ写す](../../structure/contracts/protocol.md#操作のすべての結果を識別情報で一意に復元できる要求と応答へ写す)（structure/contracts/protocol.md）
- [contract-model-separation](./contract-model-separation.md)
  - [生成した契約の型と通信処理を手書きの型で補わず、そのまま使う](../../languages/csharp/translation.md#生成した契約の型と通信処理を手書きの型で補わずそのまま使う)（languages/csharp/translation.md）
  - [core は生成した crate を参照せず、生成 DTO と application の入出力を contracts/adapters の mapper で写す](../../languages/rust/translation.md#core-は生成した-crate-を参照せず生成-dto-と-application-の入出力を-contractsadapters-の-mapper-で写す)（languages/rust/translation.md）
  - [生成した契約の型は adapter で業務の型へ写し、業務の保証は業務側の構築で検証する](../../languages/typescript/translation.md#生成した契約の型は-adapter-で業務の型へ写し業務の保証は業務側の構築で検証する)（languages/typescript/translation.md）
  - [写像は adapter が手書きで持ち、業務の不変条件は domain の検証付き constructor に通す](../../structure/contracts/adapters.md#写像は-adapter-が手書きで持ち業務の不変条件は-domain-の検証付き-constructor-に通す)（structure/contracts/adapters.md）
  - [core と contracts は公開 application の入口でだけつなぎ、写像は adapters に置く](../../structure/contracts/layout.md#core-と-contracts-は公開-application-の入口でだけつなぎ写像は-adapters-に置く)（structure/contracts/layout.md）
  - [公開入力の構築は受け取った項目を domain の検証付きの constructor へ通し、保護の適用点を公開入口に持つ](../../structure/core/application.md#公開入力の構築は受け取った項目を-domain-の検証付きの-constructor-へ通し保護の適用点を公開入口に持つ)（structure/core/application.md）
  - [外の利用側と交わす契約は contracts に置き、両端のコードが分かれるなら生成物も contracts に置く](../../structure/skeleton.md#外の利用側と交わす契約は-contracts-に置き両端のコードが分かれるなら生成物も-contracts-に置く)（structure/skeleton.md）
- [logical-physical-separation](./logical-physical-separation.md)
  - [構造化データは JSON、ファイル本体はそのファイル形式の media type で表す](../../structure/contracts/http.md#構造化データは-jsonファイル本体はそのファイル形式の-media-type-で表す)（structure/contracts/http.md）
  - [native の ABI では、生成した codec の payload を渡し、両端の stub を同じ定義から生成する](../../structure/contracts/protocol.md#native-の-abi-では生成した-codec-の-payload-を渡し両端の-stub-を同じ定義から生成する)（structure/contracts/protocol.md）
  - [domain は値と純粋な関数だけで書き、record、wire の型、公開契約の型を参照しない](../../structure/core/domain.md#domain-は値と純粋な関数だけで書きrecordwire-の型公開契約の型を参照しない)（structure/core/domain.md）
  - [store は record の型と domain との写像を持ち、use-case が制御するコミットの中で書く](../../structure/core/infrastructure.md#store-は-record-の型と-domain-との写像を持ちuse-case-が制御するコミットの中で書く)（structure/core/infrastructure.md）
- [single-contract-source](./single-contract-source.md)
  - [生成した契約の型と通信処理を手書きの型で補わず、そのまま使う](../../languages/csharp/translation.md#生成した契約の型と通信処理を手書きの型で補わずそのまま使う)（languages/csharp/translation.md）
  - [公開契約の型、codec、接続は contract-generator が生成した crate を使い、手書きで補わない](../../languages/rust/translation.md#公開契約の型codec接続は-contract-generator-が生成した-crate-を使い手書きで補わない)（languages/rust/translation.md）
  - [契約の HTTP 表現は生成した提供側の接続に任せ、surface 固有の表現だけを surface の型への From で写す](../../languages/rust/translation.md#契約の-http-表現は生成した提供側の接続に任せsurface-固有の表現だけを-surface-の型への-from-で写す)（languages/rust/translation.md）
  - [model の学習と推論で言語を分けるなら、model と前処理と後処理を一つの版の包みにして受け渡す](../../languages/selection.md#model-の学習と推論で言語を分けるならmodel-と前処理と後処理を一つの版の包みにして受け渡す)（languages/selection.md）
  - [公開契約は生成した型と codec で扱い、手書きで写さない](../../languages/typescript/translation.md#公開契約は生成した型と-codec-で扱い手書きで写さない)（languages/typescript/translation.md）
  - [契約の両端のコードが分かれるときは契約から生成する](../../structure/contracts/generated.md#契約の両端のコードが分かれるときは契約から生成する)（structure/contracts/generated.md）
  - [契約の形は canonical と binding だけで保守し、generated は再生成だけで作る](../../structure/contracts/generated.md#契約の形は-canonical-と-binding-だけで保守しgenerated-は再生成だけで作る)（structure/contracts/generated.md）
  - [契約の意味は canonical だけに書き、binding は媒体への対応だけを持つ](../../structure/contracts/layout.md#契約の意味は-canonical-だけに書きbinding-は媒体への対応だけを持つ)（structure/contracts/layout.md）
  - [webview と host のあいだの IPC は contracts/protocol に置き、host の技術操作は adapters に置く](../../structure/runtimes/desktop/layout.md#webview-と-host-のあいだの-ipc-は-contractsprotocol-に置きhost-の技術操作は-adapters-に置く)（structure/runtimes/desktop/layout.md）
  - [外の利用側と交わす契約は contracts に置き、両端のコードが分かれるなら生成物も contracts に置く](../../structure/skeleton.md#外の利用側と交わす契約は-contracts-に置き両端のコードが分かれるなら生成物も-contracts-に置く)（structure/skeleton.md）

<!-- generated:end -->
