# Playwright

## 用途

UI をブラウザ越しに操作し、表示、疎通、応答時間、見た目を確かめる実行系。

## 採用

Playwright Test。継続して守る UI の E2E smoke と visual、表示までの時間の計測、accessibility の実測に使う。手段は [inspection](./inspection.md) にある。変更時の一回の受入の証拠は、テストを足さずに Playwright で実画面を操作して得てよい（[process/verification](../../process/verification.md) の利用者面の受入）。

## 判断基準

ブラウザの操作と screenshot の比較をテスト runner として実行でき、操作の入力から表示までの時刻を測れ、baseline 画像と実行環境の記録を版管理してレビューできること。

## 撤回の契機

保守の停止。
