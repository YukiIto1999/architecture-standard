# types

型は、業務の意味と規則と保証をコードの構造に持たせ、守られていることを読む人と型検査に示す道具である。
意味が型に無いと、取り違えた値、ありえない状態の組み合わせ、検証を通らない入力が、型検査を通って内側の判断と保存に届き、正しさと安全が壊れる。規則が呼び出し側に散ると、変更が各所の書き直しになり、保守が壊れる。
最適化するのは、規則と保証を一箇所に置いて読めるようにすることで、型を足すのは保証が変わるときに限る。型の内部の形は保証でなく読みやすさと効率で決める。

- 対象: 業務の意味、規則、保証を値と型にどう持たせるか（情報をどの単位に分けて記録するかは data、処理の結末の型は failures）

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 信頼境界か契約の境界を越える入力を、どこでどの形に変えてから使うか。 | [信頼境界を越える入力は、一箇所で検証済みの型へ変換してから使う](./parse-at-boundary.md) | 必須 | 常に |
| 公開契約と保存の表現で、業務の値の範囲、精度、不在、バリアントをどう保つか。 | [契約と保存の表現は、値の範囲、精度、不在、バリアントを業務の値のまま保ち、黙って狭めない](./unambiguous-values.md) | 必須 | `外部の利用者: いる` か `永続データ: 作り直せない` |
| 業務の区分によって変わる判断と、区分を決める分類条件を、どこに置くか。 | [区分によって変わる判断は、その判断の責務に業務の名前が付いた操作として置き、分類条件を一箇所に置く](./decisions-as-types.md) | 既定 | 常に |
| 業務上ありえない状態の組み合わせを、型でどう防ぐか。 | [不正な状態の組み合わせを、型として構築できなくする](./illegal-states-unrepresentable.md) | 既定 | 常に |
| 処理のステップが得た保証を、型にどう残すか。 | [処理のステップが得た保証を出力の型に残し、保証の変わらないステップには型を作らない](./knowledge-in-types.md) | 既定 | 常に |
| 業務の意味を表す型と、格納や転送のための表現の型を、分けるか。 | [業務の意味のモデルと、格納や転送の表現を分ける](./logical-physical-separation.md) | 既定 | 常に |
| 意味と規則を持つ値と集合の規則を、どこに置くか。 | [意味と規則を持つ値と集合は、その規則を所有する型に閉じ、型の内部の形は保証で決めない](./meaning-in-types.md) | 既定 | 常に |

### 手段

