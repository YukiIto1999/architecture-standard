## 公開する event は、内部の event と別の型と契約にする

コンテキストの中で起きた事実を表す domain event と、コンテキストの外へ公開する integration event を別の型にし、公開するのは integration event に写した分だけにする。
これで、内部の語彙と詳細の変更が外の消費者を壊さない。
event は過去に起きた事実を表し、未来への命令の名前にしない。
event の型を置くことは、業務の事実としての保持（[preserve-facts-and-current-state](../../principles/data/preserve-facts-and-current-state.md)）、outbox への記録（[post-commit-effects](../resilience/post-commit-effects.md)）、外部への配送、event 列を状態の正本にすることのいずれも約束せず、それぞれを別に決める。

- 強さ: 既定
- 前提: コンテキストの外に消費者がいる event。内部の非同期処理だけに使う event は非適用。
- 引き換え: 二つの型と写像の保守。公開の分を絞るほど、消費者の要求で integration event を広げる変更が要る。
- 判定:
  - domain event の型や集約の内部の型を、そのまま外へ発行している。
  - event の型があることだけを理由に、事実として保持するか、outbox に記録するか、配送している。
  - event の名前が命令（`ShipOrder`）になっている。
