# mutation-dotnet

## 用途

テストの検出力を評価し改善する mutation 分析。結果の使い方は [coverage-and-mutation-as-hints](../../principles/verification/coverage-and-mutation-as-hints.md)、分析する範囲の選び方と判定の再利用は [process/verification](../../process/verification.md) が持つ。

## 採用

標準の所有者の自作ツール mutation-dotnet を既定にする。前提は、C# の実装単位で mutation 分析を行うことである。入手は、mutation-dotnet と、そのビルドが参照する上流のリポジトリを、リリースタグが指す Git のコミットの ID に固定した source ビルドとする。道具の使い方と制約は mutation-dotnet の README と `docs/limitations.md` が正本である。道具が選べない影響範囲は未分析として残し、検証の入口に独自の範囲の選択器を書かない。

現行の設定（2026-12-02 確認、mutation-dotnet v0.5.0）: 変更した行は `run --since <基点> --changed-lines` で生成し、同じ基点に対して `changed-lines --report <報告> --since <基点>` で判定する。未検出は `Survived` と `NoCoverage` の合計である。`--with-baseline` の変異ごとの継承は、設定、他のファイル、参照する assembly の内容を照合しないので（`docs/limitations.md`）、それらを変えた変更では継承した判定を現在の結果として使わない。

## 判断基準

- 採用したテストの実行系のテストを発見して実行し、mutant の判定が再現する。
- 未検出の mutant と、判定の済まない mutant を含む分析の状態を、機械可読な結果と終了の status で報告する。
- これらを同時に満たす他の道具が無い。

## 撤回の契機

- 上流の保守の停止、または採用している .NET の版を target しなくなる。
- 同じ判断基準を満たす道具が現れる。
- 報告の形式が変わる。
