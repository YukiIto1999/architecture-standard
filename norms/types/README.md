# types

types は、業務の意味、規則、保証をどの型に持たせるかを決める規範の群である。
値は計算と比較を、区分は場合ごとに変わる判断を、集合は要素にわたる規則を担い、一つの型が複数の役割を持ってよい。
信頼境界を越える入力は、一箇所で検証済みの型へ変えてから使う。
型を足すかは各規範の前提で決まり、型の内部の形は保証でなく読みやすさと効率で決める。

外との契約の型と表現は [contracts](../contracts/README.md)、想定内の失敗の型は [failures](../failures/README.md) が持つ。
言語ごとの型の機構は [languages](../../languages/README.md) が実現する。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](./parse-at-boundary.md) | 必須 | 入力が信頼境界か契約の境界を越える。 |
| [業務の区分は直和で表し、区分で変わる判断を業務の名前を持つ操作に置く](./decisions-as-types.md) | 既定 | 業務の意味を持つ区分のうち、判断が二箇所以上で変わるか、場合が増えうるもの。 |
| [不正な状態の組み合わせを、型として構築できなくする](./illegal-states-unrepresentable.md) | 既定 | 業務上ありえない組み合わせを、フラグや任意項目で表せてしまう状態。 |
| [処理の段が得た保証を出力の型に残し、保証の変わらない段には型を作らない](./knowledge-in-types.md) | 既定 | 同じモデルの内の処理の段。 |
| [意味と規則を持つ値は、その規則を所有する型に閉じ、型の内部の形は保証で決めない](./meaning-in-types.md) | 既定 | モデルや契約の境界を越えて受け渡される値、規則（計算、比較、単位、端数）を持つ値、同じ構造で意味の違う値と取り違えうる値（単価と数量、顧客 ID と注文 ID）、不変条件が複雑で寿命が長い値。 |
| [規則を持つ集合は、その規則と業務の問いを所有する型に閉じる](./named-collection-operations.md) | 既定 | 集合が、集合全体の制約を持つか、同じ集計や絞り込みを二箇所以上で要する。 |

### 手段

