# apis

apis は、呼び出しの面（HTTP、RPC、機械が読む出力）で、誤り、頁、要求の上限、再試行の意味をどう決めるかの規範の群である。
信頼境界の外へ返すエラーは内部の詳細を含めず、頁を辿る読み取りは要素を重複も欠落もさせない。

契約の型と正本は [contracts](../contracts/README.md)、重複した要求の見分け方は [idempotency](../idempotency/README.md)、上限に達したときの拒否は [admission-control](../resilience/admission-control.md) が持つ。
HTTP での実現は [structure/contracts/http](../../structure/contracts/http.md) が持つ。

## 規範

- [信頼境界の外へ返すエラーは内部の詳細を含めず、詳細はサーバー側の記録に残す](./public-error-shape.md) — 必須
- [頁を辿って全体を処理される読み取りは、一意の鍵で終わる並びと並びの値を指す続きで、要素を重複も欠落もさせない](./stable-pagination.md) — 必須
