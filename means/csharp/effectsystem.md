# EffectSystem

## 用途

副作用を伴う計算を遅延した記述として組み立て、エントリポイントで一度だけ実行する。記述の型には、計算が要求する依存、想定内の失敗、成功の値が現れる。[effects](../../principles/effects/README.md) の保証を C# で実現する機構である。

## 採用

標準の所有者の自作ライブラリ EffectSystem（`Effect<TRequirements, TFailure, TValue>`、`EffectRuntime`、`EffectExit`、`Deadline`、Roslyn アナライザー、`EffectSystem.Testing`）を既定にする。前提は、実装単位が [effect-system](../../principles/effects/effect-system.md) の前提に当たることである。当たらない単位は Task とコンストラクターインジェクションで書く。

利用者が守る契約は [connection](./connection.md)、[coordination](./coordination.md)、[inspection](./inspection.md) が定める。ライブラリの API と内部の振る舞いはライブラリの README が正本であり、標準はそれを再定義しない。利用者はライブラリの振る舞いを再実装せず、ライブラリ自身の保証を再検証するテストを書かない。EffectSystem は独自のスケジューラを持たず .NET の Task の上で動き、`EffectRuntime.Run` が `CancellationToken` と `Deadline` を受け取る。そのため、[delegate-to-language-async](../../concerns/concurrency/delegate-to-language-async.md) が求める、言語のキャンセルと期限との相互変換は Run の境界で成り立つ。

現行の設定（2026-12-02 確認、EffectSystem v0.4.0）: net10.0 をターゲットにする。パッケージレジストリに公開されていないので、リリースタグを利用者の作業領域へチェックアウトし `ProjectReference` で参照する。隣に TypeModeling の対応するバージョンを置く。アナライザーは `EffectSystem.Analysis.props` を、ソリューションの検査は `EffectSystem.Solution.targets` を取り込む（[inspection](./inspection.md)）。

## 判断基準

- 計算が要求する依存、想定内の失敗、成功の値が型引数に現れ、失敗、欠陥、キャンセルが別の終了として返る。
- 実行の位置、副作用を直接起こす API の呼び出し、依存の宣言の迂回、期限の再設定を、ビルド時に検出できる。
- 期限切れとキャンセルの発生元をランタイムが一箇所で判定し、利用者に通知の機構を書かせない。

## 撤回の契機

- C# と .NET が、依存と失敗を型に出す effect system の機構を言語や BCL で提供する。
- 保守の停止、または採用している .NET のバージョンをターゲットにしなくなる。
- 標準の所有者がライブラリの API を互換性のない形で変え、利用者の移行のコストが自作を続ける利点を上回る。
