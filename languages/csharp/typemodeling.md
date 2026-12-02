# TypeModeling

## 用途

閉じた型階層の網羅、`Result<TValue, TFailure>`、値オブジェクトの生成、`NonEmptyList<T>` など、C# 14 に無い型の機能を、後の版の言語機能へ機械的に移せる形で与える。[modeling](../../principles/modeling/README.md) を C# で実現する機構である。

## 採用

標準の所有者の自作ライブラリ TypeModeling（`[Closed]`、`Result`、`[ValueObject<T>]`、Roslyn analyzer と suppressor、`TypeModeling.Testing`）を既定にする。前提は、閉じた直和や検証済みの値を型で表す業務の型を持つことである。

利用側が守る契約は [formation](./formation.md) と [inspection](./inspection.md) が持つ。ライブラリの API、診断の一覧、`Result` の内部の表現はライブラリの README が正本であり、標準はそれを再定義しない。利用側は `Result` や閉じた階層の機構を再実装しない。

現行の設定（2026-12-02 確認、TypeModeling v0.4.0）: リリースタグを checkout して `ProjectReference` で参照する。v0.4.0 は net10.0（C# 14）を target する。`[Closed]` は C# 15 の `closed` 修飾子に、`Result` は C# 15 の union に対応し、C# 15 は net11.0 を target するプロジェクトの既定の言語版である（.NET 11 は 2026-11-10 に GA）。net11.0 へ移るときに、属性と `.Value` を外す書き換えで移る。TYPMOD021 は既定で無効なので、利用側の global config でエラーにする（[formation](./formation.md)）。

## 判断基準

- 閉じた階層の switch を default と discard の arm なしで網羅でき、case の追加がビルドの失敗になる。
- `Result` の未初期化値と、case への cast による取り出しをビルドで拒否できる。
- 言語の機能が来たときに、機械的な書き換えで移れる。

## 撤回の契機

- 採用している C# の版が `closed` と union を提供し、移行の書き換えを済ませた（その機能について撤回する）。
- 保守の停止、または採用している .NET の版を target しなくなる。
