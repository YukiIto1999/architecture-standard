# concerns

concerns は、対象が一部のシステムにしか無い関心の規範を、関心ごとのディレクトリに置く。
関心の README の `前提` が成り立ち、システムがその `対象` を持つときに、その関心の規範を読む。規範の実効の前提は、README の前提と規範の前提の両方である。
関心の README の冒頭の段落は、その関心で守るものと最適化するもの（原理）を述べ、`対象` は隣の主題・関心との境を名で示す。
規範は言語や製品を名指さず、技術に依らない既定のやり方まで本文に書く。

## 関心

<!-- generated:begin -->

| 関心 | 前提 | 対象 |
|---|---|---|
| [accessibility](./accessibility/README.md) | `UI: ターミナル / GUI` か `利用者: 特定の人 / 不特定多数` | 障害のある人を含む誰もが UI と配る文書を操作し識別できること（利用者の操作への応え方は interaction、画面に見せるものの選び方は presentation） |
| [ai](./ai/README.md) | 常に | LLM か学習したモデルを組み込むかの判断と、組み込んだモデルの評価、切り替え、観測、権限と操作の制限、出力の扱い（期待値の独立は verification、依存先の呼び出しの期限と再試行は resilience、インタープリターへの入力の扱いは untrusted-input、主体の権限は authorization、境界でのパースは types） |
| [alerting](./alerting/README.md) | `実行形態: 常駐 / 定時起動` | 動き続けるプロセスか定時の処理の異常に、運用担当者がどの信号でいつ気づくか（利用者へ送る知らせは notifications、目標とエラーバジェットの決め方は service-levels、観測の出力の形は observability） |
| [apis](./apis/README.md) | 常に | プロセスの境を越えて機械が呼ぶ操作の意味と限界（宣言する副作用、失敗の返し方、要求と結果の大きさ、ページ、一括の操作の成否）の示し方と、他者のシステムの自動の利用の仕方（契約の型と出所と、契約を変えるときに何を保つかは contracts、重複した要求の見分け方は idempotency、依存先の障害と過負荷への耐え方と流入の拒否は resilience、自分が取得される側の防御は untrusted-input、処理の結末の分け方と表し方は failures） |
| [audit-trail](./audit-trail/README.md) | 常に | 説明責任と事後の調査のための、操作、セキュリティイベント、個人情報の閲覧の証跡（観測のためのログとトレースは observability、証跡に載せてよい個人情報と保持の期限は privacy、拒否の応答は authorization、期限を過ぎた事実の消し方は retention） |
| [authentication](./authentication/README.md) | 常に | 要求の主体の確かめ方と、確かめた結果の保ち方（主体に操作と対象を許可するかは authorization、資格情報の保管と寿命は secrets、守る資産と想定する攻撃者は threats） |
| [authorization](./authorization/README.md) | 常に | 保護する操作と対象へのアクセスを誰に許し、どこで判定するか（テナントの分離は tenancy、主体の特定は authentication、説明責任のために記録が必要な拒否は audit-trail） |
| [caching](./caching/README.md) | 常に | 正本と同じコミットで更新しないコピー（キャッシュ、メモ、レプリカ）の古さ、無効化、読み手への保証（導出データの置き方と作り直しは data、書き込みの判断に使うデータは consistency、コピーの置き場の選択は persistence、プロセス内で共有する可変な状態の同期は concurrency、正本を読む負荷の受け入れは resilience） |
| [concurrency](./concurrency/README.md) | 常に | 並行に動く実行の所有、終わらせ方、共有（副作用の置き場と表し方は effects、処理の結末の分け方と表し方は failures、上限に達したときの拒否と一回の実行の中の再試行は resilience、停止をまたぐ再試行と再開は workflow、性能のための並列化は扱わない） |
| [configuration](./configuration/README.md) | 常に | 環境、顧客、時期で変わる値と知識の置き場、解決、渡し方（シークレットの値と参照は secrets、検証に失敗した起動を止めることは lifecycle） |
| [consistency](./consistency/README.md) | 常に | 書き込みの判断、不変条件、結果を、どのデータに基づき、どの単位で確定するか（事実の正本と導出データの分け方は data、保存の形と制約は persistence、遅れて更新されるコピーから読ませる経路の保証は caching、コミットの後に外部へ及ぼす副作用は messaging、重複の判別は idempotency、補償と停止をまたぐ進行は workflow、実行の所有とキャンセルは concurrency） |
| [contracts](./contracts/README.md) | 常に | 契約、保存形式、メッセージの形をどう表し、両端のコードをどこから導き、形を変えるときに誰のために何を保ち、いつ古い形をやめるか（変更の刻み方は change、値の範囲と精度と不在の表し方は types、契約の上で操作の意味と限界をどう示すかは apis、イベントの配送と消費は messaging、保存したデータのスキーマと置き場の移し方は migration） |
| [cryptography](./cryptography/README.md) | 常に | 暗号の方式と実装の選び方、通信の暗号化、保存データの暗号化のレイヤーと復号の権限（鍵とシークレットの保管、受け渡し、ローテーション、破棄は secrets、守る資産と想定する攻撃者は threats） |
| [distribution](./distribution/README.md) | `配布: する` | 所有者が運用しないマシンへ渡す成果物の出所、改ざんの検出、公開した版、修正の届け方（取り込む依存とビルドの入力の採否と出所は dependencies、自分のシステムの脆弱性の発見と報告の受付は vulnerabilities、守る資産と想定する攻撃者は threats） |
| [idempotency](./idempotency/README.md) | 常に | 重複した要求と再実行の見分けと、副作用を一度だけにすること（記録を状態と同じコミットに含めることは consistency、コミットの後の副作用とデッドレターキューは messaging、再試行の階層と上限は resilience、進行の状態と補償は workflow） |
| [interaction](./interaction/README.md) | `UI: ターミナル / GUI` | 利用者の操作の受け方と応え方、誤りの防ぎ方と戻し方、使いやすさの評価（画面に何をどこにどの順で見せるかは presentation、障害のある人を含む誰もが使えるための基準は accessibility、文言の言語と地域の書式は localization、利用者へ送る通知は notifications、手順書の書き方は documentation） |
| [ledgers](./ledgers/README.md) | `金額: 扱う` か `在庫: 扱う` | お金と物の量の端数、和、動きの記録からの導出と追跡（十進の桁で意味が決まる値の表し方とルールを型の操作に閉じ込めることは types、業務事実の記録と導出は data、業務ルールをシステム間で共有するかは scope、営業日と締め日の暦の計算と法令が求める時間の記録は time、締めた期間の訂正と保持は retention、システムに要求を課す法令の追跡は requirements、訂正と削除の履歴は audit-trail、起票と承認の分離は authorization） |
| [lifecycle](./lifecycle/README.md) | 常に | プロセスの起動、停止、ヘルスチェック（停止時のキャンセルと待ち合わせの意味は concurrency、再実行の冪等性は idempotency、停止をまたぐ進行と再試行の状態は workflow、スキーマの切り替えは migration、設定の検証は configuration） |
| [localization](./localization/README.md) | `UI: ターミナル / GUI` か `ロケール: 複数` | 文言の言語と字形、日付、数、通貨、名前、住所の書式の地域（文言に使う語の選び方は presentation、システム間で渡す値の表現は types、暦の日付と時刻の持ち方は time、利用者の入力の表記揺れの正規化は interaction） |
| [messaging](./messaging/README.md) | 常に | 非同期の連携（イベント、受信、配送、デッドレターキュー）と、コミットした状態に伴う外部への副作用を起こす時点（消費と再実行の重複の見分けは idempotency、複数のステップにまたがる進行の所有と再開は workflow、副作用をコアの外のどこに置くかは effects、イベントの形の変え方は contracts、受信の送信元の確かめ方は authentication、連携を同期の呼び出しにするかイベントにするかの選択とコンテキストの境界と関係とデプロイの単位の切り方は architecture） |
| [migration](./migration/README.md) | `永続データ: 作り直せる / 作り直せない` | 保存したデータのスキーマと置き場の移し方（コードと設定の変更の進め方は change、システム間で渡す契約とイベントのバージョンは contracts、残す事実を書き換えないことは retention） |
| [notifications](./notifications/README.md) | 常に | 利用者の作業の外から利用者へ送る知らせの中身、経路、量、形（システムの障害を運用担当者へ知らせるアラートは alerting、画面内の操作に対する反応は interaction、送信を業務の確定後の副作用として扱うことは messaging、宛先と通知記録に含まれる個人情報は privacy） |
| [observability](./observability/README.md) | 常に | 観測の出力の形、観測と業務の切り離し、一つの実行に付随してレイヤーとプロセスを越えるメタデータ（トレース、相関 ID、期限、キャンセルのシグナル）の作り方と伝え方（期限とキャンセルの意味と下流への伝播は concurrency、観測に載せてよい個人情報は privacy、利用者から見た目標の指標と性能の計測は service-levels、人を呼ぶアラートとシステムの外からの監視は alerting、業務の事実は messaging、説明責任の証跡は audit-trail） |
| [persistence](./persistence/README.md) | `永続データ: 作り直せる / 作り直せない` か `正本の所在: システム外` | プロセスの外に残すデータの保存の形（表とファイル、キー、制約）、データストアの製品の数、問い合わせの数、物理の最適化、受け取った原本、文字列の比べ方（情報の分け方と正本は data、値と型の意味は types、一つのコミットに含めるものと書き込みの経路は consistency、構造と置き場の移行は migration、正本と同じコミットで更新しないコピーは caching、残す事実の保持と訂正と消去は retention、個人情報の保持と消去の契約は privacy、テナントの分離は tenancy） |
| [pipelines](./pipelines/README.md) | 常に | データを取り込み、範囲ごとに処理し、検査して公開する流れ（再実行の副作用を一度だけにするモデルは idempotency、定時の起動と過ぎた予定と重なりは workflow、導出データの作り直しは data、受け取った原本の保ち方は persistence、データセットの形の互換性を壊す変更の検出は contracts、活動の時刻と記録の時刻の区別は time） |
| [presentation](./presentation/README.md) | `UI: ターミナル / GUI` | 画面に何をどこにどの順と形で見せるか（利用者の操作への応え方と誤りの防ぎ方は interaction、障害のある人を含む誰もが使えるための基準は accessibility、文言の言語と地域の書式は localization、モデルに固有の出力の見せ方は ai） |
| [privacy](./privacy/README.md) | `個人情報: 含む` か `法令や契約の要求: あり` | 本人以外の個人情報の処理の目的と根拠、持つ項目、外部と端末からの送信、匿名としての公開、影響評価、本人の請求、保持の期限と消去、漏えいの報告と通知（情報の分け方と事実の正本は data、期限を過ぎた事実の行の消し方は retention、個人情報の閲覧と操作の証跡は audit-trail） |
| [recovery](./recovery/README.md) | 常に | データ、デプロイ先、ドメインを失っても取り戻すための備え（障害時に別の系統へ切り替えることは resilience、利用者から見た可用性の目標は service-levels） |
| [resilience](./resilience/README.md) | 常に | リモートの依存先の障害と過負荷への耐え方、失敗した操作の自動の再試行の置き場と予算（期限の意味と伝播は concurrency、停止をまたぐ試行回数の永続化は workflow、再試行で重なる副作用を一度だけにすることは idempotency、可用性と遅延と容量の目標は service-levels、データとデプロイ先を失ったときの復旧は recovery） |
| [retention](./retention/README.md) | `保存義務: あり` | 残す事実を変えずに保ち、締めた期間を訂正し、期限で消すこと（データの分け方と事実から状態を導くことは data、保存の形とデータストアは persistence、保存形式の移行は migration、個人情報を持つ目的と消去の契約は privacy、操作の証跡は audit-trail、時刻の軸は time） |
| [secrets](./secrets/README.md) | 常に | シークレットの保存、受け渡し、差し替え、無効化（暗号方式の選択は cryptography、設定の読み込みは configuration） |
| [service-levels](./service-levels/README.md) | 常に | 利用者から見た可用性と性能の目標の決め方、測り方、満たし方（依存の障害と過負荷への耐え方は resilience、観測の出力の形は observability、目標を使って人を呼ぶアラートは alerting、変更を段階的に届けて戻すことは change、単純な形を崩す最適化の判断は scope） |
| [tenancy](./tenancy/README.md) | `テナント: 複数` | 顧客の単位の分け方、識別、受け入れから外すまで（テナントの中の誰に何を許すかは authorization、テーブルの形の一般は persistence、デプロイの単位の切り方は architecture） |
| [test-code](./test-code/README.md) | 常に | 自動テストのコードの単位、含む範囲、現行の振る舞いの固定、テストダブル、名前、失敗の出力、実行の順序と環境からの独立（性質ごとの技法と期待値の出所は verification） |
| [threats](./threats/README.md) | 常に | 守る資産、想定する攻撃者、信頼境界と、対策の重ね方と公開するエントリポイント（信頼境界の外から来る入力の扱いは untrusted-input、暗号は cryptography、主体の確認は authentication、許可は authorization、シークレットは secrets、依存と成果物の出所は dependencies と distribution、脆弱性の発見と修正は vulnerabilities、個人情報は privacy、証跡は audit-trail） |
| [time](./time/README.md) | 常に | 時刻、日付、タイムゾーン、暦の保持と計算と、法令が求める時間の記録と集計（状態の 1 回分を事実の対で表すことは data、受け渡す値の範囲と精度は types、時刻や外部の状態に依存する検証結果の有効範囲は consistency、締めた期間の訂正と保持の期限は retention、操作の証跡は audit-trail） |
| [untrusted-input](./untrusted-input/README.md) | 常に | 信頼境界の外から来る入力と要求の受け方と扱い方（入力を検証済みの型へ変換することは types、主体の確認は authentication、許可の判定と既定の拒否は authorization、共有する容量の主体ごとの配分は resilience、守る資産と想定する攻撃者と公開するエントリポイントは threats） |
| [vulnerabilities](./vulnerabilities/README.md) | `配布: する` か `アクセス元: インターネット` | 自分のシステムの脆弱性の発見、外部からの報告の受付と開示、法令が求める届け出（依存の既知の脆弱性と取り込みは dependencies、配布物の出所と修正の届け方は distribution、守る資産と想定する攻撃者は threats） |
| [workflow](./workflow/README.md) | 常に | 複数のステップにまたがる進行と大量の行を処理するジョブの調整、止まった後の再開と補償、定時のジョブの過ぎた予定と重なり（一つのコミットに収まる業務の動作は consistency、ステップの副作用を一度だけにすることは idempotency、持続する再試行の数え方は resilience、イベントの契約と配信とデッドレターキューは messaging、コンテキストの境界と関係とデプロイの単位の切り方は architecture） |

<!-- generated:end -->
