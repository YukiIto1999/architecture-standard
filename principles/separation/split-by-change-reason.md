## 業務モデルは変更を求める役割と理由で分け、形の似たデータや処理を理由にまとめない

業務モデルとモジュールは、変更を求める役割（アクター。対象に目的を持ち、その目的から要求と変更の理由が生まれる役割）と変更の理由が同じものだけを一つの単位に置き、変わりそうな決定（データ形式、外部仕様、アルゴリズム）をそれぞれ一つの単位の内に隠す。
同じ人が担当していても目的が違えば別の役割である。部署、画面、表、権限の role、処理の段階、技術層、ファイルの種別、データの形が同じことは、分ける理由にもまとめる理由にもならない。
見た目が同じでも別の知識を表す処理は共通化しない（基準は [no-speculation](../construction/no-speculation.md)）。

- 強さ: 既定
- 前提: 対象に変更の理由が二つ以上ある。役割も変更の理由も一つの対象は分けない。
- 引き換え: 単位ごとに受け渡しの型と変換が増える。分けた単位をどの重さで実現するかは [proportional-mechanisms](../construction/proportional-mechanisms.md) が決める。
- 判定:
  - 一つの仕様変更が、変更理由の異なる複数の単位を書き換えている。または、一つの単位に別の役割のための条件分岐を足している。
  - 金額や日付のように形が同じことだけを理由に、別の役割の判断（見積と請求など）が一つのモデルか関数に集まっている。
  - 役割を持たない共通の置き場に、変更理由の異なる処理が集まっている（置き場の名前は [role-and-concreteness](../naming/role-and-concreteness.md)）。

### 例

入力、変換、整列の手順で分けると、行の格納形式を各モジュールが知り、形式の変更がすべてへ波及する。

```ts
class Shifter { constructor(private lines: Line[]) {} }
class Sorter { constructor(private lines: Line[]) {} }
```

格納形式を `LineStore` に隠せば、形式の変更は `LineStore` に留まる。

```ts
interface LineStore { add(line: Line): void; get(index: number): Line }
class Shifter { constructor(private lines: LineStore) {} }
class Sorter { constructor(private lines: LineStore) {} }
```
