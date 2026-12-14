# 設計の順序

設計は、系の性質を確かめ、目的と要件を定め、語彙と型、責務、コンテキストの境界と置く単位の順に決めてから、実現の機構を選ぶ。
変更の設計では、変更が影響する判断と、その前提が変わる判断だけを決め直し、成り立ち続ける判断は再利用する。

## 順序

### 系の性質を確かめる

系の性質を確かめる（[scoped-reading](./rules/scoped-reading.md)）。状態の正本が系の外の既存の置き場にあるかも、ここで確かめる（[source-stays-in-place](../norms/facts/source-stays-in-place.md)）。
以降の段は、この性質で前提が成り立つ規範と手段だけを読む。

### 問題を定める

問題を定める。判断を左右する主張の根拠と決定の状態を分ける（[evidence-decision-separation](./rules/evidence-decision-separation.md)）。
どの段でも、判断の根拠が資料、契約、現行の観測で足りなければ、その判断に絞った使い捨ての実験で根拠を得る（[throwaway-experiments](../norms/change/throwaway-experiments.md)）。戻せない判断を下す時点は [defer-decisions](../norms/change/defer-decisions.md) による。変更の刻み方と決定の時点は [change](../norms/change/README.md) の規範で決める。

### 目的と必須の要件を言葉にする

目的と必須の要件を言葉にし（[requirements](../norms/requirements/README.md)、[purpose-driven-requirements](../norms/requirements/purpose-driven-requirements.md)）、作る前に、既製のものと既にあるもので満たせるかを目的の具体例で試す（[reuse-before-new](../norms/scope/reuse-before-new.md) の段 1）。満たせれば、この後の段は使い方と足りない部分の設計だけにする。
何を作り何を作らないか、作るものをどの形と重さにするかは [scope](../norms/scope/README.md) の規範で決める。
利用者の行動か業務の結果を変えるための機能なら、成果の仮説として、期待する指標の変化、測り方、判定の線と時期を書く（[outcome-hypotheses](../norms/requirements/outcome-hypotheses.md)）。

### 要件と受入条件を定める

要件と受入条件を定める（[verifiable-requirements](../norms/requirements/verifiable-requirements.md)、[executable-specification](../norms/verification/executable-specification.md)、[specification-quality](../norms/requirements/specification-quality.md)）。何をどの技法と期待値で確かめるかは [verification](../norms/verification/README.md) の規範で決める。
受入の語（完了、成功、失敗、状態）の意味は、依頼の文面でなく、契約、状態の正本、既存のテストで確かめてから使う。
依頼の必須の成果ごとに、受入条件、実現する作業単位、検証の経路を対応させる。成果が複数の段をまたぐ一つの流れなら、流れの端から端までを一つの受入条件として持つ。分割や再計画のたびにこの対応を更新し、抜けた成果を未達として戻す。
`法令や契約の要求: あり` の系では、従う法令と契約を一覧にして改正の追い方を決め（[statutory-change-tracking](../norms/business/statutory-change-tracking.md)）、法令が求める時間の記録（[statutory-time-records](../norms/business/statutory-time-records.md)）と、記録を保存してよい期間（[retention-deletion](../norms/facts/retention-deletion.md)）を受入条件に入れる。
品目の出所と行き先を辿ることが、回収、品質の調査、法令か取引先の要求で要るなら、辿る粒度と、記録を作る時点でつなぐ入りと出を要件にする（[lot-traceability](../norms/business/lot-traceability.md)）。

### 語彙と単位を決める

語彙と単位を決める（[naming](../norms/naming/README.md)、[unified-vocabulary](../norms/naming/unified-vocabulary.md)）。系に永続データがあれば、リソースの単位、同一性、範囲を、キーと表より前に決める（[resource-identity](../norms/persistence/resource-identity.md)）。
業務の専門家がいる系では、専門家と作る人が同じ場で、業務で起きる出来事を時間の順に並べるか、業務の筋を具体の物語として語り、語、規則、境界の候補を出してから決める。稼働中の系を置き換えるなら、現行の業務をこの形で取り戻すことを最初に行う（[legacy-replacement](../norms/change/legacy-replacement.md) の回収）。

### 型と操作を決める

型と操作を決める（[types](../norms/types/README.md)、[decisions-as-types](../norms/types/decisions-as-types.md)）。
系が金額を扱うなら、丸めと按分、通貨、照合、会計への受け渡しの型を [business](../norms/business/README.md) で決める。
系が品目の在庫の数を持つなら、数と原価を入出庫の事実から導き、引当、出庫の順、払出の単価を別々の規則にする型を決める（[inventory-from-movements](../norms/business/inventory-from-movements.md)）。
暗黙の制約があれば、合理的な小さい変更を一つ仮定し、破れる不変条件、利用者が観測する失敗、それを検出する手段までを辿る。

