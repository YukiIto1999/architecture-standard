# 移行の順序

移行は、動いている系を壊さずに別の形へ揃える作業である。標準への追従、基盤の入れ替え、契約とスキーマの変更を含む。
段を分けて戻せる形で進めるかは [incremental-reversible-change](../norms/change/incremental-reversible-change.md) の前提で決まり、成り立たない系（まだ稼働していない系など）は [移行の段を決める](#移行の段を決める) の段分けを行わずに一度で変える。

## 順序

### 現行と目標を定める

現行と目標を定める。
現行の意味、状態の正本、実行経路が分からなければ [recovery](./recovery.md)、目標の形が決まっていなければ [design](./design.md) を先に行う。標準との差は [audit](./audit.md) の順序で出す。
稼働中の系を別の実装か基盤で置き換える移行は、旧系を変える前の段（旧系の安定化と振る舞いの回収）を [legacy-replacement](../norms/change/legacy-replacement.md) に従って先に置く。

### 守る契約と照合の対象を決める

切り替えで守る契約と、意図して変える結果を分け、移行の後に何と照合するかを決める（[characterize-before-change](../norms/verification/characterize-before-change.md)、[choose-technique-by-property](../norms/verification/choose-technique-by-property.md) の移行と置換）。

### 切り替えの方式を選ぶ

切り替えの方式を選ぶ（[migration](../norms/migration/README.md)）。系の `停止` の性質と、旧い構造を使う経路をすべて止められるかで、停止切替か段階の切替かを決める（[schema-change-cutover](../norms/migration/schema-change-cutover.md)）。
利用者に見える停止を伴う停止切替を選んだら、この時点で停止の窓を決めて前もって告知する（[release の「計画した停止の窓と告知を揃える」](./release.md#計画した停止の窓と告知を揃える)）。告知の期限は窓から逆に数えるので、データを移す段で決めると間に合わない。

### 移行の段を決める

移行の段を決める。各段の達成条件、撤退条件、不可逆点を定め、その段で守る契約を判定できる安全網を、変更を適用する前に張る。
安全網が違反を検出できることは、守る性質を破る変更を加えて判定が失敗することで確かめる（[judges-fail-on-violation](../norms/verification/judges-fail-on-violation.md)）。

### データを移す

データを移す。当たるものだけを、次の順で行う。
- 停止切替: 利用者に見える停止なら、告知した窓に入ったことを確かめる → すべての経路の停止を確かめる → 適用履歴を含む復旧点を取る → 変更を適用する → 意味と値を照合する → 通過した後に受付を再開する（[verify-before-no-return](../norms/change/verify-before-no-return.md)）。
- 併存する互換の無い変更: 新しい構造を足す → 新旧の両方へ反映して既存のデータを移す → 照合して読み出しを切り替える → 旧い構造を落とす（[schema-change-cutover](../norms/migration/schema-change-cutover.md)）。
- 別のデータストアへの切替: 移送と追随 → 同じ時点での照合 → 読み書きを一度に移す（[datastore-cutover](../norms/migration/datastore-cutover.md)）。
- 保存済みの事実と配送中の旧い版のイベントは、[fact-preserving-migrations](../norms/migration/fact-preserving-migrations.md) と [event-contract-versioning](../norms/compatibility/event-contract-versioning.md) の保証を保って移す。
- 系の中の durable な queue に旧い形の未処理のメッセージが残るなら、配備の前に処理し切ってから形を変えるか、旧い形を読み続ける（[keep-contracts-for-real-consumers](../norms/compatibility/keep-contracts-for-real-consumers.md)）。処理し切れるかを先に確かめ、確かめられなければ旧い形を読み続ける。

### スキーマの移行を適用する

スキーマの移行は [migration-applier](../norms/migration/migration-applier.md) の適用者が、上の段の順に適用する。
適用履歴の表や集合の所属を移すときは、適用済みの版と checksum を新しい履歴へ引き継いでから新しい適用の入口へ切り替え、旧い入口が止まり、新しい履歴と実際のスキーマの対応を確かめるまで旧い履歴を消さない。

### 安全網を確かめて進む

各段で安全網の緑を確かめてから次へ進み、不可逆点の手前では観測の期間を置く。

### 旧い正本と旧い経路を消す

新しい正本への昇格を確かめてから、旧い正本への書き込みと旧い経路を消す。

### 標準へ揃える

標準へ揃える移行は、[skeleton](../structure/skeleton.md) の外側の root から内側の core へ進める。揃えない箇所は、理由と見直しの契機を決定の記録に残す。標準の更新を取り込む場合は、[基線台帳](./rules/baseline-ledger.md) をこの時点で一回更新し、移った規律の項目はそこに従って読み替える。

## 止める条件

- 段の撤退条件に当たった: 次の段へ進まず、その段を戻す。
- 安全網が赤、または安全網が違反を検出できない: 適用しない。
- 停止切替で、利用者に見える停止の窓か前もった告知が揃っていない: 経路を止めない。
- 不可逆点の手前の観測で、守る契約の違反や意図しない差が出た: 不可逆点を越えない。
- 新しい正本への昇格を確かめられない: 旧い正本と旧い経路を消さない。
- 移行の完了は、適用した規範の判定、旧い経路の削除、安全網の緑で判断する。標準へ揃える移行では、audit をやり直して残る差が記録された逸脱だけであることで判断する。
- 依頼か host の方針が許していない破壊的な操作、公開、不可逆な変更が次の段に要る: [confirm-irreversible-operations](./rules/confirm-irreversible-operations.md) で止めて確かめる。

## 戻り先

- 現行の意味が分からない: [recovery](./recovery.md)。
- 目標の形や切り替えの方式に無理がある: [design](./design.md)。
- 段の失敗: その段の撤退条件に従って前の段へ戻る。

## 範囲外

- 事業の判断としての移行の可否。
- 振る舞いを変えない内部の構造改善（[refactoring](./refactoring.md)）。
