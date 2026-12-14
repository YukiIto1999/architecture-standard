# compatibility

compatibility は、契約を変えるとき、誰のために何を保つかを決める規範の群である。
実在する利用側が依存する形は、互換を保つか利用側を移してから変え、名指しできる利用側がいなければ互換を作らない。
互換の処理は契約の境界に閉じ、正本のモデルを現在の意味だけで保つ。
event と永続した仕事の形は、新旧が並んで届く間も消費側を壊さずに変える。

変更の刻み方は [change](../change/README.md)、保存の形の移し方は [migration](../migration/README.md) が持つ。

## 規範

- [実在する利用側が依存する形は、互換を保つか、利用側を移行してから変える](./keep-contracts-for-real-consumers.md) — 必須
- [互換の仕組みは名指しできる実在の利用側のためにだけ作り、その利用側の消滅を撤去の条件にする](./compatibility-only-for-real-consumers.md) — 既定
- [互換の処理は契約の境界に閉じ、正本のモデルを現在の意味だけで保つ](./compatibility-isolation.md) — 既定
- [event と永続した仕事の形は、新旧が並んで届く間も消費側を壊さずに変える](./event-contract-versioning.md) — 必須
