# 演習の順序

演習は、稼働する系の防御と運用の穴を、攻撃者と障害の視点で探す。
`利用者: 限られた組織の人 / 不特定` か `到達範囲: 組織のネットワーク / インターネット` で稼働する系が行い、頻度と対象はプロジェクトが決める。

## 順序

1. 演習の対象、シナリオ、時間枠、影響を許す範囲を決める。突く規範は、[security](../norms/security/README.md) と [authentication](../norms/authentication/README.md)、[authorization](../norms/authorization/README.md)、[secrets](../norms/secrets/README.md) の規範のうち、系の性質で前提が成り立つものから選ぶ。
2. 自己ペネトレーション: 信頼境界ごとの abuse case を攻撃者の視点で実行し、認証、認可、入力の検証、secret の扱いを突く。
3. 運用のロールプレイ: 障害からの復旧、権限の剥奪、secret の失効、backup からの復元を演じ、runbook、観測、回復の経路の穴を確かめる。
4. 発見を、[finding-reports](./rules/finding-reports.md) の形で列挙する。

## 止める条件

- 段 1 で決めた時間枠か、影響を許す範囲を超えそうになったら止める。
- 実在する利用者のデータや稼働中の受付に、許していない影響の兆候が出たら、直ちに止めて回復を優先する。

## 戻り先

- 発見の是正: [implementation](./implementation.md) で直し、[review](./review.md) で確かめる。
- runbook と観測の修正は、発見へ遡れる形で行う。

## 範囲外

- 検証入口で機械的に判定できる違反の検出（[verification](./verification.md)）。
