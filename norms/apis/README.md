# apis

apis は、呼び出しの面（HTTP、RPC、機械が読む出力）で、操作の意味、誤り、頁、要求の上限をどう決めるかと、他者の面を自動で呼ぶときに何を守るかの規範の群である。
操作に宣言する安全と冪等の意味は効果と一致させ、失敗は利用側の次の行動で分けて内部の詳細を含めずに返す。
要求と返す集合の大きさは契約の上限に収め、頁を辿る読み取りは要素を重複も欠落もさせず、一括の操作は一部の失敗を対象ごとに返す。
他者の系を自動で使うときは、相手が示す可否と速さに従う。

契約の型と正本は [contracts](../contracts/README.md)、重複した要求の見分け方は [idempotency](../idempotency/README.md)、上限に達したときの拒否は [admission-control](../resilience/admission-control.md) が持つ。
HTTP での実現は [structure/contracts/http](../../structure/contracts/http.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [呼び出しの面で操作に宣言する安全と冪等の意味を、操作の効果と一致させる](./declared-operation-semantics.md) | 必須 | 呼び出しの面が、仲介か client が再試行と cache の判断に使う操作の意味（HTTP の method など）を持つ。 |
| [信頼境界の外へ返すエラーは内部の詳細を含めず、詳細はサーバー側の記録に残す](./public-error-shape.md) | 必須 | `到達範囲: 組織のネットワーク / インターネット` か、`外の利用側: いる`。 |
| [頁を辿って全体を処理される読み取りは、一意の鍵で終わる並びと並びの値を指す続きで、要素を重複も欠落もさせない](./stable-pagination.md) | 必須 | 集合を頁か cursor で分けて返し、利用側が頁を辿って全体を処理する読み取り（同期、export、一括の処理、`外の利用側: いる` の契約の一覧）。 |
| [外へ返す失敗は、利用側の次の行動を機械で選べる分類で返し、入力の誤りは位置を添えてまとめて返す](./actionable-errors.md) | 既定 | `外の利用側: いる`。 |
| [公開の操作が受ける要求と返す集合の大きさを、契約に書いた上限と許す条件に限る](./bounded-operations.md) | 既定 | `外の利用側: いる` か `到達範囲: 組織のネットワーク / インターネット`。 |
| [複数の対象への一括の操作は、全体で一つの成否にするか対象ごとの結果を返すかを契約で決める](./partial-failure-results.md) | 既定 | 一つの要求で複数の対象を作るか変える操作が、外の利用側か別のプロセスへ公開されている。 |
| [他者の系を自動で使うときは、相手が示す可否と速さの意思に従い、名乗り、拒否を回避しない](./polite-automated-access.md) | 既定 | 系が、所有者の管理しない他者の系を、人の操作でなく自動で使うか取得する。 |

### 手段

- [declared-operation-semantics](./declared-operation-semantics.md)
  - [操作は資源のパスと標準の method で表し、method の安全と冪等の意味を効果と一致させる](../../structure/contracts/http.md#操作は資源のパスと標準の-method-で表しmethod-の安全と冪等の意味を効果と一致させる)（structure/contracts/http.md）
- [public-error-shape](./public-error-shape.md)
  - [外へ返すエラーは生成した接続と UseExceptionHandler で problem+json にし、例外の内容を載せない](../../languages/csharp/publication.md#外へ返すエラーは生成した接続と-useexceptionhandler-で-problemjson-にし例外の内容を載せない)（languages/csharp/publication.md）
  - [axum は認証の middleware で主体を特定し、handler は認証主体と生成 DTO を保護を適用する入口へ渡す](../../languages/rust/publication.md#axum-は認証の-middleware-で主体を特定しhandler-は認証主体と生成-dto-を保護を適用する入口へ渡す)（languages/rust/publication.md）
  - [信頼境界の外へ出す表現は、エラーの Display、source の連鎖、Debug の出力から作らない](../../languages/rust/translation.md#信頼境界の外へ出す表現はエラーの-displaysource-の連鎖debug-の出力から作らない)（languages/rust/translation.md）
  - [エラーは problem+json で返し、内部の詳細を写さない](../../structure/contracts/http.md#エラーは-problemjson-で返し内部の詳細を写さない)（structure/contracts/http.md）
- [stable-pagination](./stable-pagination.md)
  - [頁は opaque な cursor、頁の大きさの既定値と上限、安定した並びで表す](../../structure/contracts/canonical.md#頁は-opaque-な-cursor頁の大きさの既定値と上限安定した並びで表す)（structure/contracts/canonical.md）
- [actionable-errors](./actionable-errors.md)
  - [エラーは problem+json で返し、内部の詳細を写さない](../../structure/contracts/http.md#エラーは-problemjson-で返し内部の詳細を写さない)（structure/contracts/http.md）
- [bounded-operations](./bounded-operations.md)
  - [一つの操作が返す範囲は、利用側の一つの仕事を少ない往復で済ませる大きさにし、返す項目の選択で大きさを絞らせる](../../structure/contracts/canonical.md#一つの操作が返す範囲は利用側の一つの仕事を少ない往復で済ませる大きさにし返す項目の選択で大きさを絞らせる)（structure/contracts/canonical.md）
  - [頁は opaque な cursor、頁の大きさの既定値と上限、安定した並びで表す](../../structure/contracts/canonical.md#頁は-opaque-な-cursor頁の大きさの既定値と上限安定した並びで表す)（structure/contracts/canonical.md）

<!-- generated:end -->
