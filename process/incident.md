# 障害対応の順序

障害対応は、稼働する系で利用者に見える影響か、データの損失、改竄、漏洩の恐れが出たときに、影響を止め、知らせ、復旧を確かめ、振り返る。
人を呼ぶ契機は [symptom-based-alerts](../norms/reliability/symptom-based-alerts.md) と [outside-in-monitoring](../norms/reliability/outside-in-monitoring.md) が決める。
既存のシステムの意味を回収する [recovery](./recovery.md) とは別の作業で、この順序を前もって演じるのは [drill](./drill.md) である。

## 順序

### 障害を宣言して役割を分ける

プロジェクトは、宣言の基準と、宣言してよい人（警報を受ける当番を含める）と、その人に届かないときの代わりを、障害の前に決めておく。宣言してよい人を決めていないと、複数の当番が別々の報告を受けたときに、誰も宣言しないか二人が別々に宣言する。
警報か報告を受けたら、影響の範囲と重さを見積もり、プロジェクトが決めた基準を超えたら、宣言してよい人が障害として宣言する。迷うときは宣言し、後で取り下げる。
宣言したら、指揮（優先と判断を決める）、連絡（利用者と関係者へ知らせ、法令の届け出を担う人と組む）、作業（調べて直す）、記録（時刻つきの記録を書く）を別の人に割り当てる。人が足りなければ、記録は連絡が兼ね、指揮は作業を兼ねない。一人で対応するときも四つを順に行う。指揮は自分で作業に入らない。
時刻つきの記録を宣言の時点から始め、試したこと、観測したこと、決めたことを残す。目標と合意の扱いは [reliability](../norms/reliability/README.md) の規範による。

### 影響を止める

原因の特定より先に、影響を止める手段を使う。直前の変更が疑わしければ戻すか公開を止め（[delivery](../norms/delivery/README.md)、[incremental-reversible-change](../norms/change/incremental-reversible-change.md)）、機能を止める運用の切り替え（[config-vs-flags](../norms/configuration/config-vs-flags.md)）、流入の制限（[resilience](../norms/resilience/README.md)）を使う。
侵害の疑いがあれば、作り直しやログの消去のように証拠を消す操作の前に記録を保全し、漏れた secret を失効させる（[secret-lifecycle](../norms/secrets/secret-lifecycle.md)）。個人情報の漏洩の扱いは [privacy](../norms/privacy/README.md) の規範による。
侵害された計算機は直して使わず、既知の良い成果物から作り直し、触れた可能性のある資格情報をすべて回転する。戻す版は、直した脆弱性を戻さない版から選ぶ（[known-vulnerabilities](../norms/supply-chain/known-vulnerabilities.md)）。配った成果物の悪用された脆弱性は、法令の届け出の期限から数えて知らせる（[vulnerability-intake](../norms/supply-chain/vulnerability-intake.md)）。

### 利用者に知らせる

影響を受ける利用者へ、影響の範囲、分かっていること、次に知らせる時刻を知らせる。合意した可用性がある系は、合意の定める告知の経路と期限を守る（[availability-agreements](../norms/reliability/availability-agreements.md)）。
知らせる経路（状態の頁など）は、障害の起きた系とその認証の基盤に依存させない（[rebuild-from-loss](../norms/reliability/rebuild-from-loss.md)）。

### 復旧を確かめる

復旧は、作業の完了でなく、利用者から見た指標と外形の監視が目標の範囲に戻ったことで確かめる（[service-level-objectives](../norms/reliability/service-level-objectives.md)）。
データを失ったか誤って書いたなら、失い方で戻し方を分ける（[restorable-backups](../norms/reliability/restorable-backups.md)）。
- 正本の全体を失った: バックアップから正本を戻し、戻した時点と失った範囲を確かめて知らせる。
- 正本の一部の値を誤って書いた: 誤りの前の時点のバックアップを本番と別の場所へ戻し、誤った範囲だけをそこから正本へ書き戻すか、復旧点の後の正しい書き込みを再び適用する。どちらでも、誤りの後に入った正しい更新を失わないことと、残る損失が約束した範囲に収まることを確かめてから正本へ反映する。正本の全体を誤りの前の写しで上書きすると、誤りの後の正しい更新を新たに失う。

### 振り返る

影響、時系列、検知と復旧にかかった時間、寄与した要因を記録し、個人の過失でなく、検知、手順、検査、設計のどの欠けが障害を許したかを書く。
対策は、警報、手順、検査、設計の変更として作業票にし、記録から辿れるようにする。

## 止める条件

- 影響が宣言の基準に満たない: 障害として宣言せず、作業票にする。
- 侵害の疑いがある: 記録の保全の前に、配備先を作り直すかログを消す操作へ進まない。
- 法令の届け出の期限が封じ込めか復旧の完了より先に来る: 完了を待って届け出ない。分かっていることで期限までに届け出る。
- 一部の値を誤って書いたのに、誤りの後の正しい更新を保つ戻し方を確かめていない: 正本をバックアップで上書きしない。
- 影響を止める手段に、依頼か host の方針が許していない不可逆な操作が要る: [confirm-irreversible-operations](./rules/confirm-irreversible-operations.md) で止めて確かめる。
- 利用者から見た指標が戻らない: 復旧の宣言をせず、[影響を止める](#影響を止める) へ戻る。

## 戻り先

- 対策の実装: [implementation](./implementation.md)。
- 警報、手順、作り直しの穴の確かめ直し: [drill](./drill.md)。
- 目標、置く単位、依存の見直しが要る対策: [design](./design.md)。

## 範囲外

- オンコールの体制（人数、交代、負荷の上限、手当）。組織の人事の判断で、系と成果物の性質に効かない。
- 前もって演じること（[drill](./drill.md)）。
