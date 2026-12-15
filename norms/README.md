# norms

norms は、設計、実装、運用で下す判断の基準と既定（規範）を、判断の主題ごとのグループに分けてまとめる。
規範は、前提が成り立つシステムが備えるべき性質（必須）か、判断の基準と技術に依存しない既定のやり方（既定）で、言語や製品に依存しない。
[structure](../structure/README.md)、[tools](../tools/README.md)、[languages](../languages/README.md) の手段は「実現する」で規範を指す。
規律の型、強さ、前提の語彙、関係と衝突の扱いはルートの [README](../README.md) が定める。
グループの README を読み、作業で触れる規範だけを読む。システムの性質から適用される規範を探すときは [前提の索引](./premises.md) を使う。
ここに書かない判断は、目的と規範に照らしてプロジェクトが決める。

## グループ

グループは、規範を判断の問いごとに分けて探しやすくする入口であり、正本の所在や優先順位を決めない。
主題はグループを探す目安である。

| 主題 | グループ | 問い |
|---|---|---|
| 作り方と変え方 | [scope](./scope/README.md) | 何を作り何を作らないか、作るものをどの形と重さにするか |
| 作り方と変え方 | [change](./change/README.md) | 変更をどの順でどの大きさに刻み、決定をいつ下すか |
| 作り方と変え方 | [requirements](./requirements/README.md) | 要件を何から導き、どう書き、仕様の欠陥をどう見つけるか |
| 型と契約 | [types](./types/README.md) | 業務の意味と規則と保証をどの型に持たせるか |
| 型と契約 | [contracts](./contracts/README.md) | 外との契約をどう表し、どこから導くか |
| 型と契約 | [compatibility](./compatibility/README.md) | 契約を変えるとき、誰のために何を保つか |
| 型と契約 | [apis](./apis/README.md) | API（HTTP、RPC、機械が読む出力）で、エラー、ページング、要求の上限、再試行の意味をどう決めるか |
| 構造 | [modularity](./modularity/README.md) | コードの単位をどう分け、依存をどの向きにするか |
| 構造 | [architecture](./architecture/README.md) | コンテキストとデプロイの単位をどう切り、単位の間をどうつなぐか |
| 構造 | [tenancy](./tenancy/README.md) | 顧客（テナント）をどの層でどう分け、受け入れてから外すまでをどう扱うか |
| 副作用と失敗 | [effects](./effects/README.md) | 副作用をどこに置き、どう表すか |
| 副作用と失敗 | [failures](./failures/README.md) | 失敗と欠陥とキャンセルをどう分けて表すか |
| 副作用と失敗 | [concurrency](./concurrency/README.md) | 並行実行の所有、終了、キャンセル、共有をどう決めるか |
| データ | [facts](./facts/README.md) | 事実の正本、導出、保持、訂正、期間をどう決めるか |
| データ | [consistency](./consistency/README.md) | 書き込みの判断と不変条件と結果を、どのデータに基づき、どの単位で確定するか |
| データ | [persistence](./persistence/README.md) | スキーマ（テーブルとファイル、キー、制約）と物理的な最適化、データストア製品の数をどう決めるか |
| データ | [migration](./migration/README.md) | スキーマとデータストアをどう移行するか |
| データ | [caching](./caching/README.md) | キャッシュをいつ置き、古さと無効化をどう扱うか |
| データ | [time](./time/README.md) | 時刻、日付、タイムゾーン、暦をどう持ち、どう計算するか |
| データ | [pipelines](./pipelines/README.md) | データを取り込み、範囲ごとに処理し、検査して他者へ公開する流れをどう組むか |
| 連携 | [messaging](./messaging/README.md) | 非同期の連携（イベント、受信、配信、デッドレターキュー）をどう作るか |
| 連携 | [idempotency](./idempotency/README.md) | 重複した要求と再実行をどう見分け、副作用が一度だけ起きるようにするか |
| 連携 | [workflow](./workflow/README.md) | 複数のステップにまたがる進行をどう調整し、止まった後にどう続けるか |
| 連携 | [resilience](./resilience/README.md) | リモートの依存先の障害と過負荷にどう耐えるか |
| 運用 | [lifecycle](./lifecycle/README.md) | 起動、停止、ヘルスチェック（liveness と readiness）をどう扱うか |
| 運用 | [configuration](./configuration/README.md) | 環境、顧客、時期で変わる値と知識をどこに置き、どう渡すか |
| 運用 | [observability](./observability/README.md) | 何をどの形で観測し、業務とどう切り離すか |
| 運用 | [reliability](./reliability/README.md) | 可用性と復旧の目標を何で決め、どう守り、どう気づき、失ったものをどう取り戻すか |
| 運用 | [delivery](./delivery/README.md) | 変更を稼働するシステムの利用者へどう段階的に届け、どう止めて戻すか |
| 運用 | [performance](./performance/README.md) | 性能をどう測り、性能の劣化をどう見つけ、容量をどれだけ用意するか |
| セキュリティ | [security](./security/README.md) | 脅威モデル、攻撃対象領域、通信、権限、暗号、インジェクションへの対策をどう決めるか |
| セキュリティ | [supply-chain](./supply-chain/README.md) | 依存と成果物の出所と改ざんをどう防ぐか |
| セキュリティ | [authentication](./authentication/README.md) | 主体をどう確かめ、セッションをどう持つか |
| セキュリティ | [authorization](./authorization/README.md) | 誰に何を許し、どこで判定するか |
| セキュリティ | [secrets](./secrets/README.md) | シークレットをどう保存し、渡し、無効にするか |
| セキュリティ | [privacy](./privacy/README.md) | 個人情報をどこまで持ち、いつ消し、漏れたらどうするか |
| セキュリティ | [audit-trail](./audit-trail/README.md) | 説明責任のための証跡をどう残すか |
| UI | [experience](./experience/README.md) | 利用者が判断し操作する UI をどう組むか |
| UI | [accessibility](./accessibility/README.md) | 誰もが使える UI にするために何を満たすか |
| UI | [localization](./localization/README.md) | 文言の言語と、日付、数、通貨、名前、住所の書式の地域をどう持ち、どう選ぶか |
| UI | [notifications](./notifications/README.md) | 利用者の作業の外から送る知らせを、何を、どの経路で、どれだけ、どの形で送るか |
| 検証 | [verification](./verification/README.md) | 何をどの技法とどの期待値で確かめ、何を受入の判定に使うか |
| AI モデル | [ai](./ai/README.md) | LLM か学習したモデルをシステムに組み込むかを何で決め、どう評価し、置き換え、観測し、守るか |
| 業務の型 | [business](./business/README.md) | 業種をまたいで繰り返す業務の型（金額の丸めと按分、通貨、お金の残高、照合、会計への受け渡し、在庫、返品、追跡、業務の法令、法令が求める時間の記録）をどうシステムに持たせるか |
| 表現 | [naming](./naming/README.md) | 識別子をどう名付けるか |
| 表現 | [code](./code/README.md) | コードの書き方と注釈で、意味と理由をどう伝えるか |
| 表現 | [documentation](./documentation/README.md) | 文書と決定の記録をどこにどう置くか |

