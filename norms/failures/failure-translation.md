## 層を越えて上へ渡す失敗は受け手の語彙へ訳し、していたことと元の原因を残す

下の層やライブラリの想定内の失敗を上へ渡すときは、上の層の operation の失敗の型の場合へ訳し、下の層の型（driver の例外、通信のクライアントのエラー）を上の層の型に出さない。訳すときは、していたこと（操作と対象の識別子）を足し、元の失敗を原因として保つ。上の層が場合分けしない失敗は、一つの場合にまとめてよいが、原因は捨てない。
失敗を捕まえて捨て、成功や既定値で続けない。欠陥と取り消しは訳さずにそのまま通し（[failure-defect-cancellation](./failure-defect-cancellation.md)）、外へ返す応答に原因を出さないことは [public-error-shape](../apis/public-error-shape.md) が持つ。

- 強さ: 既定
- 前提: 想定内の失敗を、層、モジュール、ライブラリの境界を越えて上へ渡す処理。
- 引き換え: 層ごとに訳す対応が要る。原因の連鎖を保つと、記録の量が増える。
- 詳細化する: [typed-expected-failures](./typed-expected-failures.md)
- 判定:
  - 下の層の失敗の型が、上の層の公開の operation の失敗の型にそのまま現れる。
  - 訳した失敗が、元の原因か、していたことを持たない。
  - 想定内の失敗を捕まえて、記録も伝播もせずに捨てている。

### 例

driver の例外を上の層へそのまま通すと、利用側が driver に依存し、どの注文で起きたかも分からない。

```text
reserve(orderId) = db.execute(insertReservation(orderId))   // throws DbUniqueViolation
```

上の層の語彙へ訳し、していたことと原因を残す。

```text
reserve(orderId) =
  db.execute(insertReservation(orderId))
    .mapError(e => AlreadyReserved { orderId, cause: e })
```
