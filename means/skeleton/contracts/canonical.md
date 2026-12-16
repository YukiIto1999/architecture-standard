# canonical 層

canonical は、外へ公開する操作と値の意味の正本である。
操作の入力、識別できる成功と拒否の各結果、結果ごとの値、型のフィールド、直和型のバリアント、値の制約を、媒体に依存しない意味として定める。
公開するイベント（integration event）の型と、そのイベントが表す事実の意味も canonical に置く。
HTTP のパス、メソッド、ヘッダー、ステータスコードのような媒体の詳細は binding に置く。注釈の置き場は、名前空間やインポートの名前ではなく、定める内容と変わる理由で決める（型の制約や直和型の意味は canonical、wire へのマッピングは binding）。
canonical は、インターフェース定義言語（IDL）で書く。

## canonical は、公開の変わる理由、公開先、互換を管理する単位で分ける

core のコンテキストに機械的に対応させず、公開する契約の分け方から core の責務を決めない。
host が所有する技術的な操作は、業務の契約と分けて定める。
業務の区分を公開する契約は、選択肢の意味と公開する値域を定め、内側の区分との対応を adapters の層に置く。
同じ意味と保証を持つ公開の区分は共有し、操作ごとに別の一覧を保守しない。
公開、提携先、所有者自身の画面のように、互換性の約束と変わる理由が違う公開先は、別の canonical に分ける。所有者の画面に合わせた集約は画面の側の契約に置き、外へ公開した canonical を画面の都合で変えない。

- 実現する: [split-by-change-reason](../../../principles/modularity/split-by-change-reason.md)
- 判定:
  - canonical の分け方が core のコンテキストの一覧と機械的に一致し、公開先や互換の単位と食い違っている。
  - 同じ意味の公開の区分が、操作ごとに別の一覧として保守されている。
  - 外へ公開した canonical に、所有者の一つの画面のためだけの操作か項目がある。

## 一つの操作が返す範囲は、利用者の一つのタスクを少ない往復で済ませる大きさにし、返す項目を選択させて大きさを絞らせる

操作の粒度は、利用者の一つのタスク（画面一枚、処理一件）が何回の往復で済むかで決める。往復の遅延は帯域を増やしても減らず、細かい操作を重ねる契約は遠い回線で遅くなる。往復の数を要素の数に比例させないことは、計測を待たず設計の時点で選ぶ。
関連するリソースをまとめて返すと応答が大きくなる。そのため、返す項目の選択か、関連するリソースの埋め込みの指定を操作の入力に持たせ、選べる項目と埋め込める関連を定義に列挙する。

- 実現する: [optimize-after-measurement](../../../principles/scope/optimize-after-measurement.md)、[bounded-operations](../../../concerns/apis/bounded-operations.md)
- 判定:
  - 利用者の一つのタスクが、要素ごとの操作の繰り返し（一覧の後に要素ごとの取得）でしか済まない。
  - 返す項目の選択か埋め込みが、定義に列挙されない任意の項目や経路を受ける。

## ページは不透明なカーソル、ページの大きさの既定値と上限、安定した並びで表す

ページの入力と結果の形は canonical に一つ定め、ページを持つすべての操作で使う。
続きは不透明な文字列のカーソルの型で表し、その型に並び順の値、主体、権限の項目を持たせない。ページの大きさとカーソルは省略可能かつ NonNullable とし、ページの大きさの未指定は既定値、カーソルの未指定は最初のページを意味する。
上限を超えるページの大きさの指定は上限へ丸める。終端は次のカーソルの不在で表す。
総数は既定で返さない。総数の選択を提供する場合は、返す場合と返さない場合の結果の形を定め、選択だけでページの要素と順序を変えない。
相対日付のような条件は、評価の基準時点と暦の文脈、未指定時の意味を定め、条件本体と分ける。

- 実現する: [consistent-patterns](../../../principles/code/consistent-patterns.md)、[stable-pagination](../../../concerns/apis/stable-pagination.md)、[bounded-operations](../../../concerns/apis/bounded-operations.md)、[evaluate-at-entry](../../../concerns/authorization/evaluate-at-entry.md)
- 前提: ページを持つ操作。
- 判定:
  - カーソルが、並び順の値、主体、権限を項目に持つ公開の型として定義されている。
  - ページの形（カーソル、大きさ、終端、総数）が、操作ごとに違う。

## 更新の操作は関心の単位で分けた部分ごとに受け、取得と対になる全項目上書きの操作を作らない

canonical の更新の操作は、関心の単位で分けた部分ごとに定め、その部分の望ましい状態を入力の型にする。取得の型と同じ形で全項目を受ける更新の操作は定めない。
変更できない項目は、更新の入力の型に置かない。

- 実現する: [concurrent-write-conflicts](../../../concerns/consistency/concurrent-write-conflicts.md)、[illegal-states-unrepresentable](../../../principles/types/illegal-states-unrepresentable.md)
- 前提: 複数の利用者や画面が、同じ対象の別の部分を更新しうる操作。
- 判定:
  - 更新の操作の入力が、取得の型と同じ形で全項目を受ける。
  - 変更できない項目が更新の入力の型にあり、検証で弾いている。

## 操作、型、エラーの名前は、契約が表す意味の語彙で付ける

コマンド、クエリ、結果、ビューの別を名前で表す。
HTTP のリクエストとレスポンスの語彙を canonical に持ち込まない。

- 実現する: [names-reveal-effects](../../../principles/naming/names-reveal-effects.md)、[unified-vocabulary](../../../principles/naming/unified-vocabulary.md)
- 判定: canonical の型名に `Request`、`Response`、`Dto` のような媒体の語彙があるか、名前からコマンドとクエリを見分けられない。

## 公開した契約は追加で進化させ、破壊的な変更はバージョンを分けて期限を決めて移行する

応答の列挙は、未知の値を受けたときの扱いを定義に書き、値を足す変更を追加として扱えるようにする。
前のバージョンの canonical と新しい canonical の差を互換性の規則で検査する、検証のコマンドを置く。
破壊的な変更は独立したバージョンの canonical として分け、移行の期限を定める。

- 実現する: [keep-contracts-for-real-consumers](../../../concerns/contracts/keep-contracts-for-real-consumers.md)、[check-contract-changes](../../../concerns/contracts/check-contract-changes.md)、[incremental-reversible-change](../../../principles/change/incremental-reversible-change.md)
- 判定:
  - バージョンを分けずに、canonical のリクエストの要件を狭めたか、レスポンスの保証を弱めた。
  - バージョンを分けた破壊的な変更に、移行の期限が無い。
  - 応答の列挙に、未知の値を受けたときの扱いが無い。
  - 検証のコマンドに、前のバージョンの canonical との互換の検査が無い。
