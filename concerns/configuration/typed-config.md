## 設定は起動時に全体を検証し、型付きの値として内側へ渡す

設定は起動時に一度だけ読んで全体を検証し、不正なら項目と理由を示す。
処理は型付きの設定だけを受け取り、既定値もその型の一箇所で宣言する。設定の誤りを、最初に使う箇所まで隠さず起動の時点で見つける。
どのソースから読むかは [single-config-source](./single-config-source.md) が扱う。検証に失敗したら処理を受ける前に止まることと、起動の完了の示し方は [fast-validated-startup](../lifecycle/fast-validated-startup.md) が扱う。

- 強さ: 既定
- 前提: 設定を外から受け取るプロセス。
- トレードオフ: 起動時に使わない機能の設定にも、検証を通る値が要る。
- 詳細化する: [parse-at-boundary](../../principles/types/parse-at-boundary.md)
- 判定:
  - 設定の項目の不正が、起動の時点でなく最初に使う箇所で見つかる。
  - 同じ設定の文字列を、複数の箇所で解釈し直している。
  - 既定値が、使う箇所ごとのインラインの値に散っている。

### 例

使う箇所で外部の値を直接読むと、欠落や誤りが実行時まで残る。

```text
port = readEnvironment("PORT")
```

起動時に読んで検証した型付きの設定を渡す。

```text
config = loadConfig()
serve(config.port)
```
