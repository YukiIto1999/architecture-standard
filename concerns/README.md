# concerns

concerns は、対象が一部のシステムにしか無い関心の規範を、関心ごとのディレクトリに置く。
関心の README の `前提` が成り立ち、システムがその `対象` を持つときに、その関心の規範を読む。規範の実効の前提は、README の前提と規範の前提の両方である。
関心の README の冒頭の段落は、その関心で守るものと最適化するもの（原理）を述べる。
どのシステムにもある対象の規範は [principles](../principles/README.md) にあり、関心の規範はそれを `根拠` で指してよいが、逆は指さない。
強さ、前提の語彙、関係と衝突の扱いはルートの [README](../README.md) が、規範の書き方は [CONTRIBUTING](../CONTRIBUTING.md#規律の型) が定める。

## 関心

<!-- generated:begin -->

| 関心 | 前提 | 対象 |
|---|---|---|
| [accessibility](./accessibility/README.md) | `UI: ターミナル / GUI` | 障害のある人を含む誰もが UI と配る文書を操作し識別できること |
| [ai](./ai/README.md) | 常に | LLM か学習したモデルを組み込むかの判断と、組み込んだモデルの評価、切り替え、観測、防御 |
| [alerting](./alerting/README.md) | 常に | 動き続けるプロセスか定時の処理の異常に、人がどの信号でいつ気づくか |
| [apis](./apis/README.md) | 常に | プロセスの境を越えて機械が呼ぶ操作の意味と限界の示し方と、他者の API の呼び方 |
| [audit-trail](./audit-trail/README.md) | 常に | 誰が何をしたかの、説明責任と事後の調査のための証跡 |
| [authentication](./authentication/README.md) | `利用者: 特定の人 / 不特定多数` か `呼び出し元: 別プロセスか別マシン` | 要求の主体の確かめ方と、確かめた結果の保ち方 |
| [authorization](./authorization/README.md) | 常に | 保護する操作と対象へのアクセスを誰に許し、どこで判定するか |
| [caching](./caching/README.md) | 常に | 正本と同じコミットで更新しないコピー（キャッシュ、メモ、レプリカ）の古さと無効化 |
| [compatibility](./compatibility/README.md) | `外部の利用者: いる` | 契約を変えるときに誰のために何を保つか |
| [concurrency](./concurrency/README.md) | 常に | 並行に動く実行の所有、終わらせ方、共有 |
| [configuration](./configuration/README.md) | 常に | 環境、顧客、時期で変わる値と知識の置き場、解決、渡し方 |
| [consistency](./consistency/README.md) | 常に | 書き込みの判断、不変条件、結果をどのデータに基づきどの単位で確定するか |
| [contracts](./contracts/README.md) | `外部の利用者: いる` か `呼び出し元: 別プロセスか別マシン` | 外部と結ぶ契約の表し方と出所 |
| [cryptography](./cryptography/README.md) | 常に | 通信と保存のデータを暗号でどの層でどう守るか |
| [distribution](./distribution/README.md) | `配布: する` | 所有者が運用しないマシンへ渡す成果物の出所、改ざんの検出、公開した版、修正の届け方 |
| [idempotency](./idempotency/README.md) | 常に | 重複した要求と再実行の見分けと、副作用を一度だけにすること |
| [interaction](./interaction/README.md) | `UI: ターミナル / GUI` | 利用者の操作の受け方と応え方、誤りの防ぎ方と戻し方、使いやすさの評価、操作手順の文書 |
| [ledgers](./ledgers/README.md) | 常に | お金と物の量の端数、和、動きの記録からの導出と追跡 |
| [lifecycle](./lifecycle/README.md) | 常に | プロセスの起動、停止、ヘルスチェック |
| [localization](./localization/README.md) | `UI: ターミナル / GUI` | 文言の言語と字形、日付、数、通貨、名前、住所の書式の地域 |
| [messaging](./messaging/README.md) | 常に | 非同期の連携（イベント、受信、配送、デッドレターキュー） |
| [migration](./migration/README.md) | `永続データ: 作り直せる / 作り直せない` | 保存したデータのスキーマと置き場の移し方 |
| [notifications](./notifications/README.md) | 常に | 利用者の作業の外から利用者へ送る知らせの中身、経路、量、形 |
| [observability](./observability/README.md) | 常に | 何をどの形で観測し、観測を業務とどう切り離すか |
| [persistence](./persistence/README.md) | `永続データ: 作り直せる / 作り直せない` か `正本の所在: システム外` | プロセスの外に残すデータのスキーマ（表とファイル、キー、制約）、データストア、問い合わせ |
| [pipelines](./pipelines/README.md) | 常に | データを取り込み、範囲ごとに処理し、検査して公開する流れ |
| [presentation](./presentation/README.md) | `UI: ターミナル / GUI` | 画面に何をどこにどの順と形で見せるか |
| [privacy](./privacy/README.md) | `個人情報: 含む` | 本人以外の個人情報の目的と根拠、保持、提供、消去、漏えい |
| [recovery](./recovery/README.md) | 常に | データ、デプロイ先、ドメインを失っても取り戻すための備え |
| [resilience](./resilience/README.md) | 常に | リモートの依存先の障害と過負荷への耐え方 |
| [retention](./retention/README.md) | `永続データ: 作り直せない` | 残す事実を変えずに保ち、締めた期間を訂正し、期限で消すこと |
| [secrets](./secrets/README.md) | 常に | シークレットの保存、受け渡し、差し替え、無効化 |
| [service-levels](./service-levels/README.md) | 常に | 利用者から見た可用性と性能の目標の決め方、測り方、満たし方 |
| [tenancy](./tenancy/README.md) | `テナント: 複数` | 顧客の単位の分け方、識別、受け入れから外すまで |
| [threats](./threats/README.md) | 常に | どの資産をどの攻撃者から守るかと、対策の重さと攻撃対象領域 |
| [time](./time/README.md) | 常に | 時刻、日付、タイムゾーン、暦の保持と計算 |
| [untrusted-input](./untrusted-input/README.md) | 常に | 信頼境界の外から来る入力と要求の受け方と扱い方 |
| [vulnerabilities](./vulnerabilities/README.md) | 常に | 自分のシステムの脆弱性の発見、受付、法定の報告（依存の既知の脆弱性は dependencies、配布物への修正の届け方は distribution） |
| [workflow](./workflow/README.md) | 常に | 複数のステップにまたがる進行の調整と、止まった後の再開 |

<!-- generated:end -->

## グループどうしの関係

- 語彙の正本: キャンセル、期限、待ち合わせ（join）、終了、リソースの語は [concurrency](./concurrency/README.md) が定め、[effects](../principles/effects/README.md)、[failures](../principles/failures/README.md)、[observability](./observability/README.md)、[lifecycle](./lifecycle/README.md) はそれを参照する。データを分ける語（リソース、業務事実、期間、導出データなど）は [data](../principles/data/README.md) が定める。
- データ: [persistence](./persistence/README.md) は data の判断をスキーマと物理的な最適化に詳細化する。[consistency](./consistency/README.md) は書き込みの判断とコミットを、[migration](./migration/README.md) は保存したデータのスキーマと置き場の移行を、[caching](./caching/README.md) は正本と同じコミットで更新しないコピーを扱う。migration の規範は、[change](../principles/change/README.md) の段階的で戻せる変更の規範を、保存したデータの移行として詳細化する。[pipelines](./pipelines/README.md) は、他者が使うデータセットを作る流れを扱い、再実行しても副作用が一度だけ起きるようにする方法を idempotency から、定時の起動を workflow から受け継ぐ。
- 副作用が一度だけ起きるようにする: 実行が少なくとも一度起きることを前提に、副作用が一度だけ起きるようにするモデルは [idempotency](./idempotency/README.md) が中心に定める。consistency は記録を同じコミットに含める点を、[messaging](./messaging/README.md) はコミット後の副作用とデッドレターキューを、[resilience](./resilience/README.md) は再試行の階層と上限を、[workflow](./workflow/README.md) は進行の状態と補償を扱い、そのモデルを適用する点だけを書く。冪等キーも照会手段も無い副作用で結果が不明なとき、重複と欠落のどちらを許すかは [unverifiable-effect-outcome](./idempotency/unverifiable-effect-outcome.md) が副作用ごとに一か所で決める。再試行、コミット後の配信、デッドレターキューからの再投入はその決定に従う。
- 対立: 観測は業務を止めない（observability）が、証跡は観測ではなく業務と同じコミットで確定する（audit-trail）。観測に載せる文脈の豊かさと個人情報の最小化がぶつかるときは privacy を優先する。
