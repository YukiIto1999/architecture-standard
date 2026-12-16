# types

types は、業務の意味、規則、保証をどの型に持たせるかを決める規範のグループである。
値は計算と比較を、区分は場合ごとに変わる判断を、集合は要素にわたる規則を担い、一つの型が複数の役割を持ってよい。
信頼境界を越える入力は、一箇所で検証済みの型へ変えてから使う。
型を足すかは各規範の前提で決まり、型の内部の形は保証でなく読みやすさと効率で決める。

外部との契約の型と表現は [contracts](../../concerns/contracts/README.md)、想定内の失敗の型は [failures](../failures/README.md) が定める。
言語ごとの型の機構は [means](../../means/README.md) が実現する。

- 対象: 業務の意味、規則、保証を値と型にどう持たせるか（情報をどの単位に分けて記録するかは data）

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](./parse-at-boundary.md) | 必須 | 入力が信頼境界か契約の境界を越える。 |
| [契約と保存の表現は、値の範囲、精度、不在、バリアントを業務の値のまま保ち、黙って狭めない](./unambiguous-values.md) | 必須 | `外部の利用者: いる` か `永続データ: 作り直せない`。 |
| [業務の区分は直和型で表し、区分によって変わる判断は業務の名前が付いた操作に置く](./decisions-as-types.md) | 既定 | 業務の意味を持つ区分のうち、判断が二箇所以上で変わるか、場合が増えうるもの。 |
| [不正な状態の組み合わせを、型として構築できなくする](./illegal-states-unrepresentable.md) | 既定 | 業務上ありえない組み合わせを、フラグや任意項目で表せてしまう状態。 |
| [処理のステップが得た保証を出力の型に残し、保証の変わらないステップには型を作らない](./knowledge-in-types.md) | 既定 | 同じモデルの中の処理のステップ。 |
| [意味と規則を持つ値は、その規則を所有する型に閉じ、型の内部の形は保証で決めない](./meaning-in-types.md) | 既定 | モデルや契約の境界を越えて受け渡される値、規則（計算、比較、単位、端数）を持つ値、同じ構造で意味の違う値と取り違えうる値（単価と数量、顧客 ID と注文 ID）、不変条件が複雑で寿命が長い値。 |
| [規則を持つ集合は、その規則と業務の問いを所有する型に閉じる](./named-collection-operations.md) | 既定 | 集合が、集合全体の制約を持つか、同じ集計や絞り込みを二箇所以上で要する。 |

### 手段

