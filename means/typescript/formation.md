# formation

TypeScript で値、型、不変条件を表す手段を置く。

## 場合分けは判別共用体で表し、網羅を lint と `never` で確かめる

リテラル型の判別子を持つユニオン型で形を列挙する。`switch` の網羅は Oxlint の型情報を使う規則 `typescript/switch-exhaustiveness-check` をエラーにして検査し、`switch` で書かない分岐は末尾で残りを `never` へ代入する。この規則は既定では無効なので、明示して有効にする（[tsrs](./tsrs.md) の現行の設定）。

- 実現する: [illegal-states-unrepresentable](../../principles/types/illegal-states-unrepresentable.md)
- 判定:
  - 状態を、判別子を持たない省略可能なプロパティの組み合わせで表している。
  - `typescript/switch-exhaustiveness-check` が無効か、`considerDefaultExhaustiveForUnions` が有効になっている（`default` 節が新しい形を黙って受ける）。
  - `switch` で書かない判別子の分岐の末尾に、残りを `never` へ代入する文が無い。

### 例

```typescript
interface Shape { kind: string; radius?: number; side?: number }
```

```typescript
type Shape =
  | { readonly kind: "circle"; readonly radius: number }
  | { readonly kind: "square"; readonly side: number };
```

前者は `circle` に `radius` が無い値も、`kind` の綴り違いも受け入れる。

## 取り違えうる同じ構造の値は、ラッパーのクラスでなくブランドで区別し、構築を検証つきのファクトリに閉じる

[meaning-in-types](../../principles/types/meaning-in-types.md) の前提に当たる値だけを、[valibot](./valibot.md) の `v.brand` で区別する。ブランドは実行時のラッパーを作らないので、区別のためだけに一つの値をクラスで包まない。ブランドは業務概念ごとに一つのスキーマで定義して型を `v.InferOutput` で導出し、構築は `v.safeParse` を通すファクトリに閉じて違反を `Result` の `Err` で返す。複数の要素にまたがる不変条件は、要素を持つオブジェクトのスキーマに置く。前提に当たらない値（一つのモデルが非公開で持つ値、制約があるだけのフィールド）にはブランドもラッパーも作らない。

- 実現する: [meaning-in-types](../../principles/types/meaning-in-types.md)
- 判定:
  - 前提に当たる値（顧客 ID と注文 ID、単価と数量）を裸の `string` や `number` で受け渡し、入れ替えても型検査を通る。
  - `v.safeParse` を通さずにブランドを持つ値を作る箇所（型アサーションを含む）がある。同じブランド名を複数の箇所で手で宣言している。
  - 検証も操作も持たず一つの値を包むだけのクラスか、前提に当たらない値へのブランドがある。

### 例

```typescript
const email = request.body.email as Email;
```

```typescript
const EmailSchema = v.pipe(v.string(), v.email(), v.brand("Email"));
type Email = v.InferOutput<typeof EmailSchema>;
function toEmail(value: string): Result<Email, { kind: "invalidEmail" }> {
  const parsed = v.safeParse(EmailSchema, value);
  return parsed.success ? Ok(parsed.output) : Err({ kind: "invalidEmail" });
}
```

前者は任意の文字列が `Email` を名乗れる。

## 値の型は `readonly` で宣言し、外から受けた可変のオブジェクトはコピーしてから保持する

値のプロパティと配列を `readonly`（`Readonly<T>`、`readonly T[]`）で宣言し、変更は新しい値を作る形で書く。`readonly` は型の上の制約で、同じオブジェクトへの別の参照からの変更を止めないので、外から受け取った可変のオブジェクトはコピーしてから保持する。

- 実現する: [immutable-transformations](../../principles/effects/immutable-transformations.md)
- 判定:
  - 公開される値の型に、`readonly` の無いプロパティや配列がある。
  - 外から受け取った可変のオブジェクトを、コピーせずに検証済みの値として保持している。

## 型アサーションは、種類を分けた許可リストの箇所に限る

型を消す箇所（報告の境界）と、検証を終えたコンバーターやファクトリが型を構築する箇所を別の許可リストに列挙し、[typescript-compiler-api](./typescript-compiler-api.md) の構造検査で照合する。テストのファイルは対象にしない。

- 実現する: [parse-at-boundary](../../principles/types/parse-at-boundary.md)
- 判定:
  - 製品のコードの `as` か角括弧の型アサーションが、許可リストの外にあるか、種類の一致しない許可リストにある。
  - 型を構築するコンバーターやファクトリが、検証の前に型を構築している。
