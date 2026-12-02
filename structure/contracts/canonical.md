# canonical 層

canonical は、外へ公開する操作と値の意味の正本である。
操作の入力、識別できる成功と拒否の各結果、結果ごとの値、型のフィールド、直和の variant、値の制約を、媒体に依らない意味として定める。
HTTP のパス、method、ヘッダー、status のような媒体の詳細は binding が持つ。注釈の置き場は、名前空間や import の名前ではなく、定める内容と変わる理由で決める（型の制約や直和の意味は canonical、wire への写し方は binding）。
canonical の記述は、[tools/build/typespec](../../tools/build/typespec.md) が採用する契約記述言語で書く。

## canonical は、公開の変わる理由、公開先、互換を管理する単位で分ける

core のコンテキストに機械的に対応させず、公開形の分け方から core の責務を決めない。
host が所有する技術操作は、業務の契約と分けて定める。
業務の区分を公開する契約は、選択肢の意味と公開する値域を定め、内側の区分との対応は [adapters](./adapters.md) が持つ。
同じ意味と保証を持つ公開の区分は共有し、操作ごとに別の一覧を保守しない。

- 実現する: [split-by-change-reason](../../principles/separation/split-by-change-reason.md)
- 判定:
  - canonical の分け方が core のコンテキストの一覧と機械的に一致し、公開先や互換の単位と食い違っている。
  - 同じ意味の公開の区分が、操作ごとに別の一覧として保守されている。

## 値の範囲、精度、変種を、契約記述言語の scalar、制約、判別付き直和で書く

値の受理範囲と精度は、契約記述言語の scalar と制約で書く。直和は判別子と各 variant の対応を持つ判別付き直和にする。

- 実現する: [unambiguous-values](../../principles/modeling/unambiguous-values.md)
- 判定:
  - canonical の数値や日時が、範囲と精度の注釈なしに、生成先の既定型に落ちる scalar で書かれている。
  - 判別子のない直和がある。

## 項目を省略できるか（required と optional）と、値に null を許すか（Nullable と NonNullable）を別の軸で指定する

省略は「値を指定しない」、null は「値が無いことを指定する」で、意味が違う。二つを一つの二値に潰さず、binding ごとに表し方を変えない。既定値を持つ任意の入力は、optional かつ NonNullable にする。

- 実現する: [unambiguous-values](../../principles/modeling/unambiguous-values.md)
- 判定:
  - 省略できることを Nullable で表すか、null を許すことを optional で表している。
  - 部分更新の操作で、未指定と null と削除が同じ表現になっている。
  - 同じ入力の省略と null の扱いが、binding によって違う。

## 任意の入力の既定値は canonical に書き、提供側の生成した受理で一度だけ適用する

クライアントは未指定を送り、既定値は提供側の受理処理だけが適用する。codec は既定値を補わない。

- 実現する: [consistent-patterns](../../principles/construction/consistent-patterns.md)
- 判定: 既定値が canonical に無く、クライアントの実装か、提供側の複数の箇所にある。

## 取り違えを拒否したい役割は別の型として宣言し、同じ型の別名は alias にする

識別子や量のように同じ表現で役割の違う値は、別の型として宣言する。同じ意味の別名だけが要るときは alias にする。

- 実現する: [meaning-in-types](../../principles/modeling/meaning-in-types.md)
- 判定:
  - 役割の違う識別子が同じ型で公開され、取り違えた要求が契約の検証を通る。
  - 意味の同じ別名に、変換の要る別の型が作られている。

## 増えうる集合を返す公開操作は、最初の版で頁を持たせる

頁を持たない集合の操作に後から頁を足すと、応答の形が変わり、公開した契約の破壊的な変更になる。外の利用側がいる契約では、最初の版で頁を持たせる。

- 実現する: [defer-decisions](../../principles/evolution/defer-decisions.md)、[keep-contracts-for-real-consumers](../../principles/evolution/keep-contracts-for-real-consumers.md)
- 前提: `外の利用側: いる`。要素の数が利用者の操作や時間で増えうる集合を返す操作。契約上の小さな上限がある集合は除く。
- 判定: 増えうる集合を返す公開操作が、頁を持たずに全件を返す。

## 頁は opaque な cursor、頁の大きさの既定値と上限、安定した並びで表す

