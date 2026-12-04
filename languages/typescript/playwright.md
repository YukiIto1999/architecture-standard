# Playwright

## 用途

UI をブラウザ越しに操作し、表示、疎通、応答時間、見た目を確かめる実行系。

## 採用

Playwright Test。継続して守る UI の E2E smoke と visual、表示までの時間の計測、accessibility の実測に使う。手段は [inspection](./inspection.md) にある。変更時の一回の受入の証拠は、テストを足さずに Playwright で実画面を操作して得てよい（[process/verification](../../process/verification.md) の利用者面の受入）。
回帰の合否は Playwright Test のコードの決定的な assertion で決める。Test Agents の healer で test を自動修正しない。healer の定義は locator と待機に加えて assertion と期待値の修正、直らない test の `test.fixme()` での skip までを含み、要求の破壊を吸収する（[protected-judges](../../principles/verification/protected-judges.md)）。generator の出力は下書きとして扱い、assertion には期待値の出所を添える。

現行の設定（2026-12-04 確認、Playwright 1.65.2）:

- `--update-snapshots=missing` は baseline の無い snapshot を作り、その test を合格にする。
- 既定の設定では、baseline の無い snapshot は test を失敗させると同時に実際の画像を書き出し、次の走行からその画像が基準になる。受入の設定は `updateSnapshots: 'none'` にし、baseline の作成は `--update-snapshots=missing` を明示した別の操作にする（[protected-judges](../../principles/verification/protected-judges.md)）。
- Test Agents（planner、generator、healer）は 1.56 から。healer の定義文は修正の対象に「assertions and expected values」を含む。

## 判断基準

ブラウザの操作と screenshot の比較をテスト runner として実行でき、操作の入力から表示までの時刻を測れ、baseline 画像と実行環境の記録を版管理してレビューできること。

## 撤回の契機

保守の停止。
