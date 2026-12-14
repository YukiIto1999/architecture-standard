# caching

caching は、写しをいつ置き、古さと無効化をどう閉じるかを決める規範の群である。
正本や計算から取り戻せる結果を保って再利用するときに、古い結果を返す範囲を閉じる。
[derive-state-from-facts](../facts/derive-state-from-facts.md) の控えのうち、正本と同じコミットで更新しない短命なもの（[facts](../facts/README.md) の語で cache）を詳細化する。

規範は、古い結果を許すかで分ける。
正本の今の値を確かめず、許す古さの範囲で再利用するものを取得 cache、入力と依存の同一を確かめて古い結果を許さずに再利用する決定的な計算を memo と呼ぶ。

プロセスの内側の cache と memo は複数の要求が共有する可変な状態であり、[no-shared-mutable-state](../concurrency/no-shared-mutable-state.md) の同期の機構の内側に閉じる。
HTTP の cache の適用は [structure/contracts/http](../../structure/contracts/http.md) が、cache の store の採用は [tools/platforms/valkey](../../tools/platforms/valkey.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [取得 cache は、依存する正本、許す古さ、無効化の対象を決めてから置き、古さをその範囲に閉じる](./bounded-staleness.md) | 必須 | 系が、正本の今の値を確かめずに結果を再利用する cache を持つ。 |
| [memo は、結果を決めるすべての入力と依存が同一だと確かめたときだけ再利用し、期限には頼らない](./deterministic-memo.md) | 必須 | 系が、古さを許さずに計算の結果を再利用する。 |

### 手段

- [bounded-staleness](./bounded-staleness.md)
  - [応答の cache の扱いは HTTP の cache の指示で示し、共有の cache を状態の置き場にしない](../../structure/contracts/http.md#応答の-cache-の扱いは-http-の-cache-の指示で示し共有の-cache-を状態の置き場にしない)（structure/contracts/http.md）
  - [可変な正本を取得する cache は、port の背後の adapter に置く](../../structure/core/infrastructure.md#可変な正本を取得する-cache-はport-の背後の-adapter-に置く)（structure/core/infrastructure.md）
  - [状態は正本の所在と寿命で分けて置く](../../structure/surfaces/viewer/layout.md#状態は正本の所在と寿命で分けて置く)（structure/surfaces/viewer/layout.md）
  - [取得 cache は cache-aside で置き、許す古さを超えない期限と書き込みでの無効化を付ける](../../tools/platforms/valkey.md#取得-cache-は-cache-aside-で置き許す古さを超えない期限と書き込みでの無効化を付ける)（tools/platforms/valkey.md）

<!-- generated:end -->
