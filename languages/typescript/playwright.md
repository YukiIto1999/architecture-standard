# Playwright

## 用途

UI をブラウザ越しに操作し、表示、疎通、応答時間、見た目を確かめるテストランナー。

## 採用

Playwright Test。継続して守る UI の E2E スモークテストとビジュアルテスト、表示までの時間の計測、アクセシビリティの実測に使う。手段は [inspection](./inspection.md) にある。変更時に一回だけ行う受入の証拠は、テストを追加せずに Playwright で実際の画面を操作して得てよい（[process/ui](../../process/ui.md#受入条件ごとに起動した-ui-を操作して業務の結果を観測する)）。
回帰の合否は、Playwright Test のコードにある決定的なアサーションで決める。Test Agents の healer でテストを自動修正しない。healer の定義は、ロケーターと待機の修正に加えて、アサーションと期待値の修正や、直らないテストを `test.fixme()` でスキップすることまで含むため、要求が壊れたことを吸収してしまう（[process/checks](../../process/checks.md#自動の修復に変えさせてよいのは到達の手段までにする)）。generator の出力は下書きとして扱い、アサーションには期待値の出所を添える。

現行の設定（2026-12-04 確認、Playwright 1.65.2）:

- `--update-snapshots=missing` はベースラインの無いスナップショットを作り、そのテストを合格にする。
- 既定の設定では、ベースラインの無いスナップショットはテストを失敗させると同時に実際の画像を書き出し、次の実行からその画像が基準になる。受入の設定は `updateSnapshots: 'none'` にし、ベースラインの作成は `--update-snapshots=missing` を明示した別の操作にする（[process/checks](../../process/checks.md#ベースラインと既知の違反の一覧は縮める更新を既定にする)）。
- Test Agents（planner、generator、healer）は 1.56 から。healer の定義文は修正の対象に「assertions and expected values」を含む。

## 判断基準

ブラウザの操作とスクリーンショットの比較をテストランナーとして実行でき、操作の入力から表示までの時間を測れ、ベースライン画像と実行環境の記録をバージョン管理してレビューできること。

## 撤回の契機

保守の停止。
