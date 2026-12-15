# ts-results-es

## 用途

想定内の失敗を型に現す `Result` と `AsyncResult`。

## 採用

ts-results-es。手段は [connection](./connection.md) にある。Effect 型（`Effect`、`deferEffect`、期限のラッパー）はこのライブラリに無く、プロジェクトが持つ、`Effect` を定義するモジュールが `AsyncResult` を使って実装する。バージョンは、ジェネレーター（contract-generator）の TypeScript 出力が求めるバージョンに、範囲でなく完全に一致する指定で揃える。

現行の設定（2026-12-02 確認、ts-results-es 7.1.0）: contract-generator の README が求めるバージョンも 7.1.0 である。`Result.wrapAsync(op)` は `op` を内側で呼び、同期の `throw` と返した Promise の拒否を同じ `Err` に集める。エラーの型引数の既定は `unknown` である。

## 判断基準

依存を表す型パラメーター（Requirements）、依存の注入、ファイバーランタイムを持ち込まない軽い `Result` であること。`Result.wrap` と `Result.wrapAsync` が同期の `throw` と Promise の拒否を同じ `Err` に集め、マッパーが再スローした欠陥を元のエラーのまま呼び出し側へ伝えること。ジェネレーターの出力と同じ型を使えること。

## 撤回の契機

保守の停止。ジェネレーターの TypeScript 出力が別の `Result` の型へ移ること。