### 効果、失敗、並行の扱いを決める

副作用の置き場と表し方（[effects](../norms/effects/README.md)）、失敗と欠陥と取り消しの分け方（[failures](../norms/failures/README.md)）、並行の実行の所有、終了、取り消し、共有（[concurrency](../norms/concurrency/README.md)）を決める。

### データの正本と保存を決める

事実の正本、導出、保持、訂正、期間（[facts](../norms/facts/README.md)）、書き込みの判断と不変条件を確定する単位（[consistency](../norms/consistency/README.md)）、保存の形（[persistence](../norms/persistence/README.md)）、時刻と暦の持ち方（[time](../norms/time/README.md)）、写しを置くかと古さの閉じ方（[caching](../norms/caching/README.md)）、データを取り込んで範囲ごとに処理し他者へ公開する流れ（[pipelines](../norms/pipelines/README.md)）を決める。
事実と現在の情報の正本を定める（[one-source-per-fact](../norms/facts/one-source-per-fact.md)、[derive-state-from-facts](../norms/facts/derive-state-from-facts.md)）。

### 責務を決める

責務を決める（[split-by-change-reason](../norms/modularity/split-by-change-reason.md)）。

### コンテキストの境界と置く単位を決める

コンテキストの境界、置く単位、依存の向きを決める（[modularity](../norms/modularity/README.md)、[architecture](../norms/architecture/README.md)、[context-relationships](../norms/architecture/context-relationships.md)）。`tenant: 複数` なら、tenant を分ける層ごとの形と、受け入れから退去までの操作を決める（[tenancy](../norms/tenancy/README.md)）。
単位は [skeleton](../structure/skeleton.md) の最小の形から始め、[系の性質を確かめる](#系の性質を確かめる) で確かめた性質で前提が成り立つ契機の単位だけを足す（[proportional-mechanisms](../norms/scope/proportional-mechanisms.md)）。
[実装言語の選択](../languages/selection.md) で各単位の言語を決め、言語をまたぐ箇所を確かめてから、パッケージの分け方と [host から core への接続](../structure/runtimes/README.md) を決める。
現行を残す案に加え、責務や工程をなくす、統合する、実行時の検査を型や静的検査へ移す、既存の機構に任せる案のうち、採否を分けるものだけを比べる。比べる軸は、得られる結果、失敗の影響、運用と移行の費用である。
新しい系か、構造を大きく変える設計では、決める前に、順を付けた品質特性の場面（[verifiable-requirements](../norms/requirements/verifiable-requirements.md)）ごとに案を当てる。場面を満たせなくする判断（危険）、少し変えると応答が大きく変わる判断（敏感な点）、ある場面を良くすると別の場面を悪くする判断（引き換え）を書き出し、危険は影響と起こりやすさで重さを付ける。危険は書いた本人だけでなく、別の実行者にも挙げさせる。
公開契約の置き方は [contracts](../structure/contracts/layout.md)、信頼境界と認証と認可を強制する入口は [authentication](../norms/authentication/README.md) と [authorization](../norms/authorization/README.md) の規範のうち、前提が成り立つものに従って決める。
切り替えまでの併存や復旧にだけ要る構造は、目標の構造と分けて [migration](./migration.md) へ渡す。稼働中の系を置き換える設計なら、旧系の振る舞いの回収、忠実さの線、機能ごとの切り替えの順を決める（[legacy-replacement](../norms/change/legacy-replacement.md)）。

### 単位の間の連携を決める

非同期の連携（[messaging](../norms/messaging/README.md)）、重複した要求と再実行の見分け方（[idempotency](../norms/idempotency/README.md)）、複数の段にまたがる進行の調整と再開（[workflow](../norms/workflow/README.md)）、遠隔の依存の障害と過負荷への耐え方（[resilience](../norms/resilience/README.md)）を決める。

### 外との契約を決める

外との契約の表し方と導き方（[contracts](../norms/contracts/README.md)）、呼び出しの面の誤り、頁、要求の上限、再試行の意味（[apis](../norms/apis/README.md)）、契約を変えるときに誰のために何を保つか（[compatibility](../norms/compatibility/README.md)）を決める。

### 信頼境界と保護を決める

守る資産、想定する攻撃者、信頼境界を脅威モデルに書いてから（[threat-model](../norms/security/threat-model.md)）、攻撃面、伝送、権限、暗号、解釈系への入力の守り方（[security](../norms/security/README.md)）、主体の確かめ方とセッション（[authentication](../norms/authentication/README.md)）、許可と判定の場所（[authorization](../norms/authorization/README.md)）、秘密の保存、受け渡し、失効（[secrets](../norms/secrets/README.md)）、個人情報の保持と消去（[privacy](../norms/privacy/README.md)）、説明責任のための証跡（[audit-trail](../norms/audit-trail/README.md)）、依存と成果物の出所（[supply-chain](../norms/supply-chain/README.md)）を決める。

### 利用者面を組む

業務の流れの一部を置き換える面は、画面の一覧からでなく、利用者の作業の端から端までの流れと各段の困りごとを並べ、作る範囲をその流れの中に置いてから組む。
流れには、置き換える範囲の前と後にある既存の道具（帳票、表計算、別の系、紙、連絡の手段）も置き、誰が何をどの形で受け取り、誰へ渡すかを書く。作る範囲は、その受け渡しを残すか置き換えるかを決めてから選ぶ。前の道具から入力を受け取れないか、次の担当へ結果を渡せない範囲は、画面の中で操作が完結しても仕事を終えられない。
利用者が判断し操作する面の組み方（[experience](../norms/experience/README.md)）と、誰もが使える面にするために満たすこと（[accessibility](../norms/accessibility/README.md)。法令や契約が求める基準は [mandated-conformance](../norms/accessibility/mandated-conformance.md)、日本語の文字の対比は [cjk-text-contrast](../norms/accessibility/cjk-text-contrast.md)）を決める。
文言の言語と地域の書式（[localization](../norms/localization/README.md)）と、利用者の作業の外から送る通知（[notifications](../norms/notifications/README.md)）を決める。

### 運用の形を決める

起動、停止、生存と準備の扱い（[lifecycle](../norms/lifecycle/README.md)）、環境、顧客、時期で変わる値と知識の置き場と渡し方（[configuration](../norms/configuration/README.md)）、観測するものとその形（[observability](../norms/observability/README.md)）、可用性と復旧の目標（[reliability](../norms/reliability/README.md)）を決める。

### 実現の機構を選ぶ

実現の機構を選ぶ。[reuse-before-new](../norms/scope/reuse-before-new.md) の段の順に選び、[languages](../languages/) と [tools](../tools/) の採用を使う。採用の無い依存、製品、道具を足すなら、候補と版を [dependency-adoption](../norms/scope/dependency-adoption.md) で選ぶ。
機能を LLM か学習した model で作るか、採るならどう評価し、替え、観測し、守るかは [ai](../norms/ai/README.md) で決める。

### 決定を記録する

既定から外した判断は逸脱の一覧に、判断が割れる選択の理由は Git のコミットとコードの注釈に書く（[documentation](../norms/documentation/README.md)、[decision-records](../norms/documentation/decision-records.md)）。前提が成り立たずに置かなかった単位と、利用者に確かめていない判断の扱いは同じ規範による。

## 止める条件

- [系の性質を確かめる](#系の性質を確かめる) で確かめる性質のうち、[コンテキストの境界と置く単位を決める](#コンテキストの境界と置く単位を決める) の単位を左右するものが確かめられない間は、その単位を決めない。依頼者に確かめる。
- [目的と必須の要件を言葉にする](#目的と必須の要件を言葉にする) で既製のものが目的を満たすなら、作る設計へ進まない。
- 根拠が足りない判断を、システムに固定しない。実験で根拠を得るか、未決として残し、未決の判断に依存する実現を決めない。
- 依頼の必須の成果が受入条件に対応していない間は、実装へ渡さない。
- 比べる案は採否を分けるものに限り、それ以上の候補を並べない。
- 系の性質で前提が成り立たない段（永続データの無い系の [データの正本と保存を決める](#データの正本と保存を決める) のキーと表、外の利用側のいない系の公開契約、利用者が所有者だけの系の認証と認可の入口など）は行わない。

## 戻り先

- 既存のシステムの意味が確立していない: [recovery](./recovery.md)。
- 実装で仕様の矛盾や期待値の未決が見つかった: [要件と受入条件を定める](#要件と受入条件を定める)。
- 系の性質が変わった（配布を始めた、利用者を招いた）: [系の性質を確かめる](#系の性質を確かめる) から、変わった性質が前提を左右する段だけ。
- 実験で案の採否を決めた: 採る案は影響する段へ戻って定め直し、退ける案は残す意味がある場合だけ、その理由を Git のコミットかコードの注釈に残す。

## 範囲外

- 見積りと体制。
