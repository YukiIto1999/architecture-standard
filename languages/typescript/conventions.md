# conventions

TypeScript の命名、ファイル名、整形、ドキュメントコメントの約束を置く。

## 型は PascalCase、値と関数は camelCase、ファイル名は kebab-case にし、整形は oxfmt の既定に任せる

ファイル名は oxlint の `unicorn/filename-case` で kebab-case に揃え、ファイルの種別は `.test.ts` のように名前の末尾の第二拡張子で表す。型と値の命名は、oxlint に規則が無いので構造検査で照合する。生成物と、外部の規約が名前を決めるファイル（`index.html`、`vite.config.ts` など）は対象にしない。

- 実現する: [consistent-patterns](../../principles/construction/consistent-patterns.md)
- 判定:
  - kebab-case でないファイル名か、種別を第二拡張子以外の位置で表したファイル名がある。
  - 型が PascalCase でないか、値と関数が camelCase でない。
  - 手で揃えた整形の差分か、oxfmt の既定を上書きする設定がある。

## 保存と通信の表現の型名には、PascalCase の型名の末尾に役割の接尾辞を付ける

TypeScript では `OrderRecord`、`PlacedPayload`、`CreateOrderRequest`、`OrderResponse`、`InitializeParams`、`InitializeResult` のように型名の末尾に付け、変換の関数や object は `orderMapper` のように camelCase で `mapper` を含める。

- 実現する: [representation-suffixes](../../principles/naming/representation-suffixes.md)
- 判定: 接尾辞を型名の末尾以外に置いているか、変換の関数や object の名前に `mapper` が無い。

## ドキュメントコメントは TSDoc で書き、@throws は欠陥だけを link で示す

想定内の失敗は戻り値の Result の型に現すので、`@throws` は欠陥だけに使い、`@throws {@link ErrorType} 条件` の形で書く。宣言の中の try/catch で吸収される throw には `@throws` を求めない。[typescript-compiler-api](./typescript-compiler-api.md) と [tsdoc](./tsdoc.md) の構造検査で、構文、`@param`、`@typeParam`、`@returns` と宣言の対応、最初の一行が一行で句読点を含まないこと、直接の throw の型と link の参照先の一致を見る。呼び出し先や rejected Promise から伝わる欠陥は構造検査では網羅できないので、レビューで見る。

- 実現する: [declaration-contracts](../../principles/comment/declaration-contracts.md)
- 判定:
  - 宣言から外へ出る直接の throw の型と、`@throws` の link の参照先が一致しないか、`@throws` を平文だけで書いている。
  - 想定内の失敗を `@throws` で書いている。
  - 呼び出し先や rejected Promise から伝わって宣言の契約になる欠陥に、`@throws` が無い。

### 例

```typescript
/**
 * 在庫の引当を伴う、検証済みカートからの注文の作成
 * @returns 在庫不足を失敗とする作成済みの注文
 * @throws {@link InvariantViolation} 保存済みの注文の不変条件違反
 */
function place(cart: ValidCart): Result<Order, OrderError> { /* ... */ }
```