- [parse-at-boundary](./parse-at-boundary.md)
  - [SQL と `Record` の型と null 許容の対応を、データベースを起動しない照合テストで確かめる](../../means/csharp/connection.md#sql-と-record-の型と-null-許容の対応をデータベースを起動しない照合テストで確かめる)（means/csharp/connection.md）
  - [型の情報を失うキャストを、報告の境界とコンバーターの許可リストで照合する](../../means/csharp/inspection.md#型の情報を失うキャストを報告の境界とコンバーターの許可リストで照合する)（means/csharp/inspection.md）
  - [Wolverine の受信は durable inbox にコミットしてから受領を返し、デコードと検証をハンドラーの業務処理より前に置く](../../means/csharp/publication.md#wolverine-の受信は-durable-inbox-にコミットしてから受領を返しデコードと検証をハンドラーの業務処理より前に置く)（means/csharp/publication.md）
  - [信頼境界の入力は生成した codec でデコードし、Mapper で公開する入力の型の Create へマッピングしてから内側へ渡す](../../means/csharp/translation.md#信頼境界の入力は生成した-codec-でデコードしmapper-で公開する入力の型の-create-へマッピングしてから内側へ渡す)（means/csharp/translation.md）
  - [ジェネレーターを通らない JSON のエントリポイントは、AllowDuplicateProperties を `false` にした設定で受ける](../../means/csharp/translation.md#ジェネレーターを通らない-json-のエントリポイントはallowduplicateproperties-を-false-にした設定で受ける)（means/csharp/translation.md）
  - [入力は生成 DTO か検証付きの構築を通して受け、Serde の設定で必須、`null`、重複、文字の検査を緩めない](../../means/rust/translation.md#入力は生成-dto-か検証付きの構築を通して受けserde-の設定で必須null重複文字の検査を緩めない)（means/rust/translation.md）
  - [マッピングは adapter が手書きで実装し、業務の不変条件は domain の検証付きコンストラクターに通す](../../means/skeleton/contracts/adapters.md#マッピングは-adapter-が手書きで実装し業務の不変条件は-domain-の検証付きコンストラクターに通す)（means/skeleton/contracts/adapters.md）
  - [提供側は生成した受理を唯一のエントリポイントにし、同じ言語からの直接呼び出しも同じ受理を通す](../../means/skeleton/contracts/generated.md#提供側は生成した受理を唯一のエントリポイントにし同じ言語からの直接呼び出しも同じ受理を通す)（means/skeleton/contracts/generated.md）
  - [操作の入力は本文を既定にし、GET の結果を変える読み取りの条件はクエリに置く](../../means/skeleton/contracts/http.md#操作の入力は本文を既定にしget-の結果を変える読み取りの条件はクエリに置く)（means/skeleton/contracts/http.md）
  - [JSON の受理は、重複した項目名と不正な文字エンコーディングを拒否する](../../means/skeleton/contracts/http.md#json-の受理は重複した項目名と不正な文字エンコーディングを拒否する)（means/skeleton/contracts/http.md）
  - [操作のすべての結果を、識別情報で一意に復元できる要求と応答へマッピングする](../../means/skeleton/contracts/protocol.md#操作のすべての結果を識別情報で一意に復元できる要求と応答へマッピングする)（means/skeleton/contracts/protocol.md）
  - [バイトストリーム上の protocol は、メッセージの境界をフレームで表し、部分的な読み書きを繰り返す](../../means/skeleton/contracts/protocol.md#バイトストリーム上の-protocol-はメッセージの境界をフレームで表し部分的な読み書きを繰り返す)（means/skeleton/contracts/protocol.md）
  - [公開する入力の型を構築するときは受け取った項目を domain の検証付きコンストラクターに通し、保護を適用する位置を公開エントリポイントに設ける](../../means/skeleton/core/application.md#公開する入力の型を構築するときは受け取った項目を-domain-の検証付きコンストラクターに通し保護を適用する位置を公開エントリポイントに設ける)（means/skeleton/core/application.md）
  - [実行コンテキスト間のメッセージは、受信側の adapter が送信元と操作と宛先を検証してから、限定した操作へマッピングする](../../means/skeleton/runtimes/browser-extension/layout.md#実行コンテキスト間のメッセージは受信側の-adapter-が送信元と操作と宛先を検証してから限定した操作へマッピングする)（means/skeleton/runtimes/browser-extension/layout.md）
  - [引数、標準入力、ファイル、設定は一つの解決で受理し、コマンドの入力と起動時の設定を分ける](../../means/skeleton/surfaces/console/layout.md#引数標準入力ファイル設定は一つの解決で受理しコマンドの入力と起動時の設定を分ける)（means/skeleton/surfaces/console/layout.md）
  - [host が信頼するコード以外から届く要求は、同じプロセスでも composition の認証の境界と生成したディスパッチの検証を通す](../../means/skeleton/surfaces/embedded/layout.md#host-が信頼するコード以外から届く要求は同じプロセスでも-composition-の認証の境界と生成したディスパッチの検証を通す)（means/skeleton/surfaces/embedded/layout.md）
  - [型アサーションは、種類を分けた許可リストの箇所に限る](../../means/typescript/formation.md#型アサーションは種類を分けた許可リストの箇所に限る)（means/typescript/formation.md）
  - [Chromium の権限は操作に要るものに限り、メッセージは送信者と内容の両方を検証する](../../means/typescript/publication.md#chromium-の権限は操作に要るものに限りメッセージは送信者と内容の両方を検証する)（means/typescript/publication.md）
  - [VSCode の Webview のメッセージは、生成した codec で検証する](../../means/typescript/publication.md#vscode-の-webview-のメッセージは生成した-codec-で検証する)（means/typescript/publication.md）
  - [境界の外の値は `unknown` で受け、生成した codec か所有するスキーマでパースしてから型を与える](../../means/typescript/translation.md#境界の外の値は-unknown-で受け生成した-codec-か所有するスキーマでパースしてから型を与える)（means/typescript/translation.md）
  - [JSON の本文は、標準のデコードと `JSON.parse` を経ずに、拒否できるエントリポイントへ渡す](../../means/typescript/translation.md#json-の本文は標準のデコードと-jsonparse-を経ずに拒否できるエントリポイントへ渡す)（means/typescript/translation.md）
- [unambiguous-values](./unambiguous-values.md)
  - [値の範囲、精度、バリアントを、IDL のスカラー、制約、判別付き直和型で書く](../../means/skeleton/contracts/canonical.md#値の範囲精度バリアントをidl-のスカラー制約判別付き直和型で書く)（means/skeleton/contracts/canonical.md）
  - [項目を省略できるか（必須か省略可能か）と、値に `null` を許すか（Nullable と NonNullable）を別の軸で指定する](../../means/skeleton/contracts/canonical.md#項目を省略できるか必須か省略可能かと値に-null-を許すかnullable-と-nonnullableを別の軸で指定する)（means/skeleton/contracts/canonical.md）
  - [操作のすべての結果を、ステータスコード、メディアタイプ、判別子で一意に識別できる応答へマッピングする](../../means/skeleton/contracts/http.md#操作のすべての結果をステータスコードメディアタイプ判別子で一意に識別できる応答へマッピングする)（means/skeleton/contracts/http.md）
  - [操作のすべての結果を、識別情報で一意に復元できる要求と応答へマッピングする](../../means/skeleton/contracts/protocol.md#操作のすべての結果を識別情報で一意に復元できる要求と応答へマッピングする)（means/skeleton/contracts/protocol.md）
- [illegal-states-unrepresentable](./illegal-states-unrepresentable.md)
  - [型を持たせると決めた値は、非公開のコンストラクターと、Result を返す Create で作る](../../means/csharp/formation.md#型を持たせると決めた値は非公開のコンストラクターとresult-を返す-create-で作る)（means/csharp/formation.md）
  - [場合分けを閉じた階層で表し、`switch` を破棄なしで網羅する](../../means/csharp/formation.md#場合分けを閉じた階層で表しswitch-を破棄なしで網羅する)（means/csharp/formation.md）
  - [場合分けは `enum` と、ワイルドカードを使わない網羅の `match` で表す](../../means/rust/formation.md#場合分けは-enum-とワイルドカードを使わない網羅の-match-で表す)（means/rust/formation.md）
  - [契約の HTTP 表現は生成した提供側の接続に任せ、surface 固有の表現だけを surface の型への From で変換する](../../means/rust/translation.md#契約の-http-表現は生成した提供側の接続に任せsurface-固有の表現だけを-surface-の型への-from-で変換する)（means/rust/translation.md）
  - [区分の対応は adapter に明示し、名前の一致で推測しない](../../means/skeleton/contracts/adapters.md#区分の対応は-adapter-に明示し名前の一致で推測しない)（means/skeleton/contracts/adapters.md）
  - [更新の操作は関心の単位で分けた部分ごとに受け、取得と対になる全項目上書きの操作を作らない](../../means/skeleton/contracts/canonical.md#更新の操作は関心の単位で分けた部分ごとに受け取得と対になる全項目上書きの操作を作らない)（means/skeleton/contracts/canonical.md）
  - [集約と値は不変条件を確かめるファクトリでだけ作り、遷移は新しい状態とイベントの組を返す](../../means/skeleton/core/domain.md#集約と値は不変条件を確かめるファクトリでだけ作り遷移は新しい状態とイベントの組を返す)（means/skeleton/core/domain.md）
  - [場合分けは判別共用体で表し、網羅を lint と `never` で確かめる](../../means/typescript/formation.md#場合分けは判別共用体で表し網羅を-lint-と-never-で確かめる)（means/typescript/formation.md）
- [meaning-in-types](./meaning-in-types.md)
  - [型を持たせると決めた値は、非公開のコンストラクターと、Result を返す Create で作る](../../means/csharp/formation.md#型を持たせると決めた値は非公開のコンストラクターとresult-を返す-create-で作る)（means/csharp/formation.md）
  - [レコードが生成する等値、ハッシュ、ToString に任せる範囲と、型が自分で決める範囲を分ける](../../means/csharp/formation.md#レコードが生成する等値ハッシュtostring-に任せる範囲と型が自分で決める範囲を分ける)（means/csharp/formation.md）
  - [値型は非公開のフィールドと Result を返す構築で作り、ラッパーは前提に当たる値にだけ作る](../../means/rust/formation.md#値型は非公開のフィールドと-result-を返す構築で作りラッパーは前提に当たる値にだけ作る)（means/rust/formation.md）
  - [取り違えを拒否したい役割は別の型として宣言し、同じ型の別名はエイリアスにする](../../means/skeleton/contracts/canonical.md#取り違えを拒否したい役割は別の型として宣言し同じ型の別名はエイリアスにする)（means/skeleton/contracts/canonical.md）
  - [取り違えうる同じ構造の値は、ラッパーのクラスでなくブランドで区別し、構築を検証つきのファクトリに閉じる](../../means/typescript/formation.md#取り違えうる同じ構造の値はラッパーのクラスでなくブランドで区別し構築を検証つきのファクトリに閉じる)（means/typescript/formation.md）

<!-- generated:end -->
