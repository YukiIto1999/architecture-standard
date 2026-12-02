# construction

construction は、何を作るか作らないかと、要求されたものをどの形と重さで作るかの規範を置く。
作る前に既製のものと既にあるもので足りるかを確かめ、仕組みは前提が成り立つものだけを置き、単純な形を既定にし、要求されていないものを作らない。
置き場、名前、書き方の約束（structure のフォルダの構成、型名の接尾辞、Git のコミットの件名の形など）は、[consistent-patterns](./consistent-patterns.md) を実現する手段である。
型に何を持たせるかは [modeling](../modeling/README.md) が、副作用の置き場は [separation](../separation/README.md) が決める。

## 規律

- [作る前に、既製のものと既にあるもので目的を満たせるかを順に確かめ、満たす最初の段で止める](./reuse-before-new.md) — 既定
- [仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](./proportional-mechanisms.md) — 既定
- [要求を満たす形のうち、変更理由と処理の流れを追える最も単純な形を既定にする](./simplicity-by-default.md) — 既定
- [現に要求されていない要素を作らず、共通化は知識の一致で決める](./no-speculation.md) — 既定
- [顧客や対象ごとに違う知識は宣言に置き、実装は宣言をどの対象にも同じ規則で解釈する](./instance-knowledge-in-declarations.md) — 既定
- [置き場、名前、書き方は、共有の約束と既にある同じ目的の形に揃える](./consistent-patterns.md) — 既定
- [単純な形を崩す最適化は、計測が根拠を示した箇所にだけ入れる](./optimize-after-measurement.md) — 既定
- [想定内の失敗は戻り値の型に現し、欠陥とは分ける](./total-functions.md) — 既定
- [値は不変に扱い、処理を入力から出力を返す変換の合成で組む](./immutable-transformations.md) — 既定