## グループどうしの関係

- 包含: [security](./security/README.md) は、[authentication](./authentication/README.md)、[authorization](./authorization/README.md)、[secrets](./secrets/README.md)、[privacy](./privacy/README.md)、[supply-chain](./supply-chain/README.md) を包む上位のグループである。[audit-trail](./audit-trail/README.md) は security と接するが下位ではない。[accessibility](./accessibility/README.md) は [experience](./experience/README.md) の最低保証であり、experience の規範はその上に足す。
- 語彙の正本: キャンセル、期限、待ち合わせ（join）、終了、リソースの語は [concurrency](./concurrency/README.md) が定め、[effects](./effects/README.md)、[failures](./failures/README.md)、[observability](./observability/README.md)、[lifecycle](./lifecycle/README.md) はそれを参照する。データを分ける語（リソース、業務事実、期間、導出データなど）は [facts](./facts/README.md) が定める。
- データ: [persistence](./persistence/README.md) は facts の判断をスキーマと物理的な最適化に詳細化する。[consistency](./consistency/README.md) は書き込みの判断とコミットを、[migration](./migration/README.md) はスキーマとデータストアの移行を、[caching](./caching/README.md) は正本と同じコミットで更新しない短命な導出データを扱う。migration は [change](./change/README.md) の段階的で戻せる変更を詳細化する。[pipelines](./pipelines/README.md) は、他者が使うデータセットを作る流れを扱い、再実行しても副作用が一度だけ起きるようにする方法を idempotency から、定時の起動を workflow から受け継ぐ。
- 副作用が一度だけ起きるようにする: 実行が少なくとも一度起きることを前提に、副作用が一度だけ起きるようにするモデルは [idempotency](./idempotency/README.md) が中心に定める。consistency は記録を同じコミットに含める点を、[messaging](./messaging/README.md) はコミット後の副作用とデッドレターキューを、[resilience](./resilience/README.md) は再試行の階層と上限を、[workflow](./workflow/README.md) は進行の状態と補償を扱い、そのモデルを適用する点だけを書く。冪等キーも照会手段も無い副作用で結果が不明なとき、重複と欠落のどちらを許すかは [unverifiable-effect-outcome](./idempotency/unverifiable-effect-outcome.md) が副作用ごとに一か所で決める。再試行、コミット後の配信、デッドレターキューからの再投入はその決定に従う。
- 対立: 観測は業務を止めない（observability）が、証跡は観測ではなく業務と同じコミットで確定する（audit-trail）。観測に載せる文脈の豊かさと個人情報の最小化がぶつかるときは privacy を優先する。
