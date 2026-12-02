# mutator

## 用途

テストの検出力の弱点を探す mutation 分析。

## 採用

@mizchi/mutator をプロジェクトの devDependency に置き、[vite-plus](./vite-plus.md) が同梱する Vitest を runner にする。mutation 分析を使うかは [proportional-verification](../../principles/verification/proportional-verification.md) が決める。report の読み方は [inspection](./inspection.md)、分析の時点と範囲は [process/verification](../../process/verification.md) にある。採用する @mizchi/mutator と `vite-plus` の版の組は、既知の欠陥を仕込んだ確認でその変異が検出されることを確かめてから固定する。

現行の設定（2026-12-02 確認、@mizchi/mutator 0.5.5）:

- `typecheck` の既定は `auto` で、型検査器が見つからなければ検査を飛ばす。`true` にする。型検査は変異したファイルの診断だけを比べる。
- weak mutation は、到達するテストが値を変えない変異を、実行せずに `Survived` と判定する。
- テストが子プロセスで実行する source の変異は観測されず、`possibly reached in a child process` として別に報告される。
- `--since` は diff に触れる変異だけを選び、テストの編集で検出しなくなった変異に気付かない。`--include-test-changes` を付けると、変えたテストが被覆する変異も選ぶ。
- `thresholds.break`、`--fail-on-survived`、critical region は終了 status 2 で品質 gate を作るので、設定しない（[coverage-and-mutation-as-hints](../../principles/verification/coverage-and-mutation-as-hints.md)）。

## 判断基準

変異ごとに被覆するテストを絞って実行でき、変更の diff とテストの変更から分析する変異を選べ、関数と被覆するテストが変わらない変異の判定を継承でき、結果を機械可読の report で出せること。

## 撤回の契機

上流の保守の停止。`vite-plus` が同梱する Vitest の major に対応する版が無いこと。report の形式とスナップショットの互換の変化。
