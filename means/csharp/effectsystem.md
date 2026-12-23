# EffectSystem

## 用途

副作用を伴う計算を遅延した記述として組み立て、エントリポイントで一度だけ実行する。記述の型には、計算が要求する依存、想定内の失敗、成功の値が現れる。

## 採用

標準の所有者の自作ライブラリ EffectSystem（`Effect<TRequirements, TFailure, TValue>`、`EffectRuntime`、`EffectExit`、`Deadline`、Roslyn アナライザー、`EffectSystem.Testing`）を既定にする。前提は、実装単位が [effect-system](../../principles/effects/effect-system.md) の前提と範囲の注に当たることであり、二つの全体で決まる。範囲の注により、副作用を伴う処理の再試行、合成、取得したものの解放、依存の差し替えをコードの広い範囲で扱う単位では単位の全体に、ジェネレーターが Effect 型で生成した通信処理を呼ぶだけの単位ではその呼び出しのコードに限って当たる。当たらない単位と、呼び出しのコードの外は Task とコンストラクターインジェクションで書く。

ライブラリの API と内部の振る舞いはライブラリの README が正本である。EffectSystem は独自のスケジューラを持たず .NET の Task の上で動き、`EffectRuntime.Run` が `CancellationToken` と `Deadline` を受け取るので、言語のキャンセルと期限との相互変換は Run の境界で成り立つ。

現行の設定（2026-12-23 確認、EffectSystem v0.6.1）: 実行時と Testing の API は net10.0 を、アナライザーは netstandard2.0 をターゲットにする。パッケージレジストリに公開されていないので、リリースタグ `v0.6.1` を利用者の作業領域へチェックアウトし `ProjectReference` で参照する。TypeModeling は v0.5.0 を隣の `typemodeling-dotnet` か、MSBuild のプロパティ `TypeModelingCheckout` が指す場所に置く。EffectSystem を使う単位は、EffectSystem が対応するまで TypeModeling v0.6.0 へ上げない。アナライザーは `EffectSystem.Analysis.props` を、ソリューションの検査は `EffectSystem.Solution.targets` を取り込む。

## 判断基準

- 計算が要求する依存、想定内の失敗、成功の値が型引数に現れ、失敗、欠陥、キャンセルが別の終了として返る。
- 実行の位置、副作用を直接起こす API の呼び出し、依存の宣言の迂回、期限の再設定を、ビルド時に検出できる。
- 期限切れとキャンセルの発生元をランタイムが一箇所で判定し、利用者に通知の機構を書かせない。

## 撤回の契機

- C# と .NET が、依存と失敗を型に出す effect system の機構を言語や BCL で提供する。
- 保守の停止、または採用している .NET のバージョンをターゲットにしなくなる。
- 標準の所有者がライブラリの API を互換性のない形で変え、利用者の移行のコストが自作を続ける利点を上回る。
