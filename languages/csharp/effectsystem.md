# EffectSystem

## 用途

副作用を伴う計算を、要求する依存、想定内の失敗、成功の値を型に持つ遅延した記述として組み、実行境界で一度だけ実行する。[effect](../../concerns/effect/README.md) の保証を C# で実現する機構である。

## 採用

標準の所有者の自作ライブラリ EffectSystem（`Effect<TRequirements, TFailure, TValue>`、`EffectRuntime`、`EffectExit`、`Deadline`、Roslyn analyzer、`EffectSystem.Testing`）を既定にする。前提は、実装単位が [effect-system](../../concerns/effect/effect-system.md) の前提に当たることである。当たらない単位は Task と constructor injection で書く。

利用側が守る契約は [connection](./connection.md)、[coordination](./coordination.md)、[inspection](./inspection.md) が持つ。ライブラリの API と内部の振る舞いはライブラリの README が正本であり、標準はそれを再定義しない。利用側はライブラリの振る舞いを再実装せず、ライブラリ自身の保証を再検証するテストを書かない。EffectSystem は独自のスケジューラを持たず .NET の Task の上で動き、`EffectRuntime.Run` が `CancellationToken` と `Deadline` を受けるので、[delegate-to-language-async](../../concerns/concurrency/delegate-to-language-async.md) が求める言語の取り消しと期限との変換は Run の境界で成り立つ。

現行の設定（2026-12-02 確認、EffectSystem v0.4.0）: net10.0 を target する。パッケージ registry に公開されていないので、リリースタグを利用側の作業領域へ checkout し `ProjectReference` で参照する。隣に TypeModeling の対応する版を置く。analyzer は `EffectSystem.Analysis.props` を、solution の検査は `EffectSystem.Solution.targets` を取り込む（[inspection](./inspection.md)）。

## 判断基準

- 計算の要求する依存、想定内の失敗、成功の値が型引数に現れ、失敗、欠陥、取り消しが別の終了として返る。
- 実行の位置、原始効果の直接呼び出し、依存の宣言の迂回、期限の引き直しを、ビルド時に検出できる。
- 期限と取り消しの帰属を runtime が一箇所で判定し、利用側に通知の機構を書かせない。

## 撤回の契機

- C# と .NET が、依存と失敗を型に出す効果の機構を言語や BCL で提供する。
- 保守の停止、または採用している .NET の版を target しなくなる。
- 標準の所有者がライブラリの API を互換のない形で変え、利用側の移行の費用が自作を続ける利点を上回る。
