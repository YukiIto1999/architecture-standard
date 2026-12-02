# ts-results-es

## 用途

想定内の失敗を型に現す `Result` と `AsyncResult`。

## 採用

ts-results-es。手段は [connection](./connection.md) にある。効果の型（`Effect`、`deferEffect`、期限の wrapper）はこのライブラリに無く、プロジェクトが持つ effect モジュールが `AsyncResult` を使って定義する。版は、生成器（contract-generator）の TypeScript 出力が求める版に exact で揃える。

現行の設定（2026-12-02 確認、ts-results-es 7.1.0）: contract-generator の README が求める版も 7.1.0 である。`Result.wrapAsync(op)` は `op` を内側で呼び、同期の throw と返した Promise の rejection を同じ `Err` に集める。エラーの型引数の既定は `unknown` である。

## 判断基準

要求のチャネル、依存の注入、fiber runtime を持ち込まない軽い Result であること。`Result.wrap` と `Result.wrapAsync` が同期の throw と Promise の rejection を同じ Err に集め、mapper が再送出した欠陥を元のエラーのまま呼び出し側へ伝えること。生成器の出力と同じ型を使えること。

## 撤回の契機

保守の停止。生成器の TypeScript 出力が別の Result の型へ移ること。
