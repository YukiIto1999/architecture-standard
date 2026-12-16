## 外界との接点は、技術でなく目的で名付けた port にする

方針が外界（通知、保存、外部サービス、AI のプロバイダー）を使うときは、方針の目的を表す操作で port を宣言し、技術やプロバイダーごとの差は port の実装に閉じる。
port を分けるのは目的が違うときに限り、技術の組み合わせごとには分けない。
呼び出し側に、port の実装の種別による分岐を書かない。

- 問い: 外界との接点の port を、何で分けて名付けるか。
- 前提: 常に
- 範囲の注: 同じ目的に複数の実装（本番とテストダブル、プロバイダーや製品の切り替え）がありうる接点か、戻せない製品の選択を先送りする接点に適用される。実装が一つでテストダブルも要らず、先送りする決定も無い接点は対象外で、直接呼ぶ。
- 強さ: 既定
- トレードオフ: port と adapter の型が増える。
- 判定:
  - port の名前や操作に、技術の語（通信のプロトコル、問い合わせの言語、転送の状態の符号）が現れる。
  - 呼び出し側に、`if (provider === "vendorA")` のような実装ごとの分岐がある。
- 根拠: [stable-abstract-dependencies](./stable-abstract-dependencies.md)、[no-speculation](../scope/no-speculation.md)

### 例

```ts
interface NotificationPort { notify(to: Recipient, message: Message): Promise<Sent | NotifyError> }
```
