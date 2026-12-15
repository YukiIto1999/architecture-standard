# 設計の順序

設計は、システムの性質を確かめ、目的と要件を定め、語彙と型、責務、コンテキストの境界と置く単位の順に決めてから、実現の機構を選ぶ。
変更の設計では、変更が影響する判断と、その前提が変わる判断だけを決め直し、成り立ち続ける判断は再利用する。

## 順序

### システムの性質を確かめる

システムの性質を確かめる（[scoped-reading](./rules/scoped-reading.md)）。状態の正本がシステムの外の既存の置き場にあるかも、ここで確かめる（[source-stays-in-place](../norms/facts/source-stays-in-place.md)）。
以降のステップでは、この性質で前提が成り立つ規範と手段だけを読む。

### 問題を定める

問題を定める。判断を左右する主張の根拠と決定の状態を分ける（[evidence-decision-separation](./rules/evidence-decision-separation.md)）。
どのステップでも、判断の根拠が資料、契約、現行の観測で足りなければ、その判断に絞った使い捨ての実験で根拠を得る（[throwaway-experiments](../norms/change/throwaway-experiments.md)）。戻せない判断を下す時点は [defer-decisions](../norms/change/defer-decisions.md) による。変更の刻み方と決定の時点は [change](../norms/change/README.md) の規範で決める。

### 目的と必須の要件を言葉にする

目的と必須の要件を言葉にし（[requirements](../norms/requirements/README.md)、[purpose-driven-requirements](../norms/requirements/purpose-driven-requirements.md)）、作る前に、既製のものと既にあるもので満たせるかを目的の具体例で試す（[reuse-before-new](../norms/scope/reuse-before-new.md) のステップ 1）。満たせれば、この後のステップは使い方と足りない部分の設計だけにする。
何を作り何を作らないか、作るものをどの形と重さにするかは [scope](../norms/scope/README.md) の規範で決める。
利用者の行動か業務の結果を変えるための機能なら、成果の仮説として、期待する指標の変化、測り方、判定のしきい値と時期を書く（[outcome-hypotheses](../norms/requirements/outcome-hypotheses.md)）。

### 要件と受入条件を定める

要件と受入条件を定める（[verifiable-requirements](../norms/requirements/verifiable-requirements.md)、[executable-specification](../norms/verification/executable-specification.md)、[specification-quality](../norms/requirements/specification-quality.md)）。何をどの技法と期待値で確かめるかは [verification](../norms/verification/README.md) の規範で決める。
受入の語（完了、成功、失敗、状態）の意味は、依頼の文面でなく、契約、状態の正本、既存のテストで確かめてから使う。
依頼の必須の成果ごとに、受入条件、実現する作業単位、検証の経路を対応させる。成果が複数のステップをまたぐ一つの流れなら、流れの端から端までを一つの受入条件にする。分割や再計画のたびにこの対応を更新し、抜けた成果を未達として戻す。
`法令や契約の要求: あり` のシステムでは、従う法令と契約を一覧にして改正の追い方を決め（[statutory-change-tracking](../norms/business/statutory-change-tracking.md)）、法令が求める時間の記録（[statutory-time-records](../norms/business/statutory-time-records.md)）と、記録を保存してよい期間（[retention-deletion](../norms/facts/retention-deletion.md)）を受入条件に入れる。
品目の出所と行き先を辿ることが、回収、品質の調査、法令か取引先の要求で必要なら、辿る粒度と、記録を作る時点でつなぐ投入と産出を要件にする（[lot-traceability](../norms/business/lot-traceability.md)）。

### 語彙と単位を決める

語彙と単位を決める（[naming](../norms/naming/README.md)、[unified-vocabulary](../norms/naming/unified-vocabulary.md)）。システムに永続データがあれば、リソースの単位、同一性、範囲を、キーとテーブルより前に決める（[resource-identity](../norms/persistence/resource-identity.md)）。
業務の専門家がいるシステムでは、専門家と作る人が同じ場で、業務で起きるイベントを時間の順に並べるか、業務の筋書きを具体的なストーリーとして語り、語、規則、境界の候補を出してから決める。稼働中のシステムを置き換えるなら、まず現行の業務をこの形で洗い出す（[legacy-replacement](../norms/change/legacy-replacement.md) の洗い出し）。

### 型と操作を決める

型と操作を決める（[types](../norms/types/README.md)、[decisions-as-types](../norms/types/decisions-as-types.md)）。
システムが金額を扱うなら、丸めと按分、通貨、照合、会計への受け渡しの型を [business](../norms/business/README.md) で決める。
システムが品目の在庫の数を持つなら、数と原価を入出庫の事実から導き、引当、出庫の順、払出の単価を別々の規則にする型を決める（[inventory-from-movements](../norms/business/inventory-from-movements.md)）。
暗黙の制約があれば、合理的な小さい変更を一つ仮定し、破れる不変条件、利用者が観測する失敗、それを検出する手段までを辿る。

