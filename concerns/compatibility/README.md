# compatibility

compatibility は、契約を変えるとき、誰のために何を保つかを決める規範のグループである。
実在する利用者が依存する形は、互換を保つか利用者を移行させてから変え、名指しできる利用者がいなければ互換を作らない。
互換の処理は契約の境界に閉じ込め、正本のモデルは現在の意味だけで保つ。
イベントと永続化したジョブの形は、新旧が並んで届く間もコンシューマーを壊さずに変える。
互換を壊す変更は配布する前に機械的な照合で見つけ、公開したものを廃止するときは、利用者が移行できる期間と経路を先に示す。

変更の刻み方は [change](../../principles/change/README.md)、保存形式の移行は [migration](../migration/README.md) で扱う。

- 対象: 契約を変えるときに誰のために何を保つか
- 前提: `外部の利用者: いる`

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [イベントと永続化したジョブの形は、新旧が並行して届く間もコンシューマーを壊さずに変える](./event-contract-versioning.md) | 必須 | `外部の利用者: いる` の公開イベントか、デプロイをまたいでキュー、アウトボックス、デッドレターキューに古い形で残る内部のジョブ。 |
| [実在する利用者が依存する形は、互換を保つか、利用者を移行してから変える](./keep-contracts-for-real-consumers.md) | 必須 | `外部の利用者: いる` のシステムか、`永続データ: 作り直せない` のシステムで古い形の記録が残るか、古い形の未処理のメッセージがデプロイをまたいで残るシステムで、その形を変えるとき。 |
| [公開した契約、バージョン、機能を止めるときは、利用者が移行できる期間と経路を先に示し、残っている利用を測ってから止める](./announced-retirement.md) | 既定 | `外部の利用者: いる`。 |
| [契約の互換性を壊す変更は、配布する前に機械の照合で見つける](./check-contract-changes.md) | 既定 | `外部の利用者: いる` か、別々にデプロイするコンポーネントの間で契約かデータの形を交換する。 |
| [互換性の処理は契約の境界に閉じ込め、正本のモデルは現在の意味だけで保つ](./compatibility-isolation.md) | 既定 | `外部の利用者: いる`。 |
| [互換の仕組みは特定できる実在の利用者のためにだけ作り、その利用者がいなくなることを撤去の条件にする](./compatibility-only-for-real-consumers.md) | 既定 | 契約、保存形式、メッセージの形を変えるシステム。 |
| [別々にデプロイする相手から受けた本文の未知の項目は、拒まずに無視し、無視したことを記録する](./unknown-fields-ignored-and-recorded.md) | 既定 | システムが、別々にデプロイする相手から構造を持つ本文（JSON、Protocol Buffers など）を受け取る。 |

### 手段

- [event-contract-versioning](./event-contract-versioning.md)
  - [予約と内部のジョブを積むローカルキューは永続化し、旧バージョンの有無はストアの中身で確かめる](../../means/csharp/publication.md#予約と内部のジョブを積むローカルキューは永続化し旧バージョンの有無はストアの中身で確かめる)（means/csharp/publication.md）
  - [契約に無い項目は `deny_unknown_fields` で拒まず、受けて記録する](../../means/rust/translation.md#契約に無い項目は-deny_unknown_fields-で拒まず受けて記録する)（means/rust/translation.md）
- [keep-contracts-for-real-consumers](./keep-contracts-for-real-consumers.md)
  - [互換性の処理は契約の境界に閉じ込め、正本のモデルは現在の意味だけで保つ](./compatibility-isolation.md)（concerns/compatibility/compatibility-isolation.md）
  - [契約に無い項目は `deny_unknown_fields` で拒まず、受けて記録する](../../means/rust/translation.md#契約に無い項目は-deny_unknown_fields-で拒まず受けて記録する)（means/rust/translation.md）
  - [公開した契約は追加で進化させ、破壊的な変更はバージョンを分けて期限を決めて移行する](../../means/skeleton/contracts/canonical.md#公開した契約は追加で進化させ破壊的な変更はバージョンを分けて期限を決めて移行する)（means/skeleton/contracts/canonical.md）
  - [シェルと同梱するバックエンドは、一つの配布と更新の単位にする](../../means/skeleton/runtimes/desktop/layout.md#シェルと同梱するバックエンドは一つの配布と更新の単位にする)（means/skeleton/runtimes/desktop/layout.md）
  - [機械向けの結果は標準出力にだけ、契約にした形で出す](../../means/skeleton/surfaces/console/layout.md#機械向けの結果は標準出力にだけ契約にした形で出す)（means/skeleton/surfaces/console/layout.md）
- [announced-retirement](./announced-retirement.md)
  - [破壊的なバージョンはパスの先頭のメジャーバージョンで分け、止める経路は廃止のヘッダーで知らせる](../../means/skeleton/contracts/http.md#破壊的なバージョンはパスの先頭のメジャーバージョンで分け止める経路は廃止のヘッダーで知らせる)（means/skeleton/contracts/http.md）
- [check-contract-changes](./check-contract-changes.md)
  - [配布するパッケージは、前回公開したバージョンをベースラインにしたパッケージの検証と、診断 ID のリリース追跡を `dotnet pack` で通す](../../means/csharp/publication.md#配布するパッケージは前回公開したバージョンをベースラインにしたパッケージの検証と診断-id-のリリース追跡を-dotnet-pack-で通す)（means/csharp/publication.md）
  - [配るクレートは、前回公開したバージョンとの公開 API の差を cargo-semver-checks で確かめてからバージョンを決める](../../means/rust/publication.md#配るクレートは前回公開したバージョンとの公開-api-の差を-cargo-semver-checks-で確かめてからバージョンを決める)（means/rust/publication.md）
  - [公開した契約は追加で進化させ、破壊的な変更はバージョンを分けて期限を決めて移行する](../../means/skeleton/contracts/canonical.md#公開した契約は追加で進化させ破壊的な変更はバージョンを分けて期限を決めて移行する)（means/skeleton/contracts/canonical.md）
- [compatibility-only-for-real-consumers](./compatibility-only-for-real-consumers.md)
  - [バージョンは期限つきで扱い、URL のパスに刻む恒久的な互換層を作らない](../../means/skeleton/contracts/canonical.md#バージョンは期限つきで扱いurl-のパスに刻む恒久的な互換層を作らない)（means/skeleton/contracts/canonical.md）
  - [破壊的なバージョンはパスの先頭のメジャーバージョンで分け、止める経路は廃止のヘッダーで知らせる](../../means/skeleton/contracts/http.md#破壊的なバージョンはパスの先頭のメジャーバージョンで分け止める経路は廃止のヘッダーで知らせる)（means/skeleton/contracts/http.md）
- [unknown-fields-ignored-and-recorded](./unknown-fields-ignored-and-recorded.md)
  - [契約に無い項目は `deny_unknown_fields` で拒まず、受けて記録する](../../means/rust/translation.md#契約に無い項目は-deny_unknown_fields-で拒まず受けて記録する)（means/rust/translation.md）
  - [公開した契約は追加で進化させ、破壊的な変更はバージョンを分けて期限を決めて移行する](../../means/skeleton/contracts/canonical.md#公開した契約は追加で進化させ破壊的な変更はバージョンを分けて期限を決めて移行する)（means/skeleton/contracts/canonical.md）

<!-- generated:end -->
