# apis

apis は、呼び出しの面（HTTP、RPC、機械が読む出力）で、誤り、頁、要求の上限、再試行の意味をどう決めるかの規範の群である。
信頼境界の外へ返すエラーは内部の詳細を含めず、頁を辿る読み取りは要素を重複も欠落もさせない。

契約の型と正本は [contracts](../contracts/README.md)、重複した要求の見分け方は [idempotency](../idempotency/README.md)、上限に達したときの拒否は [admission-control](../resilience/admission-control.md) が持つ。
HTTP での実現は [structure/contracts/http](../../structure/contracts/http.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [信頼境界の外へ返すエラーは内部の詳細を含めず、詳細はサーバー側の記録に残す](./public-error-shape.md) | 必須 | `到達範囲: 組織のネットワーク / インターネット` か、`外の利用側: いる`。 |
| [頁を辿って全体を処理される読み取りは、一意の鍵で終わる並びと並びの値を指す続きで、要素を重複も欠落もさせない](./stable-pagination.md) | 必須 | 集合を頁か cursor で分けて返し、利用側が頁を辿って全体を処理する読み取り（同期、export、一括の処理、`外の利用側: いる` の契約の一覧）。 |

### 手段

- [public-error-shape](./public-error-shape.md)
  - [外へ返すエラーは生成した接続と UseExceptionHandler で problem+json にし、例外の内容を載せない](../../languages/csharp/publication.md#外へ返すエラーは生成した接続と-useexceptionhandler-で-problemjson-にし例外の内容を載せない)（languages/csharp/publication.md）
  - [axum は認証の middleware で主体を特定し、handler は認証主体と生成 DTO を保護を適用する入口へ渡す](../../languages/rust/publication.md#axum-は認証の-middleware-で主体を特定しhandler-は認証主体と生成-dto-を保護を適用する入口へ渡す)（languages/rust/publication.md）
  - [信頼境界の外へ出す表現は、エラーの Display、source の連鎖、Debug の出力から作らない](../../languages/rust/translation.md#信頼境界の外へ出す表現はエラーの-displaysource-の連鎖debug-の出力から作らない)（languages/rust/translation.md）
  - [エラーは problem+json で返し、内部の詳細を写さない](../../structure/contracts/http.md#エラーは-problemjson-で返し内部の詳細を写さない)（structure/contracts/http.md）
- [stable-pagination](./stable-pagination.md)
  - [頁は opaque な cursor、頁の大きさの既定値と上限、安定した並びで表す](../../structure/contracts/canonical.md#頁は-opaque-な-cursor頁の大きさの既定値と上限安定した並びで表す)（structure/contracts/canonical.md）

<!-- generated:end -->