### 副作用、失敗、並行処理の扱いを決める

副作用の置き場と表し方（[effects](../norms/effects/README.md)）、失敗と欠陥とキャンセルの分け方（[failures](../norms/failures/README.md)）、並行実行の所有、終了、キャンセル、共有（[concurrency](../norms/concurrency/README.md)）を決める。

### データの正本と保存を決める

事実の正本、導出、保持、訂正、期間（[facts](../norms/facts/README.md)）、書き込みの判断と不変条件を確定する単位（[consistency](../norms/consistency/README.md)）、スキーマ（[persistence](../norms/persistence/README.md)）、時刻と暦の持ち方（[time](../norms/time/README.md)）、キャッシュを置くかと古さの抑え方（[caching](../norms/caching/README.md)）、データを取り込んで範囲ごとに処理し他者へ公開する流れ（[pipelines](../norms/pipelines/README.md)）を決める。
事実と現在の情報の正本を定める（[one-source-per-fact](../norms/facts/one-source-per-fact.md)、[derive-state-from-facts](../norms/facts/derive-state-from-facts.md)）。

### 責務を決める

責務を決める（[split-by-change-reason](../norms/modularity/split-by-change-reason.md)）。

### コンテキストの境界と置く単位を決める

コンテキストの境界、置く単位、依存の向きを決める（[modularity](../norms/modularity/README.md)、[architecture](../norms/architecture/README.md)、[context-relationships](../norms/architecture/context-relationships.md)）。`テナント: 複数` なら、テナントを分ける層ごとの形と、受け入れから退去までの操作を決める（[tenancy](../norms/tenancy/README.md)）。
単位は [skeleton](../structure/skeleton.md) の最小の形から始め、[システムの性質を確かめる](#システムの性質を確かめる) で確かめた性質で前提が成り立つ契機の単位だけを足す（[proportional-mechanisms](../norms/scope/proportional-mechanisms.md)）。
[実装言語の選択](../languages/selection.md) で各単位の言語を決め、言語をまたぐ箇所を確かめてから、パッケージの分け方と [host から core への接続](../structure/runtimes/README.md) を決める。
現行を残す案に加え、責務や工程をなくす、統合する、実行時の検査を型や静的検査へ移す、既存の機構に任せる案のうち、採否を分けるものだけを比べる。比べる軸は、得られる結果、失敗の影響、運用と移行のコストである。
新しいシステムか、構造を大きく変える設計では、決める前に、順位を付けた品質特性のシナリオ（[verifiable-requirements](../norms/requirements/verifiable-requirements.md)）ごとに案を当てはめる。シナリオを満たせなくする判断（リスク）、少し変えると応答が大きく変わる判断（感度ポイント）、あるシナリオを良くすると別のシナリオを悪くする判断（トレードオフ）を書き出し、リスクには影響と起こりやすさで重みを付ける。リスクは書いた本人だけでなく、別の作業者にも挙げさせる。
公開契約の置き方は [contracts](../structure/contracts/layout.md)、信頼境界と認証と認可を強制するエントリポイントは [authentication](../norms/authentication/README.md) と [authorization](../norms/authorization/README.md) の規範のうち、前提が成り立つものに従って決める。
切り替えまでの併存や復旧にだけ要る構造は、目標の構造と分けて [migration](./migration.md) へ渡す。稼働中のシステムを置き換える設計なら、旧システムの振る舞いの洗い出し、忠実さの線、機能ごとの切り替えの順を決める（[legacy-replacement](../norms/change/legacy-replacement.md)）。

### 単位の間の連携を決める

非同期の連携（[messaging](../norms/messaging/README.md)）、重複した要求と再実行の見分け方（[idempotency](../norms/idempotency/README.md)）、複数のステップにまたがる進行の調整と再開（[workflow](../norms/workflow/README.md)）、リモートの依存先の障害と過負荷への耐え方（[resilience](../norms/resilience/README.md)）を決める。

### 外との契約を決める

外との契約の表し方と導き方（[contracts](../norms/contracts/README.md)）、API のエラー、ページング、要求の上限、再試行の意味（[apis](../norms/apis/README.md)）、契約を変えるときに誰のために何を保つか（[compatibility](../norms/compatibility/README.md)）を決める。

### 信頼境界と保護を決める

守る資産、想定する攻撃者、信頼境界を脅威モデルに書いてから（[threat-model](../norms/security/threat-model.md)）、攻撃対象領域、通信、権限、暗号、インジェクションへの対策（[security](../norms/security/README.md)）、主体の確かめ方とセッション（[authentication](../norms/authentication/README.md)）、許可と判定の場所（[authorization](../norms/authorization/README.md)）、シークレットの保存、受け渡し、失効（[secrets](../norms/secrets/README.md)）、個人情報の保持と消去（[privacy](../norms/privacy/README.md)）、説明責任のための証跡（[audit-trail](../norms/audit-trail/README.md)）、依存と成果物の出所（[supply-chain](../norms/supply-chain/README.md)）を決める。

### UI を組む

業務の流れの一部を置き換える UI は、画面の一覧からでなく、利用者の作業の端から端までの流れと各ステップの困りごとを並べ、作る範囲をその流れの中に位置づけてから組む。
流れには、置き換える範囲の前と後にある既存のツール（帳票、表計算、別のシステム、紙、連絡の手段）も置き、誰が何をどの形で受け取り、誰へ渡すかを書く。作る範囲は、その受け渡しを残すか置き換えるかを決めてから選ぶ。前のツールから入力を受け取れないか、次の担当へ結果を渡せない範囲では、画面の中で操作が完結しても業務を終えられない。
利用者が判断し操作する UI の組み方（[experience](../norms/experience/README.md)）と、誰もが使える UI にするために満たすこと（[accessibility](../norms/accessibility/README.md)。法令や契約が求める基準は [mandated-conformance](../norms/accessibility/mandated-conformance.md)、日本語の文字のコントラストは [cjk-text-contrast](../norms/accessibility/cjk-text-contrast.md)）を決める。
文言の言語と地域の書式（[localization](../norms/localization/README.md)）と、利用者の作業の外から送る通知（[notifications](../norms/notifications/README.md)）を決める。

### 運用の形を決める

起動、停止、ヘルスチェック（liveness と readiness）の扱い（[lifecycle](../norms/lifecycle/README.md)）、環境、顧客、時期で変わる値と知識の置き場と渡し方（[configuration](../norms/configuration/README.md)）、観測する対象とその形（[observability](../norms/observability/README.md)）、可用性と復旧の目標（[reliability](../norms/reliability/README.md)）を決める。

### 実現の機構を選ぶ

実現の機構を選ぶ。[reuse-before-new](../norms/scope/reuse-before-new.md) のステップの順に選び、[languages](../languages/) と [tools](../tools/) の採用を使う。採用されていない依存、製品、ツールを追加するなら、候補とバージョンを [dependency-adoption](../norms/scope/dependency-adoption.md) で選ぶ。
機能を LLM か学習したモデルで作るか、作るならどう評価し、置き換え、観測し、保護するかは [ai](../norms/ai/README.md) で決める。

### 決定を記録する

既定から外した判断は逸脱の一覧に、判断が割れる選択の理由は Git のコミットとコードのコメントに書く（[documentation](../norms/documentation/README.md)、[decision-records](../norms/documentation/decision-records.md)）。前提が成り立たないために置かなかった単位と、利用者に確かめていない判断の扱いも、同じ規範に従う。

## 止める条件

- [システムの性質を確かめる](#システムの性質を確かめる) で確かめる性質のうち、[コンテキストの境界と置く単位を決める](#コンテキストの境界と置く単位を決める) の単位を左右するものが確かめられない間は、その単位を決めない。依頼者に確かめる。
- [目的と必須の要件を言葉にする](#目的と必須の要件を言葉にする) で既製のものが目的を満たすなら、作る設計へ進まない。
- 根拠が足りない判断を、システムに固定しない。実験で根拠を得るか、未決として残し、未決の判断に依存する実現を決めない。
- 依頼の必須の成果が受入条件に対応していない間は、実装へ渡さない。
- 比べる案は採否を分けるものに限り、それ以上の候補を並べない。
- システムの性質により前提が成り立たないステップ（永続データの無いシステムにおける [データの正本と保存を決める](#データの正本と保存を決める) のキーとテーブル、外部の利用者のいないシステムにおける公開契約、利用者が所有者だけのシステムにおける認証と認可のエントリポイントなど）は行わない。

## 戻り先

- 既存のシステムの意味が確立していない: [recovery](./recovery.md)。
- 実装で仕様の矛盾や期待値の未決が見つかった: [要件と受入条件を定める](#要件と受入条件を定める)。
- システムの性質が変わった（配布を始めた、利用者を招いた）: [システムの性質を確かめる](#システムの性質を確かめる) から、変わった性質が前提を左右するステップだけ。
- 実験で案の採否を決めた: 採用する案は影響するステップへ戻って定め直し、却下する案は残す意味がある場合だけ、その理由を Git のコミットかコードのコメントに残す。

## 範囲外

- 見積りと体制。
