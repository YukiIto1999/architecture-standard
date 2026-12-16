# SonarAnalyzer.CSharp

## 用途

規則の違反をビルドで止めるリンター。

## 採用

SonarAnalyzer.CSharp を既定にし、警告を検証のコマンドでエラーにする。前提は、C# の実装単位があることである。規則の重大度は `.editorconfig`、しきい値のパラメータは `SonarLint.xml` に置き、同じ関心を両方に書かない。

現行の設定（2026-12-02 確認、SonarAnalyzer.CSharp 10.37.0.15768）:

- 関数の認知的複雑度を測る S3776 は、Sonar way に含まれても NuGet のアナライザーでは既定で無効（`isEnabledByDefault: false`）で、しきい値の既定は 15 である。
- S3267 は、コレクション型の内部の `foreach` にも LINQ への書き換えを求める。

## 判断基準

- 規則を C# の全体に一律に適用し、警告を検証のコマンドでエラーにできる。
- 規則ごとの重大度としきい値を設定で宣言できる。

## 撤回の契機

- 保守の停止、またはライセンスの範囲か配布条件の変更。

## 手段

### 大きさと複雑さのしきい値を S104、S138、S134、S3776 で止め、超過はメンバーの理由つきの抑制で外す

ファイル、関数の大きさ、ネストの深さは S104、S138、S134 で、関数の複雑さは S3776 で測る。
S3776 は既定で無効なので `.editorconfig` でエラーにし、しきい値は既定の 15 にする。超えたら分割を見直す契機に使う。
既存の超過は、そのメンバーに理由を付けた `SuppressMessage` で外す。

- 実現する: [split-by-cohesion](../../principles/modularity/split-by-cohesion.md)
- 判定:
  - `.editorconfig` で S3776 がエラーでない。
  - S3776 のしきい値を既定の 15 から緩めて、理由と見直しの契機が無い。
  - 超過を、理由の無い `SuppressMessage` か、メンバーより広い範囲の抑制で外している。

### S3267 の重大度を `none` にし、コレクション型の内部の `foreach` を LINQ へ書き換えさせない

コレクションの規則を所有する型の内部の反復は、その型の判断に任せる。S3267 はその `foreach` にも LINQ への書き換えを求めるので、重大度を `none` にする。

- 実現する: [meaning-in-types](../../principles/types/meaning-in-types.md)
- 判定: `.editorconfig` で S3267 の重大度が `none` でない。
