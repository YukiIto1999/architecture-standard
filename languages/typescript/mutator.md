# mutator

## 用途

テストの検出力の弱点を探すミューテーション分析。

## 採用

@mizchi/mutator をプロジェクトの `devDependencies` に置き、[vite-plus](./vite-plus.md) が同梱する Vitest をランナーにする。ミューテーション分析を使うかは [proportional-verification](../../norms/verification-strategy/proportional-verification.md) が決める。レポートの読み方は [inspection](./inspection.md)、分析の時点と範囲は [process/checks](../../process/checks.md#分析は受入から切り離しリソースの上限の中で実行する) にある。採用する @mizchi/mutator と `vite-plus` のバージョンの組は、既知の欠陥を埋め込んだ確認でそのミュータントが検出されることを確かめてから固定する。

現行の設定（2026-12-02 確認、@mizchi/mutator 0.5.5）:

- `typecheck` の既定は `auto` で、型チェッカーが見つからなければ検査を飛ばす。`true` にする。型検査はミュータントを作ったファイルの診断だけを比べる。
- 弱いミューテーション（weak mutation）は、到達するテストが値を変えないミュータントを、実行せずに `Survived` と判定する。
- テストが子プロセスで実行するソースのミュータントは観測されず、`possibly reached in a child process` として別に報告される。
- `--since` は差分に触れるミュータントだけを選ぶので、テストの編集によって検出されなくなったミュータントに気付かない。`--include-test-changes` を付けると、変更したテストがカバーするミュータントも選ぶ。
- `thresholds.break`、`--fail-on-survived`、クリティカルリージョンは終了ステータス 2 で品質ゲートを作るので、設定しない（[coverage-and-mutation-as-leads](../../norms/verification-strategy/coverage-and-mutation-as-leads.md)）。

## 判断基準

ミュータントごとにカバーするテストを絞って実行できること。変更の差分とテストの変更から分析するミュータントを選べ、関数とカバーするテストが変わらないミュータントの判定を引き継げ、結果を機械可読のレポートで出力できること。

## 撤回の契機

上流の保守の停止。`vite-plus` が同梱する Vitest のメジャーバージョンに対応するバージョンが無いこと。レポートの形式とスナップショットの互換性の変化。