- [parse-at-boundary](./parse-at-boundary.md)
  - [バイトストリーム上の protocol は、メッセージの境界をフレームで表し、部分的な読み書きを繰り返す](../../means/byte-stream.md#バイトストリーム上の-protocol-はメッセージの境界をフレームで表し部分的な読み書きを繰り返す)（means/byte-stream.md）
  - [引数、標準入力、ファイル、設定は一つの解決で受理し、コマンドの入力と起動時の設定を分ける](../../means/cli.md#引数標準入力ファイル設定は一つの解決で受理しコマンドの入力と起動時の設定を分ける)（means/cli.md）
  - [SQL と `Record` の型と null 許容の対応を、データベースを起動しない照合テストで確かめる](../../means/csharp/connection.md#sql-と-record-の型と-null-許容の対応をデータベースを起動しない照合テストで確かめる)（means/csharp/connection.md）
  - [型の情報を失うキャストを、報告の境界とコンバーターの許可リストで照合する](../../means/csharp/inspection.md#型の情報を失うキャストを報告の境界とコンバーターの許可リストで照合する)（means/csharp/inspection.md）
  - [Wolverine の受信は durable inbox にコミットしてから受領を返し、デコードと検証をハンドラーの業務処理より前に置く](../../means/csharp/publication.md#wolverine-の受信は-durable-inbox-にコミットしてから受領を返しデコードと検証をハンドラーの業務処理より前に置く)（means/csharp/publication.md）
  - [信頼境界の入力は生成した codec でデコードし、Mapper で公開する入力の型の Create へマッピングしてから内側へ渡す](../../means/csharp/translation.md#信頼境界の入力は生成した-codec-でデコードしmapper-で公開する入力の型の-create-へマッピングしてから内側へ渡す)（means/csharp/translation.md）
  - [ジェネレーターを通らない JSON のエントリポイントは、AllowDuplicateProperties を `false` にした設定で受ける](../../means/csharp/translation.md#ジェネレーターを通らない-json-のエントリポイントはallowduplicateproperties-を-false-にした設定で受ける)（means/csharp/translation.md）
  - [操作の入力は本文に置き、GET の結果を変える読み取りの条件はクエリに置く](../../means/http.md#操作の入力は本文に置きget-の結果を変える読み取りの条件はクエリに置く)（means/http.md）
  - [JSON の受理は、重複した項目名、先頭の BOM、孤立したサロゲートのエスケープを拒否する](../../means/json.md#json-の受理は重複した項目名先頭の-bom孤立したサロゲートのエスケープを拒否する)（means/json.md）
  - [入力は生成 DTO か検証付きの構築を通して受け、Serde の設定で必須、`null`、重複、文字の検査を緩めない](../../means/rust/translation.md#入力は生成-dto-か検証付きの構築を通して受けserde-の設定で必須null重複文字の検査を緩めない)（means/rust/translation.md）
  - [マッピングは adapter が手書きで実装し、業務の不変条件は domain の検証付きコンストラクターに通す](../../means/skeleton/contracts/adapters.md#マッピングは-adapter-が手書きで実装し業務の不変条件は-domain-の検証付きコンストラクターに通す)（means/skeleton/contracts/adapters.md）
  - [提供側は生成した受理を唯一のエントリポイントにし、同じ言語からの直接呼び出しも同じ受理を通す](../../means/skeleton/contracts/generated.md#提供側は生成した受理を唯一のエントリポイントにし同じ言語からの直接呼び出しも同じ受理を通す)（means/skeleton/contracts/generated.md）
  - [操作のすべての結果を、識別情報で一意に復元できる要求と応答へマッピングする](../../means/skeleton/contracts/protocol.md#操作のすべての結果を識別情報で一意に復元できる要求と応答へマッピングする)（means/skeleton/contracts/protocol.md）
  - [公開する入力の型を構築するときは受け取った項目を domain の検証付きコンストラクターに通し、保護を適用する位置を公開エントリポイントに設ける](../../means/skeleton/core/application.md#公開する入力の型を構築するときは受け取った項目を-domain-の検証付きコンストラクターに通し保護を適用する位置を公開エントリポイントに設ける)（means/skeleton/core/application.md）
  - [実行コンテキスト間のメッセージは、受信側の adapter が送信元と操作と宛先を検証してから、限定した操作へマッピングする](../../means/skeleton/runtimes/browser-extension/layout.md#実行コンテキスト間のメッセージは受信側の-adapter-が送信元と操作と宛先を検証してから限定した操作へマッピングする)（means/skeleton/runtimes/browser-extension/layout.md）
  - [host が信頼するコード以外から届く要求は、同じプロセスでも composition の認証の境界と生成したディスパッチの検証を通す](../../means/skeleton/surfaces/embedded/layout.md#host-が信頼するコード以外から届く要求は同じプロセスでも-composition-の認証の境界と生成したディスパッチの検証を通す)（means/skeleton/surfaces/embedded/layout.md）
  - [型アサーションは、種類を分けた許可リストの箇所に限る](../../means/typescript/formation.md#型アサーションは種類を分けた許可リストの箇所に限る)（means/typescript/formation.md）
  - [Chromium の権限は操作に要るものに限り、メッセージは送信者と内容の両方を検証する](../../means/typescript/publication.md#chromium-の権限は操作に要るものに限りメッセージは送信者と内容の両方を検証する)（means/typescript/publication.md）
  - [VSCode の Webview のメッセージは、生成した codec で検証する](../../means/typescript/publication.md#vscode-の-webview-のメッセージは生成した-codec-で検証する)（means/typescript/publication.md）
  - [境界の外の値は `unknown` で受け、生成した codec か所有するスキーマでパースしてから型を与える](../../means/typescript/translation.md#境界の外の値は-unknown-で受け生成した-codec-か所有するスキーマでパースしてから型を与える)（means/typescript/translation.md）
  - [JSON の本文は、標準のデコードと `JSON.parse` を経ずに、拒否できるエントリポイントへ渡す](../../means/typescript/translation.md#json-の本文は標準のデコードと-jsonparse-を経ずに拒否できるエントリポイントへ渡す)（means/typescript/translation.md）
  - [外部とやり取りするテキストは UTF-8 に固定し、不正なバイト列と BOM の扱いを受理で決める](../../means/unicode.md#外部とやり取りするテキストは-utf-8-に固定し不正なバイト列と-bom-の扱いを受理で決める)（means/unicode.md）
- [unambiguous-values](./unambiguous-values.md)
  - [操作のすべての結果を、ステータスコード、メディアタイプ、判別子で一意に識別できる応答へマッピングする](../../means/http.md#操作のすべての結果をステータスコードメディアタイプ判別子で一意に識別できる応答へマッピングする)（means/http.md）
  - [金額と比率は binary64 の数値型で持たず、十進の型か最小の単位の整数で計算する](../../means/ieee-754.md#金額と比率は-binary64-の数値型で持たず十進の型か最小の単位の整数で計算する)（means/ieee-754.md）
  - [外部結合と集計が返す NULL と、NULL を含む比較の三値論理を、問い合わせごとに明示して扱う](../../means/relational-database.md#外部結合と集計が返す-null-とnull-を含む比較の三値論理を問い合わせごとに明示して扱う)（means/relational-database.md）
  - [操作のすべての結果を、識別情報で一意に復元できる要求と応答へマッピングする](../../means/skeleton/contracts/protocol.md#操作のすべての結果を識別情報で一意に復元できる要求と応答へマッピングする)（means/skeleton/contracts/protocol.md）
  - [値の範囲と精度はスカラーと制約のデコレーターで書き、直和型は判別子付きの union で書く](../../means/typespec.md#値の範囲と精度はスカラーと制約のデコレーターで書き直和型は判別子付きの-union-で書く)（means/typespec.md）
  - [項目の省略は `?` で、`null` は `| null` で、別々に書く](../../means/typespec.md#項目の省略は--でnull-は--null-で別々に書く)（means/typespec.md）
  - [文字列の長さの上限は、UTF-8 のバイト、UTF-16 のコード単位、コードポイント、書記素クラスターのどれで数えるかを書く](../../means/unicode.md#文字列の長さの上限はutf-8-のバイトutf-16-のコード単位コードポイント書記素クラスターのどれで数えるかを書く)（means/unicode.md）
- [illegal-states-unrepresentable](./illegal-states-unrepresentable.md)
  - [型を持たせると決めた値は、非公開のコンストラクターと、Result を返す Create で作る](../../means/csharp/formation.md#型を持たせると決めた値は非公開のコンストラクターとresult-を返す-create-で作る)（means/csharp/formation.md）
  - [場合分けを閉じた階層で表し、`switch` を破棄なしで網羅する](../../means/csharp/formation.md#場合分けを閉じた階層で表しswitch-を破棄なしで網羅する)（means/csharp/formation.md）
  - [場合分けは `enum` と、ワイルドカードを使わない網羅の `match` で表す](../../means/rust/formation.md#場合分けは-enum-とワイルドカードを使わない網羅の-match-で表す)（means/rust/formation.md）
  - [契約の HTTP 表現は生成した提供側の接続に任せ、surface 固有の表現だけを surface の型への From で変換する](../../means/rust/translation.md#契約の-http-表現は生成した提供側の接続に任せsurface-固有の表現だけを-surface-の型への-from-で変換する)（means/rust/translation.md）
  - [区分の対応は adapter に明示し、名前の一致で推測しない](../../means/skeleton/contracts/adapters.md#区分の対応は-adapter-に明示し名前の一致で推測しない)（means/skeleton/contracts/adapters.md）
  - [更新の操作は関心の単位で分けた部分ごとに受け、取得と対になる全項目上書きの操作を作らない](../../means/skeleton/contracts/canonical.md#更新の操作は関心の単位で分けた部分ごとに受け取得と対になる全項目上書きの操作を作らない)（means/skeleton/contracts/canonical.md）
  - [集約と値は不変条件を確かめるファクトリでだけ作り、遷移は新しい状態とイベントの組を返す](../../means/skeleton/core/domain.md#集約と値は不変条件を確かめるファクトリでだけ作り遷移は新しい状態とイベントの組を返す)（means/skeleton/core/domain.md）
  - [場合分けは判別共用体で表し、網羅を lint と `never` で確かめる](../../means/typescript/formation.md#場合分けは判別共用体で表し網羅を-lint-と-never-で確かめる)（means/typescript/formation.md）
- [logical-physical-separation](./logical-physical-separation.md)
  - [構造化データは JSON、ファイル本体はそのファイル形式のメディアタイプで表す](../../means/http.md#構造化データは-jsonファイル本体はそのファイル形式のメディアタイプで表す)（means/http.md）
  - [ネイティブの ABI では、生成した codec のペイロードを渡し、両端のスタブを同じ定義から生成する](../../means/skeleton/contracts/protocol.md#ネイティブの-abi-では生成した-codec-のペイロードを渡し両端のスタブを同じ定義から生成する)（means/skeleton/contracts/protocol.md）
  - [domain は値と純粋な関数だけで書き、レコード、wire の型、公開契約の型を参照しない](../../means/skeleton/core/domain.md#domain-は値と純粋な関数だけで書きレコードwire-の型公開契約の型を参照しない)（means/skeleton/core/domain.md）
  - [ストアはレコードの型と domain との間のマッピングを担い、use-case が制御するコミットの中で書き込む](../../means/skeleton/core/infrastructure.md#ストアはレコードの型と-domain-との間のマッピングを担いuse-case-が制御するコミットの中で書き込む)（means/skeleton/core/infrastructure.md）
- [meaning-in-types](./meaning-in-types.md)
  - [型を持たせると決めた値は、非公開のコンストラクターと、Result を返す Create で作る](../../means/csharp/formation.md#型を持たせると決めた値は非公開のコンストラクターとresult-を返す-create-で作る)（means/csharp/formation.md）
  - [レコードが生成する等値、ハッシュ、ToString に任せる範囲と、型が自分で決める範囲を分ける](../../means/csharp/formation.md#レコードが生成する等値ハッシュtostring-に任せる範囲と型が自分で決める範囲を分ける)（means/csharp/formation.md）
  - [S3267 の重大度を `none` にし、コレクション型の内部の `foreach` を LINQ へ書き換えさせない](../../means/csharp/sonaranalyzer-csharp.md#s3267-の重大度を-none-にしコレクション型の内部の-foreach-を-linq-へ書き換えさせない)（means/csharp/sonaranalyzer-csharp.md）
  - [値型は非公開のフィールドと Result を返す構築で作り、ラッパーは前提に当たる値にだけ作る](../../means/rust/formation.md#値型は非公開のフィールドと-result-を返す構築で作りラッパーは前提に当たる値にだけ作る)（means/rust/formation.md）
  - [取り違えうる同じ構造の値は、ラッパーのクラスでなくブランドで区別し、構築を検証つきのファクトリに閉じる](../../means/typescript/formation.md#取り違えうる同じ構造の値はラッパーのクラスでなくブランドで区別し構築を検証つきのファクトリに閉じる)（means/typescript/formation.md）
  - [取り違えを拒みたい役割は `scalar` で別の型にし、同じ意味の別名は `alias` にする](../../means/typespec.md#取り違えを拒みたい役割は-scalar-で別の型にし同じ意味の別名は-alias-にする)（means/typespec.md）
  - [比べるためのキーは、決めた正規化形式とケースフォールディングで作り、保存先とコードで同じ版の規則を使う](../../means/unicode.md#比べるためのキーは決めた正規化形式とケースフォールディングで作り保存先とコードで同じ版の規則を使う)（means/unicode.md）

<!-- generated:end -->
