# 演習の順序

演習は、稼働する系の防御と運用の穴を、攻撃者と障害の視点で探す。
`利用者: 限られた組織の人 / 不特定` か `到達範囲: 組織のネットワーク / インターネット` で稼働する系が行い、頻度と対象はプロジェクトが決める。

## 順序

### 対象とシナリオを決める

演習の対象、シナリオ、時間枠、影響を許す範囲を決め、稼働する系に影響しうる演習は系の所有者の許可を得る（[confirm-irreversible-operations](./rules/confirm-irreversible-operations.md)）。突く規範は、[security](../norms/security/README.md) と [authentication](../norms/authentication/README.md)、[authorization](../norms/authorization/README.md)、[secrets](../norms/secrets/README.md) の規範のうち、系の性質で前提が成り立つものから選ぶ。

### 攻撃者の視点で突く

自己ペネトレーションとして、信頼境界ごとの abuse case を攻撃者の視点で実行し、認証、認可、入力の検証、secret の扱いを突く。

### 運用を演じる

運用のロールプレイとして、[incident](./incident.md) の段を、権限の剥奪、secret の失効、backup からの復元、配備先の作り直しの場面で演じ、手順、警報、観測、回復の経路の穴を確かめる（[reliability](../norms/reliability/README.md)）。復元と作り直しは実際に別の環境へ行い、かかった時間を約束した時間と比べる（[restorable-backups](../norms/reliability/restorable-backups.md)、[rebuild-from-loss](../norms/reliability/rebuild-from-loss.md)）。

### 障害を注入する

稼働する系に障害（依存の停止、遅延、プロセスの停止、資源の枯渇）を入れるときは、先に正常な状態を利用者から見た指標で定め、注入の間その指標が保たれるかを確かめる（[service-level-objectives](../norms/reliability/service-level-objectives.md)、[resilience](../norms/resilience/README.md)）。影響の範囲を小さく始め、指標が外れたら止めて戻す。

### 発見を列挙する

発見を、[finding-reports](./rules/finding-reports.md) の形で列挙する。

## 止める条件

- 隔離した環境で確かめられるのに、稼働する系で突くか注入しようとしている: 稼働する系では行わない。
- 稼働する系で行うのに、対象、許す影響、時間枠、止める条件、止める人を所有者と書面で決めていない: 始めない。
- [対象とシナリオを決める](#対象とシナリオを決める) で決めた時間枠か、影響を許す範囲を超えそうになったら止める。
- 実在する利用者のデータや稼働中の受付に、許していない影響の兆候が出たら、直ちに止めて回復を優先する。

## 戻り先

- 発見の是正: [implementation](./implementation.md) で直し、[review](./review.md) で確かめる。
- runbook と観測の修正は、発見へ遡れる形で行う。

## 範囲外

- 検証入口で機械的に判定できる違反の検出（[verification](./verification.md)）。
