## 層を越えて上へ渡す失敗は受け手の語彙へ変換し、実行していた操作と元の原因を残す

下の層やライブラリの想定内の失敗を上へ渡すときは、上の層の操作の失敗の型のケースへ変換し、下の層の型（ドライバーの例外、通信クライアントのエラー）を上の層の型に出さない。変換するときは、実行していた操作（操作と対象の識別子）を加え、元の失敗を原因として保持する。上の層が場合分けしない失敗は一つのケースにまとめてよいが、原因は捨てない。
失敗を捕まえて捨て、成功や既定値で続けることはしない。欠陥とキャンセルは変換せずにそのまま通す（[failure-defect-cancellation](./failure-defect-cancellation.md)）。外へ返す応答に原因を出さないことは [public-error-shape](../../concerns/apis/public-error-shape.md) が定める。

- 強さ: 既定
- 前提: 想定内の失敗を、層、モジュール、ライブラリの境界を越えて上へ渡す処理。
- トレードオフ: 層ごとに変換の対応付けが要る。原因の連鎖を保つと、記録の量が増える。
- 詳細化する: [typed-expected-failures](./typed-expected-failures.md)
- 判定:
  - 下の層の失敗の型が、上の層の公開の操作の失敗の型にそのまま現れる。
  - 変換した失敗が、元の原因か、実行していた操作の情報を持たない。
  - 想定内の失敗を捕まえて、記録も伝播もせずに捨てている。

### 例

ドライバーの例外を上の層へそのまま通すと、呼び出し側がドライバーに依存し、どの注文で起きたかも分からない。

```text
reserve(orderId) = db.execute(insertReservation(orderId))   // throws DbUniqueViolation
```

上の層の語彙へ変換し、実行していた操作と原因を残す。

```text
reserve(orderId) =
  db.execute(insertReservation(orderId))
    .mapError(e => AlreadyReserved { orderId, cause: e })
```
