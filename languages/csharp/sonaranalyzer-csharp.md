# SonarAnalyzer.CSharp

## 用途

規則の違反をビルドで止める linter。

## 採用

SonarAnalyzer.CSharp を既定にし、警告を検証の入口でエラーにする（[inspection](./inspection.md)）。前提は、C# の実装単位があることである。規則の重大度は `.editorconfig`、しきい値の parameter は `SonarLint.xml` に置き、同じ関心を両方に書かない。

現行の設定（2026-12-02 確認、SonarAnalyzer.CSharp 10.37.0.15768）:

- ファイル、関数の大きさ、ネストの深さは S104、S138、S134 で測る。
- 関数の複雑さは S3776 で測る。S3776 は Sonar way に含まれても NuGet の analyzer では既定で無効（`isEnabledByDefault: false`）なので、`.editorconfig` でエラーにする。しきい値は既定の 15 とし、[readability-and-scannability](../../principles/legibility/readability-and-scannability.md) のとおり見直しの契機に使う。既存の超過は理由を付けた member の `SuppressMessage` で外す。
- S3267 は重大度を none にする。集合の型の内部の foreach にも LINQ への書き換えを求め、[named-collection-operations](../../principles/modeling/named-collection-operations.md) の置き場の判断と食い違う。

## 判断基準

- 規則を C# の全体に一律に適用し、警告を検証の入口でエラーにできる。
- 規則ごとの重大度としきい値を設定で宣言できる。

## 撤回の契機

- 保守の停止、または許諾の範囲か配布の条件の変更。
