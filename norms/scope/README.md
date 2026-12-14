# scope

scope は、何を作り何を作らないかと、作るものをどの形と重さにするかを決める規範の群である。
作る前に既製のものと既にあるもので足りるかを確かめ、仕組みは前提が成り立つものだけを置き、単純な形を既定にし、要求されていないものを作らない。
単純な形を崩す最適化は、計測が根拠を示した箇所に限る。

型に何を持たせるかは [types](../types/README.md)、副作用の置き場は [effects](../effects/README.md)、置き場と名前と書き方の約束は [consistent-patterns](../code/consistent-patterns.md) が持つ。
性能、容量、可用性の目標は [reliability](../reliability/README.md) が決める。

## 規範

- [現に要求されていない要素を作らず、共通化は知識の一致で決める](./no-speculation.md) — 既定
- [要求を満たす形のうち、変更理由と処理の流れを追える最も単純な形を既定にする](./simplicity-by-default.md) — 既定
- [作る前に、既製のものと既にあるもので目的を満たせるかを順に確かめ、満たす最初の段で止める](./reuse-before-new.md) — 既定
- [仕組みは前提が成り立つものだけを置き、その重さを利用者と寿命と変更の頻度に合わせる](./proportional-mechanisms.md) — 既定
- [単純な形を崩す最適化は、計測が根拠を示した箇所にだけ入れる](./optimize-after-measurement.md) — 既定
