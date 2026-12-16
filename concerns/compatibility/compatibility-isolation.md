## 互換性の処理は契約の境界に閉じ込め、正本のモデルは現在の意味だけで保つ

古い契約や古い保存形式との互換性は、契約の境界での変換で扱う。正本のモデルに、互換専用の項目、不要な任意化、古い名前や状態を混ぜない。
意味の違う新旧の項目は、名前が同じでも別の型で表す。
互換の仕組みを作るかどうかと撤去の条件は [compatibility-only-for-real-consumers](./compatibility-only-for-real-consumers.md) が決め、この規範は作った互換の仕組みの置き場を決める。

- 強さ: 既定
- 前提: `外部の利用者: いる`。互換の仕組みを作ると決めた場合。
- トレードオフ: 互換の仕組みが残る間は、契約の境界での変換を保守する。
- 実現する: [keep-contracts-for-real-consumers](./keep-contracts-for-real-consumers.md)
- 判定:
  - 正本の型に、古い契約のためだけの任意項目や古い名前がある。
  - 新旧の形式の判別が、契約の境界での変換の外（業務の判断の中）に散っている。

### 例

互換専用の古い項目が正本に同居すると、現在の概念が読み取れない。

```ts
interface Order { total: Money; amount?: number; statusLegacy?: string }
```

正本は現在の概念だけにし、古い契約へのマッピングは契約の境界に置く。

```ts
interface Order { total: Money; status: OrderStatus }
```
