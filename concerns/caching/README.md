# caching

caching は、正本と同じコミットで更新しないコピー（キャッシュ、メモ、レプリカ）を、どれだけ古いまま読ませ、どう無効にするかを決める規範のグループである。
正本や計算から取り戻せる結果を保持して再利用するときに、古い結果を返す範囲を限定する。
[derive-state-from-facts](../../principles/data/derive-state-from-facts.md) の導出データのうち、正本と同じコミットで更新しない短命なもの（[data](../../principles/data/README.md) の語でキャッシュ）を詳細化する。
正本をレプリケーションして遅れて更新されるコピーから読ませる構成では、読み手に保証する一貫性を経路ごとに決める。

規範は、古い結果を許すかで分ける。
正本の今の値を確かめず、許す古さの範囲で再利用するものを取得キャッシュ、入力と依存の同一を確かめて古い結果を許さずに再利用する決定的な計算をメモ化と呼ぶ。
レプリカから読む経路は、コピーが反映した正本の位置で保証を守る。

プロセス内のキャッシュとメモ化は複数のリクエストが共有する可変な状態であり、[no-shared-mutable-state](../concurrency/no-shared-mutable-state.md) の同期機構の内側に閉じ込める。
HTTP キャッシュの適用は [means/skeleton/contracts/http](../../means/skeleton/contracts/http.md) が、キャッシュストアの採用は [means/valkey](../../means/valkey.md) が扱う。

- 対象: 正本と同じコミットで更新しないコピー（キャッシュ、メモ、レプリカ）の古さと無効化
- 前提: 常に

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [取得キャッシュは、依存する正本、許す古さ、無効化の対象を決めてから置き、古さをその範囲に収める](./bounded-staleness.md) | 必須 | システムが、正本の今の値を確かめずに結果を再利用するキャッシュを使う。 |
| [メモ化は、結果を決めるすべての入力と依存が同一だと確かめたときだけ再利用し、期限には頼らない](./deterministic-memo.md) | 必須 | システムが、古さを許さずに計算の結果を再利用する。 |
| [遅れて更新されるコピーから読む経路では、読み手に保証する一貫性を経路ごとに決め、コピーが反映した正本の位置で守る](./replica-read-guarantees.md) | 既定 | システムが、正本とは別に遅れて更新されるコピーから利用者へ読ませる経路を持つ。 |

### 手段

- [bounded-staleness](./bounded-staleness.md)
  - [応答のキャッシュの扱いは HTTP のキャッシュ指示で示し、共有キャッシュを状態の置き場にしない](../../means/skeleton/contracts/http.md#応答のキャッシュの扱いは-http-のキャッシュ指示で示し共有キャッシュを状態の置き場にしない)（means/skeleton/contracts/http.md）
  - [可変な正本を取得するキャッシュは、port の背後の adapter に置く](../../means/skeleton/core/infrastructure.md#可変な正本を取得するキャッシュはport-の背後の-adapter-に置く)（means/skeleton/core/infrastructure.md）
  - [状態は正本の所在と寿命で分けて置く](../../means/skeleton/surfaces/viewer/layout.md#状態は正本の所在と寿命で分けて置く)（means/skeleton/surfaces/viewer/layout.md）
  - [取得結果のキャッシュはキャッシュアサイドで置き、許容する古さを超えない期限と書き込み時の無効化を付ける](../../means/valkey.md#取得結果のキャッシュはキャッシュアサイドで置き許容する古さを超えない期限と書き込み時の無効化を付ける)（means/valkey.md）

<!-- generated:end -->
