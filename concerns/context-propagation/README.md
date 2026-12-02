# context-propagation

context-propagation は、一つの実行に随伴して層とプロセスを越えるメタデータ（trace、相関の識別子、期限、取り消しの合図）が、hop を越えても由来と寿命を保って届き、それ以外のものを運ばないことを扱う。期限と取り消しの意味と、下流へ渡すことは [concurrency](../concurrency/README.md)、trace の意味と観測への付与は [observability](../observability/README.md) が持ち、ここは運び方と載せるものだけを持つ。

## 規範

| 規範 | 強さ |
|---|---|
| [実行のメタデータだけを入口で一度作り、由来と寿命を保って伝える](./unified-request-context.md) | 既定 |
| [伝播する文脈に secret と個人情報を載せず、要る処理へ引数で渡す](./carrier-contents.md) | 必須 |