- [parse-at-boundary](./parse-at-boundary.md)
  - [SQL と Record の型と nullable の対応を、データベースを起動しない照合テストで確かめる](../../languages/csharp/connection.md#sql-と-record-の型と-nullable-の対応をデータベースを起動しない照合テストで確かめる)（languages/csharp/connection.md）
  - [型の情報を失う cast を、報告の境界と変換器の allowlist で照合する](../../languages/csharp/inspection.md#型の情報を失う-cast-を報告の境界と変換器の-allowlist-で照合する)（languages/csharp/inspection.md）
  - [Wolverine の受信は durable な inbox にコミットしてから受領を返し、decode と検証を handler の業務処理より前に置く](../../languages/csharp/publication.md#wolverine-の受信は-durable-な-inbox-にコミットしてから受領を返しdecode-と検証を-handler-の業務処理より前に置く)（languages/csharp/publication.md）
  - [信頼境界の入力は生成した codec で decode し、Mapper から公開入力の Create へ写してから内側へ渡す](../../languages/csharp/translation.md#信頼境界の入力は生成した-codec-で-decode-しmapper-から公開入力の-create-へ写してから内側へ渡す)（languages/csharp/translation.md）
  - [生成器を通らない JSON の入口は、AllowDuplicateProperties を false にした設定で受ける](../../languages/csharp/translation.md#生成器を通らない-json-の入口はallowduplicateproperties-を-false-にした設定で受ける)（languages/csharp/translation.md）
  - [入力は生成 DTO か検証付きの構築を通して受け、serde の設定で必須、null、重複、文字の検査を緩めない](../../languages/rust/translation.md#入力は生成-dto-か検証付きの構築を通して受けserde-の設定で必須null重複文字の検査を緩めない)（languages/rust/translation.md）
  - [型 assertion は、種類を分けた allowlist の箇所に限る](../../languages/typescript/formation.md#型-assertion-は種類を分けた-allowlist-の箇所に限る)（languages/typescript/formation.md）
  - [Chromium の権限は操作に要るものに限り、メッセージは sender と内容の両方を検証する](../../languages/typescript/publication.md#chromium-の権限は操作に要るものに限りメッセージは-sender-と内容の両方を検証する)（languages/typescript/publication.md）
  - [VSCode の webview のメッセージは、生成した codec で検証する](../../languages/typescript/publication.md#vscode-の-webview-のメッセージは生成した-codec-で検証する)（languages/typescript/publication.md）
  - [境界の外の値は unknown で受け、生成した codec か所有するスキーマで parse してから型を与える](../../languages/typescript/translation.md#境界の外の値は-unknown-で受け生成した-codec-か所有するスキーマで-parse-してから型を与える)（languages/typescript/translation.md）
  - [JSON の本文は、標準の decode と JSON.parse を経ずに、拒否できる入口へ渡す](../../languages/typescript/translation.md#json-の本文は標準の-decode-と-jsonparse-を経ずに拒否できる入口へ渡す)（languages/typescript/translation.md）
  - [写像は adapter が手書きで持ち、業務の不変条件は domain の検証付き constructor に通す](../../structure/contracts/adapters.md#写像は-adapter-が手書きで持ち業務の不変条件は-domain-の検証付き-constructor-に通す)（structure/contracts/adapters.md）
  - [提供側は生成した受理を一つの入口にし、同じ言語からの直接呼び出しも同じ受理を通す](../../structure/contracts/generated.md#提供側は生成した受理を一つの入口にし同じ言語からの直接呼び出しも同じ受理を通す)（structure/contracts/generated.md）
  - [操作の入力は body を既定にし、GET の結果を変える読み取りの条件は query に置く](../../structure/contracts/http.md#操作の入力は-body-を既定にしget-の結果を変える読み取りの条件は-query-に置く)（structure/contracts/http.md）
  - [JSON の受理は、重複した項目名と不正な文字の符号を拒否する](../../structure/contracts/http.md#json-の受理は重複した項目名と不正な文字の符号を拒否する)（structure/contracts/http.md）
  - [操作のすべての結果を、識別情報で一意に復元できる要求と応答へ写す](../../structure/contracts/protocol.md#操作のすべての結果を識別情報で一意に復元できる要求と応答へ写す)（structure/contracts/protocol.md）
  - [バイトの流れの上の protocol は、メッセージの境界を枠に持たせ、部分の読み書きを繰り返す](../../structure/contracts/protocol.md#バイトの流れの上の-protocol-はメッセージの境界を枠に持たせ部分の読み書きを繰り返す)（structure/contracts/protocol.md）
  - [公開入力の構築は受け取った項目を domain の検証付きの constructor へ通し、保護の適用点を公開入口に持つ](../../structure/core/application.md#公開入力の構築は受け取った項目を-domain-の検証付きの-constructor-へ通し保護の適用点を公開入口に持つ)（structure/core/application.md）
  - [実行 context のあいだのメッセージは、受信側の adapter が送信元と operation と宛先を検証してから限定した operation へ写す](../../structure/runtimes/browser-extension/layout.md#実行-context-のあいだのメッセージは受信側の-adapter-が送信元と-operation-と宛先を検証してから限定した-operation-へ写す)（structure/runtimes/browser-extension/layout.md）
  - [引数、stdin、ファイル、設定は一つの解決で受理し、コマンドの入力と起動時の設定を分ける](../../structure/surfaces/console/layout.md#引数stdinファイル設定は一つの解決で受理しコマンドの入力と起動時の設定を分ける)（structure/surfaces/console/layout.md）
  - [host の信頼するコードでない側から届く要求は、同じプロセスでも composition の認証の境界と生成した dispatch の検証を通す](../../structure/surfaces/embedded/layout.md#host-の信頼するコードでない側から届く要求は同じプロセスでも-composition-の認証の境界と生成した-dispatch-の検証を通す)（structure/surfaces/embedded/layout.md）
- [illegal-states-unrepresentable](./illegal-states-unrepresentable.md)
  - [型を持たせると決めた値は、非公開の constructor と Result を返す Create で作る](../../languages/csharp/formation.md#型を持たせると決めた値は非公開の-constructor-と-result-を返す-create-で作る)（languages/csharp/formation.md）
  - [場合分けを閉じた階層で表し、switch を discard なしで網羅する](../../languages/csharp/formation.md#場合分けを閉じた階層で表しswitch-を-discard-なしで網羅する)（languages/csharp/formation.md）
  - [場合分けは enum と、ワイルドカードを使わない網羅の match で表す](../../languages/rust/formation.md#場合分けは-enum-とワイルドカードを使わない網羅の-match-で表す)（languages/rust/formation.md）
  - [契約の HTTP 表現は生成した提供側の接続に任せ、surface 固有の表現だけを surface の型への From で写す](../../languages/rust/translation.md#契約の-http-表現は生成した提供側の接続に任せsurface-固有の表現だけを-surface-の型への-from-で写す)（languages/rust/translation.md）
  - [場合分けは判別子つき union で表し、網羅を lint と never で確かめる](../../languages/typescript/formation.md#場合分けは判別子つき-union-で表し網羅を-lint-と-never-で確かめる)（languages/typescript/formation.md）
  - [区分の対応は adapter に明示し、名前の一致で推測しない](../../structure/contracts/adapters.md#区分の対応は-adapter-に明示し名前の一致で推測しない)（structure/contracts/adapters.md）
  - [更新の操作は、関心の単位で分けた部分ごとに受け、取得と対の全項目の上書きを作らない](../../structure/contracts/canonical.md#更新の操作は関心の単位で分けた部分ごとに受け取得と対の全項目の上書きを作らない)（structure/contracts/canonical.md）
  - [集約と値は不変条件を確かめる factory でだけ作り、遷移は新しい状態と出来事の組を返す](../../structure/core/domain.md#集約と値は不変条件を確かめる-factory-でだけ作り遷移は新しい状態と出来事の組を返す)（structure/core/domain.md）
- [meaning-in-types](./meaning-in-types.md)
  - [型を持たせると決めた値は、非公開の constructor と Result を返す Create で作る](../../languages/csharp/formation.md#型を持たせると決めた値は非公開の-constructor-と-result-を返す-create-で作る)（languages/csharp/formation.md）
  - [record が生成する等値、hash、ToString に任せる範囲と、型が自分で決める範囲を分ける](../../languages/csharp/formation.md#record-が生成する等値hashtostring-に任せる範囲と型が自分で決める範囲を分ける)（languages/csharp/formation.md）
  - [値型は非公開のフィールドと Result を返す構築で作り、包みは前提に当たる値にだけ作る](../../languages/rust/formation.md#値型は非公開のフィールドと-result-を返す構築で作り包みは前提に当たる値にだけ作る)（languages/rust/formation.md）
  - [取り違えうる同じ構造の値は、包みの class でなく brand で区別し、構築を検証つきの factory に閉じる](../../languages/typescript/formation.md#取り違えうる同じ構造の値は包みの-class-でなく-brand-で区別し構築を検証つきの-factory-に閉じる)（languages/typescript/formation.md）
  - [取り違えを拒否したい役割は別の型として宣言し、同じ型の別名は alias にする](../../structure/contracts/canonical.md#取り違えを拒否したい役割は別の型として宣言し同じ型の別名は-alias-にする)（structure/contracts/canonical.md）

<!-- generated:end -->
