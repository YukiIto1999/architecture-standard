# canonical 層

canonical は、外へ公開する操作と値の意味の正本である。
操作の入力、識別できる成功と拒否の各結果、結果ごとの値、型のフィールド、直和型のバリアント、値の制約を、媒体に依存しない意味として定める。
公開するイベント（integration event）の型と、そのイベントが表す事実の意味も canonical に置く。どの事実をイベントとして公開するかは [domain-integration-events](../../../concerns/messaging/domain-integration-events.md) が決める。
HTTP のパス、メソッド、ヘッダー、ステータスコードのような媒体の詳細は binding が定める。注釈の置き場は、名前空間やインポートの名前ではなく、定める内容と変わる理由で決める（型の制約や直和型の意味は canonical、wire へのマッピングは binding）。
canonical の記述は、[means/typespec](../../typespec.md) が採用するインターフェース定義言語（IDL）で書く。

## canonical は、公開の変わる理由、公開先、互換を管理する単位で分ける

core のコンテキストに機械的に対応させず、公開する契約の分け方から core の責務を決めない。
host が所有する技術的な操作は、業務の契約と分けて定める。
業務の区分を公開する契約は、選択肢の意味と公開する値域を定める。内側の区分との対応は [adapters](./adapters.md) が定める。
同じ意味と保証を持つ公開の区分は共有し、操作ごとに別の一覧を保守しない。
公開、提携先、所有者自身の画面のように、互換性の約束と変わる理由が違う公開先は、別の canonical に分ける。所有者の画面に合わせた集約は画面の側の契約に置き、外へ公開した canonical を画面の都合で変えない。

- 実現する: [split-by-change-reason](../../../principles/modularity/split-by-change-reason.md)
- 判定:
  - canonical の分け方が core のコンテキストの一覧と機械的に一致し、公開先や互換の単位と食い違っている。
  - 同じ意味の公開の区分が、操作ごとに別の一覧として保守されている。
  - 外へ公開した canonical に、所有者の一つの画面のためだけの操作か項目がある。

## 値の範囲、精度、バリアントを、IDL のスカラー、制約、判別付き直和型で書く

値の受理範囲と精度は、IDL のスカラーと制約で書く。直和型は、判別子と各バリアントの対応を持つ判別付き直和型にする。

- 実現する: [unambiguous-values](../../../principles/types/unambiguous-values.md)
- 判定:
  - canonical の数値や日時が、範囲と精度の注釈なしに、生成先の既定型に落ちるスカラーで書かれている。
  - 判別子のない直和型がある。

## 項目を省略できるか（必須か省略可能か）と、値に `null` を許すか（Nullable と NonNullable）を別の軸で指定する

省略は「値を指定しない」、`null` は「値が無いことを指定する」で、意味が違う。二つを一つの二値に潰さず、binding ごとに表し方を変えない。既定値を持つ任意の入力は、省略可能かつ NonNullable にする。

- 実現する: [unambiguous-values](../../../principles/types/unambiguous-values.md)
- 判定:
  - 省略できることを Nullable で表すか、`null` を許すことを省略可能で表している。
  - 部分更新の操作で、未指定と `null` と削除が同じ表現になっている。
  - 同じ入力の省略と `null` の扱いが、binding によって違う。

## 任意の入力の既定値は canonical に書き、提供側で生成した受け付け処理で一度だけ適用する

クライアントは未指定を送り、既定値は提供側の受け付け処理だけが適用する。codec は既定値を補わない。

- 実現する: [consistent-patterns](../../../principles/code/consistent-patterns.md)
- 判定: 既定値が canonical に無く、クライアントの実装か、提供側の複数の箇所にある。

## 取り違えを拒否したい役割は別の型として宣言し、同じ型の別名はエイリアスにする

識別子や量のように同じ表現で役割の違う値は、別の型として宣言する。同じ意味の別名だけが要るときはエイリアスにする。

- 実現する: [meaning-in-types](../../../principles/types/meaning-in-types.md)
- 判定:
  - 役割の違う識別子が同じ型で公開され、取り違えた要求が契約の検証を通る。
  - 意味の同じ別名に、変換の要る別の型が作られている。

## 一つの操作が返す範囲は、利用者の一つのタスクを少ない往復で済ませる大きさにし、返す項目を選択させて大きさを絞らせる

操作の粒度は、利用者の一つのタスク（画面一枚、処理一件）が何回の往復で済むかで決める。往復の遅延は帯域を増やしても減らず、細かい操作を重ねる契約は遠い回線で遅くなる。往復の数を要素の数に比例させないことは、計測を待たず設計の時点で選ぶ。
関連するリソースをまとめて返すと応答が大きくなる。そのため、返す項目の選択か、関連するリソースの埋め込みの指定を操作の入力に持たせ、選べる項目と埋め込める関連を定義に列挙する。

- 実現する: [optimize-after-measurement](../../../principles/scope/optimize-after-measurement.md)、[bounded-operations](../../../concerns/apis/bounded-operations.md)
- 判定:
  - 利用者の一つのタスクが、要素ごとの操作の繰り返し（一覧の後に要素ごとの取得）でしか済まない。
  - 返す項目の選択か埋め込みが、定義に列挙されない任意の項目や経路を受ける。

## ページは不透明なカーソル、ページの大きさの既定値と上限、安定した並びで表す

