## 汎用語や番号で名付けず、値の意味と単位を表し、実体と違う型を示さない名前にする

`data`、`info`、`item`、`temp`、`num` のような汎用語、未定義の略語、番号だけの区別（`file1`、`file2`）は、読み手に値の意味を復元させる。
実体と異なる型や構造を示す名前（Set を `accountList` と呼ぶなど）は、意味のない名前より強く読み手を誤らせる。
名前は値の意味と単位を表し、型の宣言と重複する語を含めない。

- 問い: 値の名前に、何を表すか。
- 前提: 常に
- 範囲の注: 宣言と使用が数行に収まる名前（ループの添字、ラムダの引数）と、分野で定着した略語（`id`、`url`）には適用しない。汎用語でも、意味を補う語と組み合わせたもの（`orderItem`）には適用しない。
- 強さ: 既定
- トレードオフ: 意味を表す名前は長くなる。名前が説明文になるほど長いなら、値の役割が一つに定まっていない。
- 判定:
  - 汎用語、未定義の略語、`temp` や番号だけで区別した名前が、数行のスコープの外にある。
  - 名前が示す型や構造が実体と異なるか、型の宣言と重複している（`nameString`）。
  - 総数と特定の一件のように意味の違う値が、同じ語（`num`）で呼ばれている。

### 例

短縮名は意図と単位を隠し、`accountList` は実体と違う型を示し、`temp` と番号は役割を隠す。

```ts
let d = 0;
const accountList: Set<Account> = new Set();
let temp = base + tax;
const [file1, file2] = sources;
```

意味と単位を名前に表し、実体を偽らない語にする。

```ts
let elapsedDays = 0;
const accounts: Set<Account> = new Set();
let totalPriceWithTax = base + tax;
const [sourceFile, destinationFile] = sources;
```
