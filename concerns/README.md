# concerns

concerns は、特定の関心（認可、永続化、並行など）の規範を、言語や製品に依らずに定める。
規範は、前提が成り立つ系が持つべき性質（必須）か、判断の基準と技術に依らない既定のやり方（既定）である。一般的な原則を関心ごとに具体化するときは「詳細化する」で [principles](../principles/README.md) を指し、[structure](../structure/README.md)、[tools](../tools/README.md)、[languages](../languages/README.md) の手段が「実現する」でこれを指す。
規律の書式、強さ、前提の語彙は root の [README](../README.md) が定める。概念のフォルダの README を読み、作業で触れる規範だけを読む。

## 概念

群は探す目安であり、正本の所在や優先を変えない。

| 群 | 概念 | 保証すること |
|---|---|---|
| 実行 | [effect](./effect/README.md) | 処理の結末を取り違えない形で表す。想定内の失敗、欠陥、取り消しを区別し、外へ出すエラーに内部の詳細を含めない |
| 実行 | [concurrency](./concurrency/README.md) | 非同期と並行の実行に所有者があり、取り消しと期限が届き、終了が一つに定まり、資源が解放される |
| 実行 | [context-propagation](./context-propagation/README.md) | 一つの実行に随伴するメタデータが、由来と寿命を保って境界を越え、それ以外を運ばない |
| 実行 | [lifecycle](./lifecycle/README.md) | 起動、入れ替え、停止、突然死で仕事とデータを失わず、外からプロセスの状態を判断できる |
| 状態 | [persistence](./persistence/README.md) | 保持の契約がある事実を失わず、消すべき値を残さず、関係の意図をデータ層が拒める |
| 状態 | [トランザクション](./transaction/README.md) | 部分的な書き込みを成功として公開せず、同時の書き込みが不変条件を破らず、コミットの結果を取り違えない |
| 状態 | [caching](./caching/README.md) | 取り戻せる結果を再利用するときに、古い結果を返す範囲を閉じる |
| 状態 | [migration](./migration/README.md) | 稼働中の系のスキーマとデータストアを移す間に、動いているプログラムを壊さず、戻れない段の前に結果を確かめる |
| 連携 | [resilience](./resilience/README.md) | 障害の中で効果を一度分に保ち、障害を局所に閉じる |
| 連携 | [messaging](./messaging/README.md) | 内部の非同期処理と公開 event の配送と消費が、重複、遅れ、順序の入れ替わりの中でも正しい |
| 連携 | [workflow](./workflow/README.md) | コミットを分けて進む業務の目的について、手順の所有、再開、補償の開始、中間の状態が正しい |
| 信頼と情報保護 | [security](./security/README.md) | 信頼境界の外から来るものを信じず、権限と攻撃面を絞り、配った成果物を受け取る側が検証して直せる |
| 信頼と情報保護 | [authentication](./authentication/README.md) | 信頼境界で資格情報を検証して認証主体を決め、セッションの寿命を上限で区切り、影響の大きい操作の前に本人を確かめ直す |
| 信頼と情報保護 | [authorization](./authorization/README.md) | 認証主体に操作と対象を許すかを決め、拒否した要求を保護対象に触れさせない |
| 信頼と情報保護 | [secrets](./secrets/README.md) | 秘密の値が使う境界の外へ出ず、保管、寿命、失効が管理される |
| 信頼と情報保護 | [privacy](./privacy/README.md) | 個人情報を目的に要る範囲だけ持ち、期限か請求ですべての写しから消せる |
| 信頼と情報保護 | [audit-trail](./audit-trail/README.md) | 説明責任を負う操作を、後から改竄も欠落もなく示せる |
| 運用 | [observability](./observability/README.md) | 運用する系の出力から内部の状態を推し量れ、目標（SLO）を満たしているかを確かめられる |
| 運用 | [configuration](./configuration/README.md) | 外から受け取る設定を一箇所で解決し、型付きの形で内側へ渡す |
| 利用者面 | [experience](./experience/README.md) | 利用者面が利用者の判断と操作を、楽に、安全に、迷いなくする |
| 利用者面 | [accessibility](./accessibility/README.md) | 入力の手段と知覚の違いによらず、操作と識別ができる |

## 概念どうしの関係

- 包含: [security](./security/README.md) は、[authentication](./authentication/README.md)、[authorization](./authorization/README.md)、[secrets](./secrets/README.md)、[privacy](./privacy/README.md) と供給網の上位の枠である。[audit-trail](./audit-trail/README.md) は security と接するが下位ではない。[accessibility](./accessibility/README.md) は [experience](./experience/README.md) の最低保証であり、experience の規律はその上に足す。
- 語彙の正本: 取り消し、期限、合流、終了、資源の語と保証は [concurrency](./concurrency/README.md) が持ち、effect、context-propagation、lifecycle はそれを参照する。
- 効果の一度化: 冪等、再試行、行き止まりと再投入、コミット後の外部効果（outbox）、補償は [resilience](./resilience/README.md) が一つのモデルとして持つ。[トランザクション](./transaction/README.md)、[messaging](./messaging/README.md)、[workflow](./workflow/README.md) は、そのモデルを当てる点だけを書く。
- データ: [persistence](./persistence/README.md) は principles の [data](../principles/data/README.md) を関係データベースの形に詳細化し、トランザクションは書き込みの経路とコミットを、migration は移行の間を、caching は正本と同じコミットで更新しない短命な控えを扱う。
- 対立: 観測は業務を止めない（observability）が、監査証跡は観測ではなく業務と同じコミットで確定する（audit-trail）。観測に載せる文脈の豊かさと個人情報の最小化がぶつかるときは privacy を優先する。
