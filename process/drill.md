# 演習の順序

演習は、稼働する系の防御と運用の穴を、攻撃者と障害の視点で探す。
`利用者: 限られた組織の人 / 不特定` か `到達範囲: 組織のネットワーク / インターネット` で稼働する系が行い、頻度と対象はプロジェクトが決める。

## 順序

### 対象とシナリオを決める

演習の対象、シナリオ、時間枠、影響を許す範囲を決め、稼働する系に影響しうる演習は系の所有者の許可を得る（[confirm-irreversible-operations](./rules/confirm-irreversible-operations.md)）。突く規範は、[security](../norms/security/README.md) と [authentication](../norms/authentication/README.md)、[authorization](../norms/authorization/README.md)、[secrets](../norms/secrets/README.md) の規範のうち、系の性質で前提が成り立つものから選ぶ。
シナリオは、演じやすい故障から選ばず、次を照らして危険の大きいものから選ぶ。系が起こしてはならない業務の結果（誤った支払い、データの消失、他人のデータの表示、止まってはならない受付の停止）、その結果を防ぐ制御（検証、認可、上限、警報、人の判断）と、制御が欠けるか遅れるか誤った値を受け取る場合、制御が依る依存（外部のサービス、IdP、データストア、時刻）の故障。照らした結果と選んだ理由を演習の記録に残す。脅威の洗い出し（[threat-model](../norms/security/threat-model.md)）があれば、その信頼境界と abuse case を使う。
攻撃者の視点で突く演習と障害の注入は、本番と同じ構成で隔離した環境で行うのを既定にする。稼働する系で行うのは、本番にしかない性質（本番の負荷、データの量と形、外部の接続、本番の設定と権限）を確かめる要があり、隔離した環境では確かめられないときに限る。そのときは、対象、許す影響、時間枠、止める条件、止める人を系の所有者と書面で決めてから始める。

### 攻撃者の視点で突く

自己ペネトレーションとして、[threat-model](../norms/security/threat-model.md) の信頼境界ごとの abuse case を攻撃者の視点で実行し、認証、認可、入力の検証、secret の扱いを突く。確かめる要件の一覧は、Web のアプリケーションと API なら OWASP ASVS の水準から選ぶ。Top 10 は順位で、確かめる一覧ではない。
突いた攻撃が、セキュリティの事象の記録と警報で検知されたかも確かめる（[security-event-trail](../norms/security/security-event-trail.md)）。
既知の型の脆弱性は配備の前の自動の走査（[dynamic-security-testing](../norms/security/dynamic-security-testing.md)）に任せ、演習は自動の走査で見えない業務の論理、認可の抜け、操作の組み合わせを突く。
作った人の想定の外は自己の診断では見えないので、公開の前と信頼境界を変えた大きな変更の後、失ったときの影響の大きい資産を持つ系では、外部の診断を足す。

### 運用を演じる

一人か少数だけが知る手順と資格情報の所在は、その人を除いた人が書かれた手順だけで行えるかを演じ、行えなかった箇所を手順と資格情報の置き場へ戻す（[rebuild-from-loss](../norms/reliability/rebuild-from-loss.md)）。
運用のロールプレイとして、[incident](./incident.md) の段を、権限の剥奪、secret の失効、IdP と昇格の仕組みが止まったときの緊急の経路での操作（[short-lived-credentials](../norms/secrets/short-lived-credentials.md)）、backup からの復元、配備先の作り直しの場面で演じ、手順、警報、観測、回復の経路の穴を確かめる（[reliability](../norms/reliability/README.md)）。復元と作り直しは実際に別の環境へ行い（復元は最も古い基点から戻す経路を含める）、かかった時間を約束した時間と比べる（[restorable-backups](../norms/reliability/restorable-backups.md)、[rebuild-from-loss](../norms/reliability/rebuild-from-loss.md)）。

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