続きは不透明なカーソルで表し、クライアントは中身を解釈しない。カーソルには、最後に返した要素の並びの値を含め、位置（offset）を含めない。ページの大きさとカーソルは省略可能かつ NonNullable とし、ページの大きさの未指定は既定値、カーソルの未指定は最初のページを意味する。
ページの大きさの既定値と上限を定義に書き、上限を超える指定は上限へ丸める。終端は次のカーソルの不在で表す。
並びは安定とし、同値は一意のキーで順序を固定する。絞り込みと並び替えは、操作の定義で宣言した項目に限る。
総数は既定で返さない。総数の選択を提供する場合は、返す場合と返さない場合の結果の形を定め、選択だけでページの要素と順序を変えない。
相対日付のような条件は、評価の基準時点と暦の文脈、未指定時の意味を定め、条件本体と分ける。

- 実現する: [consistent-patterns](../../../principles/code/consistent-patterns.md)、[stable-pagination](../../../concerns/apis/stable-pagination.md)、[bounded-operations](../../../concerns/apis/bounded-operations.md)
- 前提: ページを持つ操作。
- 判定:
  - カーソルの中身をクライアントが組み立てるか解釈している。
  - 同値の並びが一意のキーで固定されず、ページをまたいで要素が重複か欠落する。
  - ページの形（カーソル、大きさ、終端、総数）が、操作ごとに違う。

## カーソルは続きの位置だけを表し、続きの要求も同じ認可を通す

カーソルに権限や主体の情報を入れず、カーソルを持っていることを権限の根拠にしない。

- 実現する: [evaluate-at-entry](../../../concerns/authorization/evaluate-at-entry.md)
- 判定: カーソルの中身に権限や主体の情報が入り、続きの要求で認可の評価が省かれている。

## 更新の操作は関心の単位で分けた部分ごとに受け、取得と対になる全項目上書きの操作を作らない

更新は、対象の全体の上書きでなく、関心の単位で分けた部分への操作にし、その部分の望ましい状態を受ける。
変更できない項目は、更新の入力に置かない。

- 実現する: [single-write-path](../../../concerns/consistency/single-write-path.md)、[illegal-states-unrepresentable](../../../principles/types/illegal-states-unrepresentable.md)
- 前提: 複数の利用者や画面が、同じ対象の別の部分を更新しうる操作。
- 判定:
  - 取得の型と同じ形で全項目を上書きする操作が、バージョンを比べずに、別の部分への同時の更新を失わせる。
  - 変更できない項目が更新の入力にあり、検証で弾いている。

## 操作、型、エラーの名前は、契約が表す意味の語彙で付ける

コマンド、クエリ、結果、ビューの別を名前で表す。
HTTP のリクエストとレスポンスの語彙を canonical に持ち込まない。

- 実現する: [names-reveal-effects](../../../principles/naming/names-reveal-effects.md)、[unified-vocabulary](../../../principles/naming/unified-vocabulary.md)
- 判定: canonical の型名に `Request`、`Response`、`Dto` のような媒体の語彙があるか、名前からコマンドとクエリを見分けられない。

## 公開した契約は追加で進化させ、破壊的な変更はバージョンを分けて期限を決めて移行する

互換性のある変更は追加で行い、読み手は未知の項目を無視して、無視した項目の名前を記録する。未知の項目を拒否すると契約に書いたエンドポイントだけは拒否してよいが、イベントと永続化したジョブはこの例外に入れない（[unknown-fields-ignored-and-recorded](../../../concerns/compatibility/unknown-fields-ignored-and-recorded.md)）。どの変更が互換性を壊すかは [keep-contracts-for-real-consumers](../../../concerns/compatibility/keep-contracts-for-real-consumers.md#誤りやすい点) が定める。
応答の列挙は、未知の値を受けたときの扱いを定義に書き、値を足す変更を追加として扱えるようにする。
前のバージョンの定義と新しい定義の差を互換性の規則で検査する、検証のコマンドを置く（[check-contract-changes](../../../concerns/compatibility/check-contract-changes.md)）。
破壊的な変更は独立したバージョンとして分け、移行の期限を定める。
利用者が併存する間は、受け入れの拡張、既定の切り替え、旧形式の廃止の順に進める（[incremental-reversible-change](../../../principles/change/incremental-reversible-change.md)）。
併存させずに切り替えるときは、関係するすべての利用者の停止と再開の条件を決める。

- 実現する: [keep-contracts-for-real-consumers](../../../concerns/compatibility/keep-contracts-for-real-consumers.md)、[check-contract-changes](../../../concerns/compatibility/check-contract-changes.md)、[unknown-fields-ignored-and-recorded](../../../concerns/compatibility/unknown-fields-ignored-and-recorded.md)
- 判定:
  - バージョンを分けずに、リクエストの要件を狭めたか、レスポンスの保証を弱めた。
  - バージョンを分けた破壊的な変更に、移行の期限が無い。
  - 応答の列挙に、未知の値を受けたときの扱いが無い。
  - canonical の変更が、前のバージョンとの互換の検査を通らずに取り込まれる。

## バージョンは期限つきで扱い、URL のパスに刻む恒久的な互換層を作らない

互換は契約の進化と移行の期限で扱い、恒久的な互換ラッパーや互換専用の層を作らない。
移行の期限は公開契約の切り替えのためのものであり、保存した事実の旧バージョンの解釈を撤去する期限にはしない（保存した事実のバージョンは [fact-preserving-migrations](../../../concerns/migration/fact-preserving-migrations.md)）。

- 実現する: [compatibility-only-for-real-consumers](../../../concerns/compatibility/compatibility-only-for-real-consumers.md)
- 判定:
  - URL のパスにバージョンを持つ経路が、撤去の条件なしに残っている。
  - 互換専用の層かラッパーが、期限なしに置かれている。
