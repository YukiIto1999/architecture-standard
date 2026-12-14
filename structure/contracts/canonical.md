# canonical 層

canonical は、外へ公開する操作と値の意味の正本である。
操作の入力、識別できる成功と拒否の各結果、結果ごとの値、型のフィールド、直和の variant、値の制約を、媒体に依らない意味として定める。
公開する event（integration event）の型と、それが表す起きた事実の意味も canonical に置く。どの事実を event として公開するかは [domain-integration-events](../../norms/messaging/domain-integration-events.md) が決める。
HTTP のパス、method、ヘッダー、status のような媒体の詳細は binding が持つ。注釈の置き場は、名前空間や import の名前ではなく、定める内容と変わる理由で決める（型の制約や直和の意味は canonical、wire への写し方は binding）。
canonical の記述は、[tools/build/typespec](../../tools/build/typespec.md) が採用する契約記述言語で書く。

## canonical は、公開の変わる理由、公開先、互換を管理する単位で分ける

core のコンテキストに機械的に対応させず、公開形の分け方から core の責務を決めない。
host が所有する技術操作は、業務の契約と分けて定める。
業務の区分を公開する契約は、選択肢の意味と公開する値域を定め、内側の区分との対応は [adapters](./adapters.md) が持つ。
同じ意味と保証を持つ公開の区分は共有し、操作ごとに別の一覧を保守しない。
公開、提携先、所有者自身の画面のように、互換の約束と変わる理由が違う公開先は、別の canonical に分ける。所有者の画面のための束ね（画面ごとの集約）は画面の側の契約に置き、外へ公開した canonical を画面の都合で変えない。

- 実現する: [split-by-change-reason](../../norms/modularity/split-by-change-reason.md)
- 判定:
  - canonical の分け方が core のコンテキストの一覧と機械的に一致し、公開先や互換の単位と食い違っている。
  - 同じ意味の公開の区分が、操作ごとに別の一覧として保守されている。
  - 外へ公開した canonical に、所有者の一つの画面のためだけの操作か項目がある。

## 値の範囲、精度、変種を、契約記述言語の scalar、制約、判別付き直和で書く

値の受理範囲と精度は、契約記述言語の scalar と制約で書く。直和は判別子と各 variant の対応を持つ判別付き直和にする。

- 実現する: [unambiguous-values](../../norms/contracts/unambiguous-values.md)
- 判定:
  - canonical の数値や日時が、範囲と精度の注釈なしに、生成先の既定型に落ちる scalar で書かれている。
  - 判別子のない直和がある。

## 項目を省略できるか（required と optional）と、値に null を許すか（Nullable と NonNullable）を別の軸で指定する

省略は「値を指定しない」、null は「値が無いことを指定する」で、意味が違う。二つを一つの二値に潰さず、binding ごとに表し方を変えない。既定値を持つ任意の入力は、optional かつ NonNullable にする。

- 実現する: [unambiguous-values](../../norms/contracts/unambiguous-values.md)
- 判定:
  - 省略できることを Nullable で表すか、null を許すことを optional で表している。
  - 部分更新の操作で、未指定と null と削除が同じ表現になっている。
  - 同じ入力の省略と null の扱いが、binding によって違う。

## 任意の入力の既定値は canonical に書き、提供側の生成した受理で一度だけ適用する

クライアントは未指定を送り、既定値は提供側の受理処理だけが適用する。codec は既定値を補わない。

- 実現する: [consistent-patterns](../../norms/code/consistent-patterns.md)
- 判定: 既定値が canonical に無く、クライアントの実装か、提供側の複数の箇所にある。

## 取り違えを拒否したい役割は別の型として宣言し、同じ型の別名は alias にする

識別子や量のように同じ表現で役割の違う値は、別の型として宣言する。同じ意味の別名だけが要るときは alias にする。

- 実現する: [meaning-in-types](../../norms/types/meaning-in-types.md)
- 判定:
  - 役割の違う識別子が同じ型で公開され、取り違えた要求が契約の検証を通る。
  - 意味の同じ別名に、変換の要る別の型が作られている。

## 一つの操作が返す範囲は、利用側の一つの仕事を少ない往復で済ませる大きさにし、返す項目の選択で大きさを絞らせる

操作の粒度は、利用側の一つの仕事（画面一枚、処理一件）が何回の往復で済むかで決める。往復の遅れは帯域を増やしても減らず、細かい操作を重ねる契約は遠い回線で遅くなる。往復の数を要素の数に比例させないことは、計測を待たず設計の時点で選ぶ。
関連する資源をまとめて返すと応答が大きくなるので、返す項目の選択か、関連する資源の埋め込みの指定を操作の入力に持たせ、選べる項目と埋め込める関連を定義に列挙する。

- 実現する: [optimize-after-measurement](../../norms/scope/optimize-after-measurement.md)、[bounded-operations](../../norms/apis/bounded-operations.md)
- 判定:
  - 利用側の一つの仕事が、要素ごとの操作の繰り返し（一覧の後に要素ごとの取得）でしか済まない。
  - 返す項目の選択か埋め込みが、定義に列挙されない任意の項目や経路を受ける。

## 頁は opaque な cursor、頁の大きさの既定値と上限、安定した並びで表す

