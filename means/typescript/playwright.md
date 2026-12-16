# Playwright

## 用途

UI をブラウザ越しに操作し、表示、疎通、応答時間、見た目を確かめるテストランナー。

## 採用

Playwright Test。継続して守る UI の E2E スモークテストとビジュアルテスト、表示までの時間の計測、アクセシビリティの実測に使う。変更時に一回だけ行う受入の証拠は、テストを追加せずに Playwright で実際の画面を操作して得てよい（[process/ui](../../process/ui.md#受入条件ごとに起動した-ui-を操作して業務の結果を観測する)）。

現行の設定（2026-12-04 確認、Playwright 1.65.2）:

- `--update-snapshots=missing` はベースラインの無いスナップショットを作り、そのテストを合格にする。
- 既定の設定では、ベースラインの無いスナップショットはテストを失敗させると同時に実際の画像を書き出し、次の実行からその画像が基準になる。
- Test Agents（planner、generator、healer）は 1.56 から。healer の定義文は修正の対象に「assertions and expected values」を含む。

## 判断基準

ブラウザの操作とスクリーンショットの比較をテストランナーとして実行でき、操作の入力から表示までの時間を測れ、ベースライン画像と実行環境の記録をバージョン管理してレビューできること。

## 撤回の契機

保守の停止。

## 手段

### 回帰の合否は Playwright Test の決定的なアサーションで決め、Test Agents の healer にテストを修正させない

healer の定義は、ロケーターと待機の修正に加えて、アサーションと期待値の修正や、直らないテストを `test.fixme()` でスキップすることまで含むため、要求が壊れたことを吸収してしまう。generator の出力は下書きとして扱い、アサーションには期待値の出所を添える。

- 実現する: [process/checks](../../process/checks.md#自動の修復に変えさせてよいのは到達の手段までにする)
- 判定:
  - 検証のコマンドか CI に、healer がテストを修正する経路がある。
  - generator が出力したアサーションが、期待値の出所なしにテストに残っている。

### 受入の設定は `updateSnapshots: 'none'` にし、ベースラインの作成を `--update-snapshots=missing` を明示した別の操作にする

受入の実行は、ベースラインの無いスナップショットを不合格のままにし、実際の画像を次の基準にしない。

- 実現する: [known-violation-baseline](../../principles/verification/known-violation-baseline.md)、[process/checks](../../process/checks.md#受入は更新のフラグを付けずに実行しベースラインには比較元でも出る違反だけを足す)
- 判定:
  - 受入の設定が `updateSnapshots: 'none'` でない。
  - 受入の実行に `--update-snapshots` が付いている。
