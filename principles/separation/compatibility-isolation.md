## 互換の処理は契約の境界に閉じ、正本のモデルを現在の意味だけで保つ

旧い契約や旧い保存形式との互換は、契約の境界の変換で扱い、正本のモデルに互換専用の項目、不要な任意化、旧い名前や状態を混ぜない。
意味の違う新旧の項目は、名前が同じでも別の型で表す。
互換を作るかどうかと撤去の条件は [compatibility-only-for-real-consumers](../evolution/compatibility-only-for-real-consumers.md) が決め、この規範は作った互換の置き場を決める。

- 強さ: 既定
- 前提: 外の利用側: いる。互換の仕組みを作ると決めた場合。
- 引き換え: 互換が残る間は、契約の境界の変換を保守する。
- 実現する: [keep-contracts-for-real-consumers](../evolution/keep-contracts-for-real-consumers.md)
- 判定:
  - 正本の型に、旧い契約のためだけの任意項目や旧い名前がある。
  - 新旧の形式の判別が、契約の境界の変換の外（業務の判断の中）に散っている。

### 例

互換専用の旧い項目が正本に同居すると、現在の概念が読み取れない。

```ts
interface Order { total: Money; amount?: number; statusLegacy?: string }
```

正本は現在の概念だけにし、旧い契約への写像は契約の境界に置く。

```ts
interface Order { total: Money; status: OrderStatus }
```
