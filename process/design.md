# 設計の順序

設計は、系の性質を確かめ、目的と要件を定め、語彙と型、責務、コンテキストの境界と置く単位の順に決めてから、実現の機構を選ぶ。
変更の設計では、変更が影響する判断と、その前提が変わる判断だけを決め直し、成り立ち続ける判断は再利用する。

## 順序

1. 系の性質を確かめる（[作業に共通の規律](./README.md)）。状態の正本が系の外の既存の置き場にあるかも、ここで確かめる（[source-stays-in-place](../principles/data/source-stays-in-place.md)）。
   以降の段は、この性質で前提が成り立つ規範と手段だけを読む。
2. 問題を定める。判断を左右する主張の根拠と決定の状態を分ける（[evidence-decision-separation](../principles/requirements/evidence-decision-separation.md)）。
   どの段でも、判断の根拠が資料、契約、現行の観測で足りなければ、その判断に絞った使い捨ての実験で根拠を得る（[throwaway-experiments](../principles/evolution/throwaway-experiments.md)）。戻せない判断を下す時点は [defer-decisions](../principles/evolution/defer-decisions.md) による。
3. 目的と必須の要件を言葉にし（[purpose-driven-requirements](../principles/requirements/purpose-driven-requirements.md)）、作る前に、既製のものと既にあるもので満たせるかを目的の具体例で試す（[reuse-before-new](../principles/construction/reuse-before-new.md) の段 1）。満たせれば、この後の段は使い方と足りない部分の設計だけにする。
4. 要件と受入条件を定める（[verifiable-requirements](../principles/requirements/verifiable-requirements.md)、[executable-specification](../principles/verification/executable-specification.md)、[specification-quality](../principles/requirements/specification-quality.md)）。
   受入の語（完了、成功、失敗、状態）の意味は、依頼の文面でなく、契約、状態の正本、既存のテストで確かめてから使う。
   依頼の必須の成果ごとに、受入条件、実現する作業単位、検証の経路を対応させる。成果が複数の段をまたぐ一つの流れなら、流れの端から端までを一つの受入条件として持つ。分割や再計画のたびにこの対応を更新し、抜けた成果を未達として戻す。
5. 語彙と単位を決める（[unified-vocabulary](../principles/naming/unified-vocabulary.md)）。系に永続データがあれば、リソースの単位、同一性、範囲を、キーと表より前に決める（[resource-identity](../concerns/persistence/resource-identity.md)）。
6. 型と操作を決める（[modeling](../principles/modeling/README.md)、[decisions-as-types](../principles/modeling/decisions-as-types.md)）。
   暗黙の制約があれば、合理的な小さい変更を一つ仮定し、破れる不変条件、利用者が観測する失敗、それを検出する手段までを辿る。
7. 責務を決める（[split-by-change-reason](../principles/separation/split-by-change-reason.md)）。
8. コンテキストの境界、置く単位、依存の向きを決める（[separation](../principles/separation/README.md)、[context-relationships](../principles/separation/context-relationships.md)）。
   単位は [skeleton](../structure/skeleton.md) の最小の形から始め、段 1 の性質で前提が成り立つ契機の単位だけを足す（[proportional-mechanisms](../principles/construction/proportional-mechanisms.md)）。
   [実装言語の選択](../languages/selection.md) で各単位の言語を決め、言語をまたぐ箇所を確かめてから、パッケージの分け方と [host から core への接続](../structure/runtimes/README.md) を決める。
   現行を残す案に加え、責務や工程をなくす、統合する、実行時の検査を型や静的検査へ移す、既存の機構に任せる案のうち、採否を分けるものだけを比べる。比べる軸は、得られる結果、失敗の影響、運用と移行の費用である。
   公開契約の置き方は [contracts](../structure/contracts/layout.md)、信頼境界と認証と認可を強制する入口は [authentication](../concerns/authentication/README.md) と [authorization](../concerns/authorization/README.md) の規範のうち、前提が成り立つものに従って決める。
   切り替えまでの併存や復旧にだけ要る構造は、目標の構造と分けて [migration](./migration.md) へ渡す。
9. 実現の機構を選ぶ。[reuse-before-new](../principles/construction/reuse-before-new.md) の段の順に選び、[languages](../languages/) と [tools](../tools/) の採用を使う。
   事実と現在の情報の正本を定める（[one-source-per-fact](../principles/data/one-source-per-fact.md)、[derive-state-from-facts](../principles/data/derive-state-from-facts.md)）。
10. 既定から外した判断は逸脱の一覧に、判断が割れる選択の理由は Git のコミットとコードの注釈に書く（[decision-records](../principles/documentation/decision-records.md)）。前提が成り立たずに置かなかった単位と、利用者に確かめていない判断の扱いは同じ規範による。

## 止める条件

- 段 1 の性質のうち段 8 の単位を左右するものが確かめられない間は、段 8 の単位を決めない。依頼者に確かめる。
- 段 3 で既製のものが目的を満たすなら、作る設計へ進まない。
- 根拠が足りない判断を、システムに固定しない。実験で根拠を得るか、未決として残し、未決の判断に依存する実現を決めない。
- 依頼の必須の成果が受入条件に対応していない間は、実装へ渡さない。
- 比べる案は採否を分けるものに限り、それ以上の候補を並べない。
- 段 1 の性質で前提が成り立たない段（永続データの無い系の段 5 のキーと表、外の利用側のいない系の公開契約、利用者が所有者だけの系の認証と認可の入口など）は行わない。

## 戻り先

- 既存のシステムの意味が確立していない: [recovery](./recovery.md)。
- 実装で仕様の矛盾や期待値の未決が見つかった: 段 4。
- 系の性質が変わった（配布を始めた、利用者を招いた）: 段 1 から、変わった性質が前提を左右する段だけ。
- 実験で案の採否を決めた: 採る案は影響する段へ戻って定め直し、退ける案は残す意味がある場合だけ、その理由を Git のコミットかコードの注釈に残す。

## 範囲外

- 見積りと体制。
