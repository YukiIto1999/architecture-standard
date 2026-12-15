# 演習の順序

演習は、稼働するシステムの防御と運用の穴を、攻撃者と障害の視点で探す。
`利用者: 特定の人 / 不特定多数` か `アクセス元: 組織内ネットワーク / インターネット` で稼働するシステムが行い、頻度と対象はプロジェクトが決める。

## 順序

### 対象とシナリオを決める

演習の対象、シナリオ、時間枠、影響を許す範囲を決め、稼働するシステムに影響しうる演習はシステムの所有者の許可を得る（[confirm-irreversible-operations](./rules/confirm-irreversible-operations.md)）。検証の対象とする規範は、[security](../norms/security/README.md) と [authentication](../norms/authentication/README.md)、[authorization](../norms/authorization/README.md)、[secrets](../norms/secrets/README.md) の規範のうち、システムの性質で前提が成り立つものから選ぶ。
シナリオは、再現しやすい故障から選ぶのではなく、次の観点に照らしてリスクの大きいものから選ぶ。システムが起こしてはならない業務の結果（誤った支払い、データの消失、他人のデータの表示、止まってはならない受付の停止）、その結果を防ぐ制御（検証、認可、上限、警報、人の判断）と、制御が欠ける、遅れる、または誤った値を受け取る場合、制御が依存するもの（外部のサービス、IdP、データストア、時刻）の故障。照らした結果と選んだ理由を演習の記録に残す。脅威の洗い出し（[threat-model](../norms/security/threat-model.md)）があれば、その信頼境界と abuse case を使う。
攻撃者の視点での検証と障害の注入は、本番と同じ構成で隔離した環境で行うのを既定にする。稼働するシステムで行うのは、本番にしかない性質（本番の負荷、データの量と形、外部の接続、本番の設定と権限）を確かめる必要があり、隔離した環境では確かめられないときに限る。そのときは、対象、許す影響、時間枠、止める条件、止める人をシステムの所有者と書面で決めてから始める。

### 攻撃者の視点で検証する

自己ペネトレーションテストとして、[threat-model](../norms/security/threat-model.md) の信頼境界ごとの abuse case を攻撃者の視点で実行し、認証、認可、入力の検証、シークレットの扱いを検証する。確かめる要件の一覧は、Web アプリケーションと API なら OWASP ASVS のレベルから選ぶ。Top 10 はランキングであり、検証項目の一覧ではない。
実行した攻撃が、セキュリティイベントの記録と警報で検知されたかも確かめる（[security-event-trail](../norms/security/security-event-trail.md)）。
既知の種類の脆弱性はデプロイ前の自動スキャン（[dynamic-security-testing](../norms/security/dynamic-security-testing.md)）に任せ、演習では自動スキャンで見つからない業務ロジック、認可の抜け、操作の組み合わせを検証する。
作った人の想定外の問題は自己診断では見つからないので、公開前、信頼境界を変えた大きな変更の後、および失ったときの影響が大きい資産を持つシステムでは、外部の診断を追加する。

### 運用を訓練する

一人か少数の人だけが知る手順と資格情報の所在については、その人を除いた人が書かれた手順だけで実行できるかを訓練し、実行できなかった箇所を手順と資格情報の置き場へ反映する（[rebuild-from-loss](../norms/reliability/rebuild-from-loss.md)）。
運用のロールプレイとして、[incident](./incident.md) のステップを、権限の剥奪、シークレットの差し替え、IdP と昇格の仕組みが止まったときの緊急アクセス（break-glass）での操作（[short-lived-credentials](../norms/secrets/short-lived-credentials.md)）、バックアップからの復元、デプロイ先の再構築の場面で訓練し、手順、警報、観測、回復経路の穴を確かめる（[reliability](../norms/reliability/README.md)）。復元と再構築は実際に別の環境で行い（復元には最も古いベースのフルバックアップから戻す経路を含める）、かかった時間を約束した時間と比べる（[restorable-backups](../norms/reliability/restorable-backups.md)、[rebuild-from-loss](../norms/reliability/rebuild-from-loss.md)）。

### 障害を注入する

稼働するシステムに障害（依存先の停止、遅延、プロセスの停止、リソースの枯渇）を注入するときは、先に正常な状態を利用者から見た指標で定め、注入の間その指標が保たれるかを確かめる（[service-level-objectives](../norms/reliability/service-level-objectives.md)、[resilience](../norms/resilience/README.md)）。影響範囲を小さくして始め、指標が外れたら止めて元に戻す。

### 発見を列挙する

発見を、[finding-reports](./rules/finding-reports.md) の形で列挙する。

## 止める条件

- 隔離した環境で確かめられるのに、稼働するシステムで攻撃の検証か障害の注入をしようとしている: 稼働するシステムでは行わない。
- 稼働するシステムで行うのに、対象、許す影響、時間枠、止める条件、止める人を所有者と書面で決めていない: 始めない。
- [対象とシナリオを決める](#対象とシナリオを決める) で決めた時間枠か、影響を許す範囲を超えそうになったら止める。
- 実在する利用者のデータや稼働中の受付に、許していない影響の兆候が出たら、直ちに止めて回復を優先する。

## 戻り先

- 発見の是正: [implementation](./implementation.md) で直し、[review](./review.md) で確かめる。
- ランブックと観測の修正は、元の発見まで遡れる形で行う。

## 範囲外

- 検証のコマンドで機械的に判定できる違反の検出（[verification](./verification.md)）。
