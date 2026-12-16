# TypeModeling

## 用途

閉じた型階層の網羅、`Result<TValue, TFailure>`、値オブジェクトの生成、`NonEmptyList<T>` など、C# 14 に無い型の機能を、後のバージョンの言語機能へ機械的に移行できる形で提供する。[types](../../principles/types/README.md) を C# で実現する機構である。

## 採用

標準の所有者が自作したライブラリ TypeModeling（`[Closed]`、`Result`、`[ValueObject<T>]`、Roslyn のアナライザーとサプレッサー、`TypeModeling.Testing`）を既定にする。前提は、閉じた直和型や検証済みの値を型で表す業務の型があることである。

利用者が守る契約は [formation](./formation.md) と [inspection](./inspection.md) が定める。ライブラリの API、診断の一覧、`Result` の内部表現はライブラリの README が正本であり、標準はそれを再定義しない。利用者は `Result` や閉じた階層の機構を再実装しない。

現行の設定（2026-12-02 確認、TypeModeling v0.4.0）: リリースタグをチェックアウトして `ProjectReference` で参照する。v0.4.0 は net10.0（C# 14）をターゲットにする。`[Closed]` は C# 15 の `closed` 修飾子に、`Result` は C# 15 の共用体型に対応する。C# 15 は net11.0 をターゲットにするプロジェクトの既定の言語バージョンである（.NET 11 は 2026-11-10 に GA）。net11.0 へ移るときは、属性と `.Value` を外す書き換えで移行する。TYPMOD021 は既定で無効なので、利用する側のグローバル設定でエラーにする（[formation](./formation.md)）。

## 判断基準

- 閉じた階層の `switch` を `default` と破棄のアームなしで網羅でき、`case` を追加するとビルドが失敗する。
- `Result` の未初期化値と、`case` へのキャストによる値の取り出しをビルドで拒否できる。
- 言語に機能が入ったときに、機械的な書き換えで移行できる。

## 撤回の契機

- 採用している C# のバージョンが `closed` と共用体型を提供し、移行の書き換えを済ませた（その機能について撤回する）。
- 保守が停止する、または採用している .NET のバージョンをターゲットにしなくなる。
