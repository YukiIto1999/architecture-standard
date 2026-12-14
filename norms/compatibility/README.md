# compatibility

compatibility は、契約を変えるとき、誰のために何を保つかを決める規範の群である。
実在する利用側が依存する形は、互換を保つか利用側を移してから変え、名指しできる利用側がいなければ互換を作らない。
互換の処理は契約の境界に閉じ、正本のモデルを現在の意味だけで保つ。
event と永続した仕事の形は、新旧が並んで届く間も消費側を壊さずに変える。

変更の刻み方は [change](../change/README.md)、保存の形の移し方は [migration](../migration/README.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [event と永続した仕事の形は、新旧が並んで届く間も消費側を壊さずに変える](./event-contract-versioning.md) | 必須 | `外の利用側: いる` の公開 event か、配備をまたいで queue、outbox、行き止まりに旧い形で残る内部の仕事。 |
| [実在する利用側が依存する形は、互換を保つか、利用側を移行してから変える](./keep-contracts-for-real-consumers.md) | 必須 | `外の利用側: いる` 系か、`永続データ: 作り直せない` 系で旧い形の記録が残るか、旧い形の未処理のメッセージが配備をまたいで残る系で、その形を変えるとき。 |
| [互換の処理は契約の境界に閉じ、正本のモデルを現在の意味だけで保つ](./compatibility-isolation.md) | 既定 | `外の利用側: いる`。 |
| [互換の仕組みは名指しできる実在の利用側のためにだけ作り、その利用側の消滅を撤去の条件にする](./compatibility-only-for-real-consumers.md) | 既定 | 契約、保存形式、メッセージの形を変える系。 |

### 手段

- [event-contract-versioning](./event-contract-versioning.md)
  - [予約と内部の仕事を積む local queue は durable にし、旧版の有無は store の中身で確かめる](../../languages/csharp/publication.md#予約と内部の仕事を積む-local-queue-は-durable-にし旧版の有無は-store-の中身で確かめる)（languages/csharp/publication.md）
  - [契約に無い項目は deny_unknown_fields で拒まず、受けて記録する](../../languages/rust/translation.md#契約に無い項目は-deny_unknown_fields-で拒まず受けて記録する)（languages/rust/translation.md）
- [keep-contracts-for-real-consumers](./keep-contracts-for-real-consumers.md)
  - [契約に無い項目は deny_unknown_fields で拒まず、受けて記録する](../../languages/rust/translation.md#契約に無い項目は-deny_unknown_fields-で拒まず受けて記録する)（languages/rust/translation.md）
  - [互換の処理は契約の境界に閉じ、正本のモデルを現在の意味だけで保つ](./compatibility-isolation.md)（norms/compatibility/compatibility-isolation.md）
  - [増えうる集合を返す公開操作は、最初の版で頁を持たせる](../../structure/contracts/canonical.md#増えうる集合を返す公開操作は最初の版で頁を持たせる)（structure/contracts/canonical.md）
  - [公開した契約は追加で進化させ、破壊的な変化は版を分けて期限を決めて移す](../../structure/contracts/canonical.md#公開した契約は追加で進化させ破壊的な変化は版を分けて期限を決めて移す)（structure/contracts/canonical.md）
  - [shell と同梱するバックエンドは一組の配布と更新の単位にする](../../structure/runtimes/desktop/layout.md#shell-と同梱するバックエンドは一組の配布と更新の単位にする)（structure/runtimes/desktop/layout.md）
  - [機械向けの結果は stdout にだけ、契約にした形で出す](../../structure/surfaces/console/layout.md#機械向けの結果は-stdout-にだけ契約にした形で出す)（structure/surfaces/console/layout.md）
- [compatibility-only-for-real-consumers](./compatibility-only-for-real-consumers.md)
  - [版は期限つきで扱い、URL のパスに刻む恒久的な互換層を作らない](../../structure/contracts/canonical.md#版は期限つきで扱いurl-のパスに刻む恒久的な互換層を作らない)（structure/contracts/canonical.md）

<!-- generated:end -->
