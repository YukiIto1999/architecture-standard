## 単純な形を崩す最適化は、計測が根拠を示した箇所にだけ入れる

最適化とは、性能のために単純な形を崩す変更（cache、非正規化、性能のための並列化、特化したアルゴリズム、低水準の書き換え）であり、計測で支配的な箇所を特定して改善の見込みを示した後に、その箇所にだけ入れる。入れた後は同じ条件の計測で改善を確かめ、確かめられなければ外す。
比べる計測は、分布の百分位で、負荷と環境を揃えた前後で行い、cache を使う経路では cache が空の状態を含める。性能と容量の目標は concerns の [service-level-objectives](../../concerns/observability/service-level-objectives.md) が持つ。
要求の規模に見合う計算量とデータ構造、N+1 を避けた一括の読み取り（[bounded-query-count](../../concerns/persistence/bounded-query-count.md)）、外部キーと判定に使う列の索引（[measured-physical-optimization](../../concerns/persistence/measured-physical-optimization.md)）、独立した入出力を同時に待つことは最適化に当たらず、設計の時点で選ぶ。

- 強さ: 既定
- 前提: 性能のために単純な形を崩す変更。
- 引き換え: 計測の手間と、計測するまで単純な形の性能で済ませる費用。
- 詳細化する: [simplicity-by-default](./simplicity-by-default.md)
- 判定:
  - 計測の根拠を示せない cache、非正規化、並列化、特化した実装がある。
  - 改善の主張が、平均だけ、条件の揃わない前後の比較、または cache が温まった状態だけの計測に基づいている。
