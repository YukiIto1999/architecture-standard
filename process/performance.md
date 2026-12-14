# 性能の調査の順序

性能の調査は、目標を外れた遅さ、変更をまたぐ比較で見つけた退行、容量が尽きる見込みの原因を測って絞り、直したことを同じ条件の計測で確かめる。

## 順序

### 入口を分けて確かめる

入口によって、確かめることと、調査を続ける基準が違う。いまの遅さが目標の内にあることは、退行と容量の調査を打ち切る理由にならない。
- 症状（報告か警報の遅さ）: 目標の指標（[service-level-objectives](../norms/reliability/service-level-objectives.md)）で、どの経路のどの百分位がどれだけ外れたかを確かめる。目標を外れていなければ、症状としての調査は始めない。
- 比較で見つけた退行: どの変更で変わったかを時系列から絞ってから、目標を外すかで直すかを決める（[performance-regression-detection](../norms/performance/performance-regression-detection.md)）。目標の内でも、変わった変更と量を記録に残す。
- 容量の警告: 伸びの傾向から資源か基盤の上限が尽きる時刻を見積もり、移す、分ける、増やす、上限を申請するのにかかる時間と比べる（[capacity-headroom](../norms/performance/capacity-headroom.md)）。手を打ち終える前に尽きる見込みなら、いまの遅さが目標の内でも調査を続ける。

### 測る条件を決める

本番の負荷の形、データ量、cache の状態を再現する条件を決め、直す前の値をその条件で測る（[performance](../norms/performance/README.md)）。

### 原因を測って絞る

まず要求の側を速さ、失敗の率、時間の分布で見て遅い経路を決め、その経路が使う資源（CPU、memory、disk、network、接続と lock の pool）ごとに使用率、飽和（待ちの量）、エラーを順に見て、支配的な資源を決める。平均でなく分布で見る。
次に profiler、trace、問い合わせの数と計画を使い、時間か資源を最も多く使う箇所を測って絞る。CPU の profile は待ちの時間を見せないので、待ちが支配的なら off-CPU の時間か trace の待ちを別に見る。推測で箇所を決めない。本番でしか再現しなければ、本番の標本化の profiler と trace を使う。

### 直して前後を比べる

設計の時点で選ぶべき形（計算量、一括の読み取り、索引）の欠けなら直し、単純な形を崩す最適化は [optimize-after-measurement](../norms/scope/optimize-after-measurement.md) の条件で入れる。直した後に同じ条件で測り、改善を確かめられなければ戻す。

### 退行の検出に載せる

直した経路の計測を、変更をまたいで比べる計測に加え、同じ退行を見つけられるようにする（[performance-regression-detection](../norms/performance/performance-regression-detection.md)）。容量が足りなかったなら、容量の見込みを直す（[capacity-headroom](../norms/performance/capacity-headroom.md)）。

## 止める条件

- 症状の入口で、目標を外れていない: 症状としての調査を始めない。退行か容量の兆候があれば、その入口で確かめる。
- 退行か容量の入口で、変わった変更か尽きる時刻を確かめていない: 目標の内にあることを理由に打ち切らない。
- 直す前の値を、決めた条件で測れていない: 直さない。
- 改善を同じ条件の計測で確かめられない: 変更を戻す。

## 戻り先

- 直す変更: [implementation](./implementation.md) か、振る舞いを変えないなら [refactoring](./refactoring.md)。
- 目標そのものの見直しか、置く単位や依存の変更が要る: [design](./design.md)。

## 範囲外

- 障害として影響を止めること（[incident](./incident.md)）。
