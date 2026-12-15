## 外界との接点は、技術でなく目的で名付けた port にする

方針が外界（通知、保存、外部サービス、AI のプロバイダー）を使うときは、方針の目的を表す操作で port を宣言し、技術やプロバイダーごとの差は port の実装に閉じる。
port を分けるのは目的が違うときに限り、技術の組み合わせごとには分けない。
呼び出し側に、port の実装の種別による分岐を書かない。

- 強さ: 既定
- 前提: 同じ目的に複数の実装（本番とテストダブル、プロバイダーや製品の切り替え）がありうる接点か、戻せない製品の選択を [defer-decisions](../change/defer-decisions.md) に従って先送りする接点。実装が一つでテストダブルも要らず、先送りする決定も無い接点は対象外で、直接呼ぶ。
- トレードオフ: port と adapter の型が増える。
- 実現する: [stable-abstract-dependencies](./stable-abstract-dependencies.md)
- 判定:
  - port の名前や操作に、技術の語（SMTP、SQL、HTTP の状態コード）が現れる。
  - 呼び出し側に、`if (provider === "vendorA")` のような実装ごとの分岐がある。

### 例

```ts
interface NotificationPort { notify(to: Recipient, message: Message): Promise<Sent | NotifyError> }
```
