# norms

norms は、設計、実装、運用で下す判断の基準と既定（規範）を、判断の主題ごとの群に分けて持つ。
規範は、前提が成り立つ系が持つべき性質（必須）か、判断の基準と技術に依らない既定のやり方（既定）で、言語や製品に依らない。
[structure](../structure/README.md)、[tools](../tools/README.md)、[languages](../languages/README.md) の手段は「実現する」で規範を指す。
規律の型、強さ、前提の語彙、関係と衝突の扱いは root の [README](../README.md) が定める。
群の README を読み、作業で触れる規範だけを読む。系の性質から効く規範を引くときは [前提の索引](./premises.md) を使う。
ここに書かない判断は、目的と規範に照らしてプロジェクトが決める。

## 群

群は判断の問いで分けた探す入口で、正本の所在や優先を変えない。
主題は群を探す目安である。

| 主題 | 群 | 問い |
|---|---|---|
| 作り方と変え方 | [scope](./scope/README.md) | 何を作り何を作らないか、作るものをどの形と重さにするか |
| 作り方と変え方 | [change](./change/README.md) | 変更をどの順でどの大きさに刻み、決定をいつ下すか |
| 作り方と変え方 | [requirements](./requirements/README.md) | 要件を何から導き、どう書き、仕様の欠陥をどう見つけるか |
| 型と契約 | [types](./types/README.md) | 業務の意味と規則と保証をどの型に持たせるか |
| 型と契約 | [contracts](./contracts/README.md) | 外との契約をどう表し、どこから導くか |
| 型と契約 | [compatibility](./compatibility/README.md) | 契約を変えるとき、誰のために何を保つか |
| 型と契約 | [apis](./apis/README.md) | 呼び出しの面（HTTP、RPC、機械が読む出力）で、誤り、頁、要求の上限、再試行の意味をどう決めるか |
| 構造 | [modularity](./modularity/README.md) | コードの単位をどう分け、依存をどの向きにするか |
| 構造 | [architecture](./architecture/README.md) | コンテキストと配備の単位をどう切り、単位の間をどうつなぐか |
| 構造 | [tenancy](./tenancy/README.md) | 顧客（tenant）をどの層でどう分け、受け入れてから外すまでをどう扱うか |
| 効果と失敗 | [effects](./effects/README.md) | 副作用をどこに置き、どう表すか |
| 効果と失敗 | [failures](./failures/README.md) | 失敗と欠陥と取り消しをどう分けて表すか |
| 効果と失敗 | [concurrency](./concurrency/README.md) | 並行の実行の所有、終了、取り消し、共有をどう決めるか |
| データ | [facts](./facts/README.md) | 事実の正本、導出、保持、訂正、期間をどう決めるか |
| データ | [consistency](./consistency/README.md) | 書き込みの判断と不変条件と結果を、何の上でどの単位で確定するか |
| データ | [persistence](./persistence/README.md) | 保存の形（関係とファイル、キー、制約、物理の最適化）と、データストアの製品の数をどう決めるか |
| データ | [migration](./migration/README.md) | 保存の形と置き場をどう移すか |
| データ | [caching](./caching/README.md) | 写しをいつ置き、古さと無効化をどう閉じるか |
| データ | [time](./time/README.md) | 時刻、日付、時刻帯、暦をどう持ち、どう計算するか |
| データ | [pipelines](./pipelines/README.md) | データを取り込み、範囲ごとに処理し、検査して他者へ公開する流れをどう組むか |
| 連携 | [messaging](./messaging/README.md) | 非同期の連携（event、受信、配送、行き止まり）をどう作るか |
| 連携 | [idempotency](./idempotency/README.md) | 重複した要求と再実行をどう見分け、効果を一度分にするか |
| 連携 | [workflow](./workflow/README.md) | 複数の段にまたがる進行をどう調整し、止まった後にどう続けるか |
| 連携 | [resilience](./resilience/README.md) | 遠隔の依存の障害と過負荷にどう耐えるか |
| 運用 | [lifecycle](./lifecycle/README.md) | 起動、停止、生存と準備をどう扱うか |
| 運用 | [configuration](./configuration/README.md) | 環境、顧客、時期で変わる値と知識をどこに置き、どう渡すか |
| 運用 | [observability](./observability/README.md) | 何をどの形で観測し、業務とどう切り離すか |
| 運用 | [reliability](./reliability/README.md) | 可用性と復旧の目標を何で決め、どう守り、どう気づき、失ったものをどう取り戻すか |
| 運用 | [delivery](./delivery/README.md) | 変更を稼働する系の利用者へどう段階的に届け、どう止めて戻すか |
| 運用 | [performance](./performance/README.md) | 性能をどう測り、退行をどう見つけ、容量をどれだけ用意するか |
| セキュリティ | [security](./security/README.md) | 攻撃面、伝送、権限、暗号、解釈系への入力をどう守るか |
| セキュリティ | [supply-chain](./supply-chain/README.md) | 依存と成果物の出所と改竄をどう防ぐか |
| セキュリティ | [authentication](./authentication/README.md) | 主体をどう確かめ、セッションをどう持つか |
| セキュリティ | [authorization](./authorization/README.md) | 誰に何を許し、どこで判定するか |
| セキュリティ | [secrets](./secrets/README.md) | 秘密をどう保存し、渡し、失効させるか |
| セキュリティ | [privacy](./privacy/README.md) | 個人情報をどこまで持ち、いつ消し、漏れたらどうするか |
| セキュリティ | [audit-trail](./audit-trail/README.md) | 説明責任のための証跡をどう残すか |
| 利用者面 | [experience](./experience/README.md) | 利用者が判断し操作する面をどう組むか |
| 利用者面 | [accessibility](./accessibility/README.md) | 誰もが使える面にするために何を満たすか |
| 利用者面 | [localization](./localization/README.md) | 文言の言語と、日付、数、通貨、名前、住所の書式の地域をどう持ち、どう選ぶか |
| 利用者面 | [notifications](./notifications/README.md) | 利用者の作業の外から送る知らせを、何を、どの経路で、どれだけ、どの形で送るか |
| 検証 | [verification](./verification/README.md) | 何をどの技法とどの期待値で確かめ、何を受入の判定に使うか |
| 確率的な部品 | [ai](./ai/README.md) | LLM か学習した model を系に入れるかを何で決め、どう評価し、替え、観測し、守るか |
| 業務の型 | [business](./business/README.md) | 業種をまたいで繰り返す業務の型（金額の丸めと按分、通貨、お金の残高、照合、会計への受け渡し、在庫、返品、追跡、業務の法令、法令が求める時間の記録）をどう系に持たせるか |
| 表現 | [naming](./naming/README.md) | 識別子をどう名付けるか |
| 表現 | [code](./code/README.md) | コードの書き方と注釈で、意味と理由をどう伝えるか |
| 表現 | [documentation](./documentation/README.md) | 文書と決定の記録をどこにどう置くか |

