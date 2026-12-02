## 外部由来の値は解釈系へ構造として渡す

信頼境界の外から来た値を SQL、シェル、HTML、URL、ファイルパス、テンプレートなどの解釈系へ渡すときは、文字列の連結でなく、値と命令を分ける形（パラメータ化した問い合わせ、引数の配列、文脈に合わせた符号化、基準ディレクトリに閉じたパスの解決）で渡す。
信頼境界での検証（[parse-at-boundary](../../principles/modeling/parse-at-boundary.md)）を通った値でも、この形を省かない。検証の抜けが一つあれば、連結はそのまま注入になる。

- 強さ: 必須
- 前提: 信頼境界の外（要求、他人が作ったファイル、外部 API、他の利用者が書いたデータ）に出所がある値を、解釈系へ渡す系。
- 守るもの: 安全とセキュリティ。外部の値が命令として解釈され、データの改竄や漏洩、任意のコマンドの実行が起きる。
- 判定:
  - 外部由来の値を連結や書式化で組んだ問い合わせ、コマンド行、HTML、パスがある。
  - 解釈系へ渡す直前に、その解釈系の文脈に合う符号化かパラメータ化がない。

### 例

```text
db.query("SELECT * FROM orders WHERE id = " + orderId)
run("convert " + uploadedName + " out.png")
```

```text
db.query("SELECT * FROM orders WHERE id = $1", [orderId])
run(["convert", uploadedPath, "out.png"])
```
