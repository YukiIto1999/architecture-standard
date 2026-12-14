# compatibility

compatibility は、契約を変えるとき、誰のために何を保つかを決める規範の群である。
実在する利用側が依存する形は、互換を保つか利用側を移してから変え、名指しできる利用側がいなければ互換を作らない。
互換の処理は契約の境界に閉じ、正本のモデルを現在の意味だけで保つ。
event と永続した仕事の形は、新旧が並んで届く間も消費側を壊さずに変える。
互換を壊す変更は配る前に機械の照合で見つけ、公開したものを止めるときは利用側が移れる期間と経路を先に示す。

変更の刻み方は [change](../change/README.md)、保存の形の移し方は [migration](../migration/README.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [event と永続した仕事の形は、新旧が並んで届く間も消費側を壊さずに変える](./event-contract-versioning.md) | 必須 | `外の利用側: いる` の公開 event か、配備をまたいで queue、outbox、行き止まりに旧い形で残る内部の仕事。 |
| [実在する利用側が依存する形は、互換を保つか、利用側を移行してから変える](./keep-contracts-for-real-consumers.md) | 必須 | `外の利用側: いる` 系か、`永続データ: 作り直せない` 系で旧い形の記録が残るか、旧い形の未処理のメッセージが配備をまたいで残る系で、その形を変えるとき。 |
| [公開した契約、版、機能を止めるときは、利用側が移れる期間と経路を先に示し、残る利用を測ってから止める](./announced-retirement.md) | 既定 | `外の利用側: いる`。 |
| [契約の互換を壊す変更は、配る前に機械の照合で見つける](./check-contract-changes.md) | 既定 | `外の利用側: いる` か、別々に配備する部品の間で契約かデータの形を交換する。 |
| [互換の処理は契約の境界に閉じ、正本のモデルを現在の意味だけで保つ](./compatibility-isolation.md) | 既定 | `外の利用側: いる`。 |
| [互換の仕組みは名指しできる実在の利用側のためにだけ作り、その利用側の消滅を撤去の条件にする](./compatibility-only-for-real-consumers.md) | 既定 | 契約、保存形式、メッセージの形を変える系。 |
| [別々に配備する相手から受けた本文の未知の項目は、拒まずに無視し、無視したことを記録する](./unknown-fields-ignored-and-recorded.md) | 既定 | 系が、別々に配備する相手から構造を持つ本文（JSON、protobuf など）を受ける。 |

### 手段

- [event-contract-versioning](./event-contract-versioning.md)
  - [予約と内部の仕事を積む local queue は durable にし、旧版の有無は store の中身で確かめる](../../languages/csharp/publication.md#予約と内部の仕事を積む-local-queue-は-durable-にし旧版の有無は-store-の中身で確かめる)（languages/csharp/publication.md）
  - [契約に無い項目は deny_unknown_fields で拒まず、受けて記録する](../../languages/rust/translation.md#契約に無い項目は-deny_unknown_fields-で拒まず受けて記録する)（languages/rust/translation.md）
- [keep-contracts-for-real-consumers](./keep-contracts-for-real-consumers.md)
  - [契約に無い項目は deny_unknown_fields で拒まず、受けて記録する](../../languages/rust/translation.md#契約に無い項目は-deny_unknown_fields-で拒まず受けて記録する)（languages/rust/translation.md）
  - [互換の処理は契約の境界に閉じ、正本のモデルを現在の意味だけで保つ](./compatibility-isolation.md)（norms/compatibility/compatibility-isolation.md）
  - [公開した契約は追加で進化させ、破壊的な変化は版を分けて期限を決めて移す](../../structure/contracts/canonical.md#公開した契約は追加で進化させ破壊的な変化は版を分けて期限を決めて移す)（structure/contracts/canonical.md）
  - [shell と同梱するバックエンドは一組の配布と更新の単位にする](../../structure/runtimes/desktop/layout.md#shell-と同梱するバックエンドは一組の配布と更新の単位にする)（structure/runtimes/desktop/layout.md）
  - [機械向けの結果は stdout にだけ、契約にした形で出す](../../structure/surfaces/console/layout.md#機械向けの結果は-stdout-にだけ契約にした形で出す)（structure/surfaces/console/layout.md）
- [announced-retirement](./announced-retirement.md)
  - [破壊的な版はパスの先頭の大きな版で分け、止める経路は廃止のヘッダーで知らせる](../../structure/contracts/http.md#破壊的な版はパスの先頭の大きな版で分け止める経路は廃止のヘッダーで知らせる)（structure/contracts/http.md）
- [check-contract-changes](./check-contract-changes.md)
  - [配る package は、前の公開版を baseline にした package validation と、診断の識別子の release tracking を pack で通す](../../languages/csharp/publication.md#配る-package-は前の公開版を-baseline-にした-package-validation-と診断の識別子の-release-tracking-を-pack-で通す)（languages/csharp/publication.md）
  - [配る crate は、前の公開版との公開 API の差を cargo-semver-checks で確かめてから版を決める](../../languages/rust/publication.md#配る-crate-は前の公開版との公開-api-の差を-cargo-semver-checks-で確かめてから版を決める)（languages/rust/publication.md）
  - [公開した契約は追加で進化させ、破壊的な変化は版を分けて期限を決めて移す](../../structure/contracts/canonical.md#公開した契約は追加で進化させ破壊的な変化は版を分けて期限を決めて移す)（structure/contracts/canonical.md）
- [compatibility-only-for-real-consumers](./compatibility-only-for-real-consumers.md)
  - [版は期限つきで扱い、URL のパスに刻む恒久的な互換層を作らない](../../structure/contracts/canonical.md#版は期限つきで扱いurl-のパスに刻む恒久的な互換層を作らない)（structure/contracts/canonical.md）
  - [破壊的な版はパスの先頭の大きな版で分け、止める経路は廃止のヘッダーで知らせる](../../structure/contracts/http.md#破壊的な版はパスの先頭の大きな版で分け止める経路は廃止のヘッダーで知らせる)（structure/contracts/http.md）
- [unknown-fields-ignored-and-recorded](./unknown-fields-ignored-and-recorded.md)
  - [契約に無い項目は deny_unknown_fields で拒まず、受けて記録する](../../languages/rust/translation.md#契約に無い項目は-deny_unknown_fields-で拒まず受けて記録する)（languages/rust/translation.md）
  - [公開した契約は追加で進化させ、破壊的な変化は版を分けて期限を決めて移す](../../structure/contracts/canonical.md#公開した契約は追加で進化させ破壊的な変化は版を分けて期限を決めて移す)（structure/contracts/canonical.md）

<!-- generated:end -->