続きは opaque な cursor で表し、クライアントは中身を解釈しない。cursor は、最後に返した要素の並びの値を包み、位置（offset）を包まない。頁の大きさと cursor は optional かつ NonNullable とし、頁の大きさの未指定は既定値、cursor の未指定は最初の頁を意味する。
頁の大きさの既定値と上限を定義に書き、上限を超える指定は上限へ丸める。終端は次の cursor の不在で表す。
並びは安定とし、同値は一意の鍵で順序を固定する。絞り込みと並び替えは、操作の定義で宣言した項目に限る。
総数は既定で返さない。総数の選択を提供する場合は、返す場合と返さない場合の結果の形を定め、選択だけで頁の要素と順序を変えない。
相対日付のような条件は、評価の基準時点と暦の文脈、未指定時の意味を定め、条件本体と分ける。

- 実現する: [consistent-patterns](../../norms/code/consistent-patterns.md)、[stable-pagination](../../norms/apis/stable-pagination.md)、[bounded-operations](../../norms/apis/bounded-operations.md)
- 前提: 頁を持つ操作。
- 判定:
  - cursor の中身をクライアントが組み立てるか解釈している。
  - 同値の並びが一意の鍵で固定されず、頁をまたいで要素が重複か欠落する。
  - 頁の形（cursor、大きさ、終端、総数）が、操作ごとに違う。

## cursor は続きの位置だけを表し、続きの要求も同じ認可を通す

cursor に権限や主体の情報を入れず、cursor を持っていることを権限の根拠にしない。

- 実現する: [evaluate-at-entry](../../norms/authorization/evaluate-at-entry.md)
- 判定: cursor の中身に権限や主体の情報が入り、続きの要求で認可の評価が省かれている。

## 更新の操作は、関心の単位で分けた部分ごとに受け、取得と対の全項目の上書きを作らない

更新は、対象の全体の上書きでなく、関心の単位で分けた部分への操作にし、その部分の desired state を受ける。
変更できない項目は、更新の入力に置かない。

- 実現する: [single-write-path](../../norms/consistency/single-write-path.md)、[illegal-states-unrepresentable](../../norms/types/illegal-states-unrepresentable.md)
- 前提: 複数の利用者や画面が、同じ対象の別の部分を更新しうる操作。
- 判定:
  - 取得の型と同じ形の全項目の上書きの操作が、版を比べずに、別の部分の同時の更新を失わせる。
  - 変更できない項目が更新の入力にあり、検証で弾いている。

## 操作、型、エラーの名前は、契約が表す意味の語彙で付ける

コマンド、query、result、view の別を名前で表す。
HTTP の request と response の語彙を canonical に持ち込まない。

- 実現する: [code-as-documentation](../../norms/code/code-as-documentation.md)、[unified-vocabulary](../../norms/naming/unified-vocabulary.md)
- 判定: canonical の型名に `Request`、`Response`、`Dto` のような媒体の語彙があるか、名前からコマンドと query を見分けられない。

## 公開した契約は追加で進化させ、破壊的な変化は版を分けて期限を決めて移す

互換のある変化は追加で行い、読み手は未知の項目を無視して、無視した項目の名前を記録する。未知の項目を拒むと契約に書いた入口だけは拒んでよいが、event と永続した仕事はこの例外に入れない（[unknown-fields-ignored-and-recorded](../../norms/compatibility/unknown-fields-ignored-and-recorded.md)）。どの変化が互換を壊すかは [keep-contracts-for-real-consumers](../../norms/compatibility/keep-contracts-for-real-consumers.md#誤りやすい点) が持つ。
応答の列挙は、未知の値を受けたときの扱いを定義に書き、値を足す変化を追加として扱えるようにする。
前の版の定義と新しい定義の差を、互換の規則で検査する検証入口を置く（[check-contract-changes](../../norms/compatibility/check-contract-changes.md)）。
破壊的な変化は独立した版として分け、移行の期限を定める。
consumer が併存する間は、受け入れの拡張、既定の切り替え、旧の収縮の順に進める（[incremental-reversible-change](../../norms/change/incremental-reversible-change.md)）。
併存させずに切り替えるときは、関係するすべての consumer の停止と再開の条件を決める。

- 実現する: [keep-contracts-for-real-consumers](../../norms/compatibility/keep-contracts-for-real-consumers.md)、[check-contract-changes](../../norms/compatibility/check-contract-changes.md)、[unknown-fields-ignored-and-recorded](../../norms/compatibility/unknown-fields-ignored-and-recorded.md)
- 判定:
  - 版を分けずに、リクエストの要求を狭めたか、レスポンスの保証を弱めた。
  - 版を分けた破壊的な変化に、移行の期限が無い。
  - 応答の列挙に、未知の値を受けたときの扱いが無い。
  - canonical の変更が、前の版との互換の検査を通らずに取り込まれる。

## 版は期限つきで扱い、URL のパスに刻む恒久的な互換層を作らない

互換は契約の進化と移行の期限で扱い、恒久的な互換ラッパーや互換専用の層を作らない。
移行の期限は公開契約の切り替えのためのものであり、保存した事実の旧版の解釈を撤去する期限にはしない（保存した事実の版は [fact-preserving-migrations](../../norms/migration/fact-preserving-migrations.md)）。

- 実現する: [compatibility-only-for-real-consumers](../../norms/compatibility/compatibility-only-for-real-consumers.md)
- 判定:
  - URL のパスに版を持つ経路が、撤去の条件なしに残っている。
  - 互換専用の層かラッパーが、期限なしに置かれている。
