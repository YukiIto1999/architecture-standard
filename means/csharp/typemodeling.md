# TypeModeling

## 用途

閉じた型階層と共用体の網羅、`Result<TValue, TFailure>` と `Option<T>`、値オブジェクトの生成、`NonEmptyList<T>` など、採用している C# のバージョンに無い型の機能を、後のバージョンの言語機能へ診断とコード修正で移行できる形で提供する。

## 採用

標準の所有者が自作したライブラリ TypeModeling（`[Closed]`、`[Union]`、`Result`、`Option`、`[ValueObject]`、Roslyn のアナライザー・ジェネレーター・サプレッサー・コード修正、`TypeModeling.Testing`）を既定にする。前提は、閉じた直和型や検証済みの値を型で表す業務の型があることである。

ライブラリの API、診断の一覧、移行の手順、`Result` の内部表現はライブラリの README が正本である。利用者は `Result`、`Option`、閉じた階層、共用体の機構を再実装しない。

現行の設定（2026-12-29 確認、TypeModeling v0.7.2）: リリースタグ `v0.7.2` をチェックアウトして `ProjectReference` で参照し、`TypeModeling.Analysis.props` を取り込む。実行時のライブラリは netstandard2.0、net10.0、net11.0 をターゲットにし、C# 7.3 から C# 15 までの言語バージョンで使える。アナライザーとジェネレーターは Roslyn 4.14（.NET SDK 9.0.300）以上で動き、それより古いコンパイラーのビルドは TYPMOD205 で失敗する。TYPMOD021 は既定で無効である。
値オブジェクトは `[ValueObject]` を付けた `sealed partial class` か `readonly partial struct` に、`Result` を返す公開の静的な `Parse` を宣言して作る。`Parse` の引数が二つ以上なら複数の値を持つ値オブジェクトになる。v0.5 の `[ValueObject<T>]` の record と `Create` は撤去され、TYPMOD305（エラー）とそのコード修正が新しい形へ書き換える。部分コンストラクターで宣言した `[Union]` も撤去され、TYPMOD304（エラー）が `partial void Case(T value);` の形へ書き換える。
C# 15 へ上げるときは、TYPMOD301、TYPMOD302、TYPMOD303、TYPMOD306、TYPMOD307 を一回の `dotnet format analyzers` でまとめて適用する。値型の case を持つ `[Union]` は TYPMOD308 が `union` の宣言へ書き換えるが、その case の値はボックス化される。ボックス化を避ける型には TYPMOD308 を適用せず、`Case` の宣言のまま残す。`Result` と `Option` は型をそのまま使い、TYPMOD302 で `.Value` を介した照合を直接の照合へ書き換える。

## 判断基準

- 閉じた階層と共用体の `switch` 式を `default` と破棄のアームなしで網羅でき、`case` を追加するとビルドが失敗する（`TypeModeling.Analysis.props` が CS8509、CS8524、CS8846 をエラーにする。C# 7.3 には `switch` 式が無い）。`default` のない `switch` 文の取りこぼしは TYPMOD033 が、例外を投げるだけの `default` を持つ `switch` 文の取りこぼしは TYPMOD025 がエラーにする。部分だけを扱うと明示する `default` を持つ `switch` 文は網羅を求めず、後から足した `case` を受け入れるアームの報告（TYPMOD021）は採用側で有効にしたときだけ働く。
- `Result` と、`partial void Case` か C# 15 の `union` で宣言して `case` の型がどれも null になれない共用体の、`default` と引数なしの `new` をビルドで拒否できる（TYPMOD015）。手書きの独自の共用体と、TYPMOD304 のコード修正がメソッドに付けられない属性（`[JsonConstructor]` など）を持つ部分コンストラクターを自前の構築子を持つ独自の共用体へ書き換えた型は対象外で、`default` が通る。配列の要素や初期化していないフィールドの `default` は C# では拒否できないので、ビルドでは見つからず、実行時の観測で扱う。
- `Result`、`Option`、共用体の `Value` を `case` の型へ落とす明示のキャストをビルドで拒否できる（TYPMOD016）。`is`、`as`、パターンによる取り出しは対象外である。
- 言語に機能が入ったときに、診断とコード修正で移行できる。

## 撤回の契機

- 採用している C# のバージョンが `closed` と共用体型を提供し、移行の書き換えを済ませた（その機能について撤回する）。
- 保守が停止する、または採用している .NET のバージョンと C# のバージョンをターゲットにしなくなる。