続きは opaque な cursor で表し、クライアントは中身を解釈しない。cursor は、最後に返した要素の並びの値を包み、位置（offset）を包まない。頁の大きさと cursor は optional かつ NonNullable とし、頁の大きさの未指定は既定値、cursor の未指定は最初の頁を意味する。
頁の大きさの既定値と上限を定義に書き、上限を超える指定は上限へ丸める。終端は次の cursor の不在で表す。
並びは安定とし、同値は一意の鍵で順序を固定する。絞り込みと並び替えは、操作の定義で宣言した項目に限る。
総数は既定で返さない。総数の選択を提供する場合は、返す場合と返さない場合の結果の形を定め、選択だけで頁の要素と順序を変えない。
相対日付のような条件は、評価の基準時点と暦の文脈、未指定時の意味を定め、条件本体と分ける。

- 実現する: [consistent-patterns](../../principles/construction/consistent-patterns.md)、[stable-pagination](../../concerns/persistence/stable-pagination.md)
- 前提: 頁を持つ操作。
- 判定:
  - cursor の中身をクライアントが組み立てるか解釈している。
  - 同値の並びが一意の鍵で固定されず、頁をまたいで要素が重複か欠落する。
  - 頁の形（cursor、大きさ、終端、総数）が、操作ごとに違う。

## cursor は続きの位置だけを表し、続きの要求も同じ認可を通す

cursor に権限や主体の情報を入れず、cursor を持っていることを権限の根拠にしない。

- 実現する: [evaluate-at-entry](../../concerns/authorization/evaluate-at-entry.md)
- 判定: cursor の中身に権限や主体の情報が入り、続きの要求で認可の評価が省かれている。

## 更新の操作は、関心の単位で分けた部分ごとに受け、取得と対の全項目の上書きを作らない

更新は、対象の全体の上書きでなく、関心の単位で分けた部分への操作にし、その部分の desired state を受ける。
変更できない項目は、更新の入力に置かない。

- 実現する: [single-write-path](../../concerns/transaction/single-write-path.md)、[illegal-states-unrepresentable](../../principles/modeling/illegal-states-unrepresentable.md)
- 前提: 複数の利用者や画面が、同じ対象の別の部分を更新しうる操作。
- 判定:
  - 取得の型と同じ形の全項目の上書きの操作が、版を比べずに、別の部分の同時の更新を失わせる。
  - 変更できない項目が更新の入力にあり、検証で弾いている。

## 操作、型、エラーの名前は、契約が表す意味の語彙で付ける

コマンド、query、result、view の別を名前で表す。
HTTP の request と response の語彙を canonical に持ち込まない。

- 実現する: [code-as-documentation](../../principles/legibility/code-as-documentation.md)、[unified-vocabulary](../../principles/naming/unified-vocabulary.md)
- 判定: canonical の型名に `Request`、`Response`、`Dto` のような媒体の語彙があるか、名前からコマンドと query を見分けられない。

## 公開した契約は追加で進化させ、破壊的な変化は版を分けて期限を決めて移す

互換のある変化は追加で行い、読み手は未知の項目を無視する。
制約の変更の互換は、リクエストとレスポンスで向きが逆になる。リクエストの受け入れを広げる変更と、レスポンスの保証を強める変更は互換であり、その逆は破壊的である。
破壊的な変化は独立した版として分け、移行の期限を定める。
consumer が併存する間は、受け入れの拡張、既定の切り替え、旧の収縮の順に進める（[incremental-reversible-change](../../principles/evolution/incremental-reversible-change.md)）。
併存させずに切り替えるときは、関係するすべての consumer の停止と再開の条件を決める。

- 実現する: [keep-contracts-for-real-consumers](../../principles/evolution/keep-contracts-for-real-consumers.md)
- 判定:
  - 版を分けずに、リクエストの要求を狭めたか、レスポンスの保証を弱めた。
  - 版を分けた破壊的な変化に、移行の期限が無い。

## 版は期限つきで扱い、URL のパスに刻む恒久的な互換層を作らない

互換は契約の進化と移行の期限で扱い、恒久的な互換ラッパーや互換専用の層を作らない。
移行の期限は公開契約の切り替えのためのものであり、保存した事実の旧版の解釈を撤去する期限にはしない（保存した事実の版は [fact-preserving-migrations](../../concerns/persistence/fact-preserving-migrations.md)）。

- 実現する: [compatibility-only-for-real-consumers](../../principles/evolution/compatibility-only-for-real-consumers.md)
- 判定:
  - URL のパスに版を持つ経路が、撤去の条件なしに残っている。
  - 互換専用の層かラッパーが、期限なしに置かれている。