## 群どうしの関係

- 包含: [security](./security/README.md) は、[authentication](./authentication/README.md)、[authorization](./authorization/README.md)、[secrets](./secrets/README.md)、[privacy](./privacy/README.md)、[supply-chain](./supply-chain/README.md) の上位の枠である。[audit-trail](./audit-trail/README.md) は security と接するが下位ではない。[accessibility](./accessibility/README.md) は [experience](./experience/README.md) の最低保証であり、experience の規範はその上に足す。
- 語彙の正本: 取り消し、期限、合流、終了、資源の語は [concurrency](./concurrency/README.md) が定め、[effects](./effects/README.md)、[failures](./failures/README.md)、[observability](./observability/README.md)、[lifecycle](./lifecycle/README.md) はそれを参照する。データを分ける語（リソース、業務事実、期間、控えなど）は [facts](./facts/README.md) が定める。
- データ: [persistence](./persistence/README.md) は facts の判断を保存の形に詳細化する。[consistency](./consistency/README.md) は書き込みの判断とコミットを、[migration](./migration/README.md) は保存の形と置き場の移し方を、[caching](./caching/README.md) は正本と同じコミットで更新しない短命な控えを扱う。migration は [change](./change/README.md) の段階的で戻せる変更を詳細化する。[pipelines](./pipelines/README.md) は、他者が使うデータセットを作る流れを扱い、その再実行の一度化を idempotency から、定時の起動を workflow から受ける。
- 効果の一度化: 少なくとも一度の実行を前提にして効果を一度分にするモデルは [idempotency](./idempotency/README.md) が中心に持つ。consistency は記録を同じコミットに含める点を、[messaging](./messaging/README.md) はコミットの後の効果と行き止まりを、[resilience](./resilience/README.md) は再試行の階層と上限を、[workflow](./workflow/README.md) は進行の状態と補償を持ち、そのモデルを当てる点だけを書く。鍵も照会も無い効果の結果不明で重複と欠落のどちらを許すかは [unverifiable-effect-outcome](./idempotency/unverifiable-effect-outcome.md) が効果ごとに一か所で決め、再試行、コミットの後の配送、行き止まりからの再投入はその決定に従う。
- 対立: 観測は業務を止めない（observability）が、証跡は観測ではなく業務と同じコミットで確定する（audit-trail）。観測に載せる文脈の豊かさと個人情報の最小化がぶつかるときは privacy を優先する。
