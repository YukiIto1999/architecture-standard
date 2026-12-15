# mutation-dotnet

## 用途

テストの検出力を評価し改善するミューテーション分析。結果の使い方は [coverage-and-mutation-as-leads](../../norms/verification/coverage-and-mutation-as-leads.md) が、分析する範囲の選び方と判定の再利用は [process/verification](../../process/verification.md) が定める。

## 採用

標準の所有者の自作ツール mutation-dotnet を既定にする。前提は、C# の実装単位でミューテーション分析を行うことである。入手は、mutation-dotnet と、そのビルドが参照する上流のリポジトリを、リリースタグが指す Git のコミット ID に固定したソースビルドとする。ツールの使い方と制約は mutation-dotnet の README と `docs/limitations.md` が正本である。ツールが選べない影響範囲は未分析として残し、検証のコマンドに独自の範囲選択の仕組みを書かない。

現行の設定（2026-12-02 確認、mutation-dotnet v0.5.0）: 変更した行は `run --since <基準のコミット> --changed-lines` で生成し、同じ基準のコミットに対して `changed-lines --report <報告> --since <基準のコミット>` で判定する。未検出は `Survived` と `NoCoverage` の合計である。`--with-baseline` のミュータントごとの継承は、設定、他のファイル、参照するアセンブリの内容を照合しないので（`docs/limitations.md`）、それらを変えた変更では継承した判定を現在の結果として使わない。

## 判断基準

- 採用したテストランナーでテストを発見して実行し、ミュータントの判定が再現する。
- 未検出のミュータントと、判定の済まないミュータントを含む分析の状態を、機械可読な結果と終了ステータスで報告する。
- これらを同時に満たす他のツールが無い。

## 撤回の契機

- 上流の保守の停止、または採用している .NET のバージョンをターゲットにしなくなる。
- 同じ判断基準を満たすツールが現れる。
- 報告の形式が変わる。
