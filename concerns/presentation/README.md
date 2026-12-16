# presentation

presentation は、画面に何を、どこに、どの順と形で見せるかを決める規範のグループである。
画面の語は利用者の業務の語にし、その場の判断に要る材料と操作を同じ場所に置き、今の判断に無関係なものを主な判断と同じ強さで並べない。画面の構成と遷移は作業の流れに沿わせ、状態が変わっても操作と主な領域の位置を動かさない。
項目を並べる体系は利用者が対象の何を知っているかで選び、見渡せない量の項目には検索と絞り込みを置く。数量の図は比べさせたい関係で種類を選び、推定、予測、生成の出力は確かな値と区別して見せる。
対象は `UI: ターミナル / GUI` の両方で、規範ごとに前提で対象を絞る。

利用者の操作への応え方と誤りの防ぎ方は [interaction](../interaction/README.md)、障害のある人を含む誰もが使えるための基準は [accessibility](../accessibility/README.md)、文言の言語と地域の書式は [localization](../localization/README.md)、モデルに固有の出力の見せ方は [ai](../ai/README.md) が扱う。
console の入出力の形は [console](../../means/skeleton/surfaces/console/layout.md)、viewer の構造は [viewer](../../means/skeleton/surfaces/viewer/layout.md) が扱う。

- 対象: 画面に何をどこにどの順と形で見せるか
- 前提: `UI: ターミナル / GUI`

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [その場の判断に要る材料と操作を同じ場所に置き、画面は判断の境目で分ける](./decision-context-colocation.md) | 既定 | `UI: ターミナル / GUI` で、利用者が判断して操作する画面。 |
| [項目と機能を並べる体系は、利用者が対象の何を知っているかと、決まった対象を取りに来るか見て回るかで選ぶ](./item-ordering.md) | 既定 | `UI: ターミナル / GUI` で、利用者が項目か機能を選ぶ一覧かメニューがある画面。 |
| [今の判断に無関係なものを主な判断と同じ強さで並べず、文言は結論と操作を先に書く](./presentation-priority.md) | 既定 | `UI: ターミナル / GUI`。 |
| [数量の図は比べさせたい関係で種類を選び、長さと面積を値に比例させ、色だけに意味を持たせない](./quantitative-charts.md) | 既定 | `UI: GUI` で、利用者に数量を図で見せる画面。 |
| [見渡せない量の項目には検索と絞り込みを置き、0 件の結果に次の手を示す](./searchable-collections.md) | 既定 | `UI: GUI` で、利用者が一覧で見渡せない量の項目から探す画面。 |
| [状態が変わっても、操作と主な領域の位置を動かさない](./stable-layout.md) | 既定 | `UI: GUI`。 |
| [推定、予測、生成の出力は確かな値と区別して見せ、不確かさと根拠と確かめる手段を添える](./uncertain-output-display.md) | 既定 | `UI: ターミナル / GUI` で、推定、予測、サンプルからの値か、確率的に生成した出力を利用者に見せる画面。 |
| [画面の語を利用者の業務の語にし、操作名から結果を予測できるようにする](./user-vocabulary-affordance.md) | 既定 | `UI: ターミナル / GUI`。 |
| [画面の構成と遷移を作業の流れに沿わせ、戻っても作業の文脈を失わせない](./workflow-aligned-navigation.md) | 既定 | `UI: GUI` で、複数の画面や領域を行き来する UI。 |

### 手段

- [workflow-aligned-navigation](./workflow-aligned-navigation.md)
  - [一覧と詳細は、ルートを分けるなら別のページに、並置するなら一つのページのウィジェットにし、一覧の条件を URL に置く](../../means/skeleton/surfaces/viewer/layout.md#一覧と詳細はルートを分けるなら別のページに並置するなら一つのページのウィジェットにし一覧の条件を-url-に置く)（means/skeleton/surfaces/viewer/layout.md）

<!-- generated:end -->
