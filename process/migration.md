# 移行の順序

移行は、動いているシステムを壊さずに別の形へ揃える作業である。標準への追従、基盤の入れ替え、契約とスキーマの変更を含む。
段階を分けて戻せる形で進めるかは [incremental-reversible-change](../norms/change/incremental-reversible-change.md) の前提で決まる。前提が成り立たないシステム（まだ稼働していないシステムなど）は、[移行の段階を決める](#移行の段階を決める) の段階分けを行わずに一度で変える。

## 順序

### 現行と目標を定める

現行と目標を定める。
現行の意味、状態の正本、実行経路が分からなければ [recovery](./recovery.md)、目標の形が決まっていなければ [design](./design.md) を先に行う。標準との差は [audit](./audit.md) の順序で出す。
稼働中のシステムを別の実装か基盤で置き換える移行では、旧システムを変える前の段階（旧システムの安定化と振る舞いの洗い出し）を [legacy-replacement](../norms/change/legacy-replacement.md) に従って先に行う。

### 守る契約と照合の対象を決める

切り替えで守る契約と、意図して変える結果を分け、移行の後に何と照合するかを決める（[characterize-before-change](../norms/verification/characterize-before-change.md)、[choose-technique-by-property](../norms/verification/choose-technique-by-property.md) の移行と置換）。

### 切り替えの方式を選ぶ

切り替えの方式を選ぶ（[migration](../norms/migration/README.md)）。システムの `計画停止` の性質と、古い構造を使う経路をすべて止められるかに基づいて、停止を伴う切り替えか段階的な切り替えかを決める（[schema-change-cutover](../norms/migration/schema-change-cutover.md)）。
利用者に見える停止を伴う切り替えを選んだら、この時点でメンテナンスウィンドウを決めて前もって告知する（[release の「計画停止のメンテナンスウィンドウと告知を揃える」](./release.md#計画停止のメンテナンスウィンドウと告知を揃える)）。告知の期限はメンテナンスウィンドウから逆算するので、データを移す段階で決めると間に合わない。

### 移行の段階を決める

移行の段階を決める。各段階の達成条件、撤退条件、後戻りできない時点を定め、その段階で守る契約を判定できるセーフティネットを、変更を適用する前に用意する。
セーフティネットが違反を検出できることは、守る性質を破る変更を加えて判定が失敗することで確かめる（[judges-fail-on-violation](../norms/verification/judges-fail-on-violation.md)）。

### データを移す

データを移す。該当するものだけを、次の順で行う。
- 停止を伴う切り替え: 利用者に見える停止なら、告知したメンテナンスウィンドウに入ったことを確かめる → すべての経路の停止を確かめる → 適用履歴を含む復元ポイントを取る → 変更を適用する → 意味と値を照合する → 照合を通過した後に受付を再開する（[verify-before-no-return](../norms/change/verify-before-no-return.md)）。
- 新旧が併存する、互換性の無い変更: 新しい構造を追加する → 新旧の両方へ反映して既存のデータを移す → 照合して読み出しを切り替える → 古い構造を削除する（[schema-change-cutover](../norms/migration/schema-change-cutover.md)）。
- 別のデータストアへの切り替え: バックフィルと差分の追従 → 同じ時点での照合 → 読み書きを一度に移す（[datastore-cutover](../norms/migration/datastore-cutover.md)）。
- 保存済みの事実と配送中の古いバージョンのイベントは、[fact-preserving-migrations](../norms/migration/fact-preserving-migrations.md) と [event-contract-versioning](../norms/compatibility/event-contract-versioning.md) の保証を保って移す。
- システム内の永続的なキューに古い形式の未処理メッセージが残るなら、デプロイの前に処理し切ってから形式を変えるか、古い形式を読み続ける（[keep-contracts-for-real-consumers](../norms/compatibility/keep-contracts-for-real-consumers.md)）。処理し切れるかを先に確かめ、確かめられなければ古い形式を読み続ける。

### スキーマの移行を適用する

スキーマの移行は、[migration-applier](../norms/migration/migration-applier.md) のとおり、所有者ごとのマイグレーションの集合を一つのプロセスが直列に適用し、上の段階の順に進める。
適用履歴のテーブルや、マイグレーションの集合の所属を移すときは、適用済みのバージョンとチェックサムを新しい履歴へ引き継いでから新しい適用のエントリポイントへ切り替える。古いエントリポイントが止まり、新しい履歴と実際のスキーマの対応を確かめるまで、古い履歴を消さない。

### セーフティネットを確かめて進む

各段階でセーフティネットが緑であることを確かめてから次へ進み、後戻りできない時点の手前では観測期間を置く。

### 古い正本と古い経路を消す

新しい正本への昇格を確かめてから、古い正本への書き込みと古い経路を消す。

### 標準へ揃える

標準へ揃える移行は、[skeleton](../structure/skeleton.md) の外側のルートの単位から内側の core へ進める。揃えない箇所は、理由と見直しの契機を決定の記録に残す。標準の更新を取り込む場合は、この時点で [ベースライン台帳](./rules/baseline-ledger.md) を一回更新し、移動した規律の項目は台帳に従って読み替える。

## 止める条件

- 段階の撤退条件に該当した: 次の段階へ進まず、その段階を戻す。
- セーフティネットが赤、またはセーフティネットが違反を検出できない: 適用しない。
- 停止を伴う切り替えで、利用者に見える停止のメンテナンスウィンドウか事前の告知が揃っていない: 経路を止めない。
- 後戻りできない時点の手前の観測で、守る契約の違反や意図しない差が出た: 後戻りできない時点を越えない。
- 新しい正本への昇格を確かめられない: 古い正本と古い経路を消さない。
- 移行の完了は、適用した規範の判定、古い経路の削除、セーフティネットの緑で判断する。標準へ揃える移行では、audit をやり直し、残る差が記録された逸脱だけであることで判断する。
- 依頼かホストの方針が許していない破壊的な操作、公開、不可逆な変更が次の段階で必要になる: [confirm-irreversible-operations](./rules/confirm-irreversible-operations.md) に従って止めて確かめる。

## 戻り先

- 現行の意味が分からない: [recovery](./recovery.md)。
- 目標の形や切り替えの方式に無理がある: [design](./design.md)。
- 段階の失敗: その段階の撤退条件に従って前の段階へ戻る。

## 範囲外

- 事業の判断としての移行の可否。
- 振る舞いを変えない内部のリファクタリング（[refactoring](./refactoring.md)）。
