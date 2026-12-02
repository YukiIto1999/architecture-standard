# Microsoft.CodeAnalysis.BannedApiAnalyzers

## 用途

禁止した API の呼び出しをビルドで検出する。何を禁止するかは [inspection](./inspection.md) と [coordination](./coordination.md) が扱う。

## 採用

BannedApiAnalyzers を既定にする。前提は、C# の実装単位があることである。禁止の一覧は `BannedSymbols.txt` に置き、許可は該当するプロジェクトにだけ別の一覧を置いて表す。

## 判断基準

- 禁止の一覧を設定として宣言でき、違反を検証の入口でエラーにできる。
- 型を介さない static の呼び出しも検出できる。

## 撤回の契機

- 保守の停止、またはコンパイラや SDK が同等の検査を標準で提供する。
