# failures

failures が守るのは、呼び出し側が処理の結末を取り違えず、結末に合う後の処理（再試行、補償、利用者への応答、記録）を選べることである。これが壊れると、欠陥が回復できる失敗として再試行され、キャンセルが失敗として報告され、想定内の失敗が握りつぶされて、外部への副作用の重複や誤った補償が起き、直すべき誤りが隠れる。
最適化するのは、操作で起きうる失敗を型から読めて、呼び出し側が扱う場合を漏れなく扱えることである。

- 対象: 処理の結末（想定内の失敗、欠陥、キャンセル）の分け方と表し方

## 語

| 語 | 意味 |
|---|---|
| キャンセル | 結果を待つ側がその結果を必要としなくなったことを実行へ伝えるシグナル。実行の制御であり、業務の取り消し（注文の取り消しなど）とは別の概念として扱い、業務事実として記録しない |
| 期限 | 実行を打ち切る絶対時刻。期限を設けた側にとって超過は想定内の失敗で、内側の処理にとってはキャンセルである。キャッシュの有効期間、停止の猶予、保持期間には別の語を使う |
| 終了 | 実行の結末。成功、想定内の失敗、欠陥、キャンセルのどれか一つ |

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 失敗の種類で後の処理を決める操作で、欠陥とキャンセルを想定内の失敗とどう分けて返すか。 | [失敗の種類で後の処理を決める操作では、欠陥とキャンセルを失敗の型に混ぜず、別の結果として返す](./failure-defect-cancellation.md) | 必須 | 常に |
| 層を越えて上へ渡す失敗を、どの語彙で表し、何を残すか。 | [層を越えて上へ渡す失敗は受け手の語彙へ変換し、実行していた操作と元の原因を残す](./failure-translation.md) | 既定 | 常に |
| 型で消せない前提と不変条件を、いつどう確かめるか。 | [型で消せない前提と不変条件は、それに依存する地点で実行時に確かめ、違反はリリースビルドでも欠陥として止める](./runtime-invariant-checks.md) | 既定 | 常に |
| 関数の失敗を、引数と戻り値の型でどう表すか。 | [想定内の失敗は引数の型で消すか、その操作で起きうるものだけを戻り値の型に表す](./typed-expected-failures.md) | 既定 | 常に |
| 複数の検証とステップの失敗を、どう合成するか。 | [独立した検証の失敗はすべて返し、依存するステップは先の失敗で止める](./validation-accumulation.md) | 既定 | 常に |
| エラーを失敗と欠陥のどちらにするかを、何で決めるか。 | [失敗と欠陥は、値の出所で分ける](./value-origin-classification.md) | 既定 | 常に |

### 手段

- [failure-defect-cancellation](./failure-defect-cancellation.md)
  - [失敗は非ゼロの終了ステータスで返し、失敗の種類ごとの値を決める](../../means/cli.md#失敗は非ゼロの終了ステータスで返し失敗の種類ごとの値を決める)（means/cli.md）
  - [想定内の失敗は閉じた型の Failed か Result で返し、キャンセルは OperationCanceledException のまま通す](../../means/csharp/connection.md#想定内の失敗は閉じた型の-failed-か-result-で返しキャンセルは-operationcanceledexception-のまま通す)（means/csharp/connection.md）
  - [mobile へ埋め込む core は Native AOT の共有ライブラリにし、blittable な C ABI だけを公開する](../../means/csharp/publication.md#mobile-へ埋め込む-core-は-native-aot-の共有ライブラリにしblittable-な-c-abi-だけを公開する)（means/csharp/publication.md）
  - [生成した契約の型と通信処理を手書きの型で補わず、そのまま使う](../../means/csharp/translation.md#生成した契約の型と通信処理を手書きの型で補わずそのまま使う)（means/csharp/translation.md）
  - [想定内の失敗は操作ごとの `enum` で返し、キャンセルは外側の `Result` の `Canceled` で返し、欠陥はパニックにする](../../means/rust/connection.md#想定内の失敗は操作ごとの-enum-で返しキャンセルは外側の-result-の-canceled-で返し欠陥はパニックにする)（means/rust/connection.md）
  - [生成したクライアントが返す結果の区別を、失敗の分類へそのままマッピングする](../../means/skeleton/contracts/generated.md#生成したクライアントが返す結果の区別を失敗の分類へそのままマッピングする)（means/skeleton/contracts/generated.md）
  - [キャンセルは `Err` にせず、シグナルの `reason` による拒否のまま返す](../../means/typescript/connection.md#キャンセルは-err-にせずシグナルの-reason-による拒否のまま返す)（means/typescript/connection.md）
  - [`throw` しうる API は、`Result.wrap` と `Result.wrapAsync` に渡す関数の中で呼ぶ](../../means/typescript/connection.md#throw-しうる-api-はresultwrap-と-resultwrapasync-に渡す関数の中で呼ぶ)（means/typescript/connection.md）
  - [生成した通信処理は host の adapter だけが使い、結果の分類を作り直さない](../../means/typescript/translation.md#生成した通信処理は-host-の-adapter-だけが使い結果の分類を作り直さない)（means/typescript/translation.md）
- [runtime-invariant-checks](./runtime-invariant-checks.md)
  - [型で表せない前提はスローヘルパーと UnreachableException で確かめ、Debug.Assert だけに頼らない](../../means/csharp/connection.md#型で表せない前提はスローヘルパーと-unreachableexception-で確かめdebugassert-だけに頼らない)（means/csharp/connection.md）
  - [型で表せない前提は `assert!` と `unreachable!` で確かめ、`debug_assert!` はコストを計測したものに限る](../../means/rust/connection.md#型で表せない前提は-assert-と-unreachable-で確かめdebug_assert-はコストを計測したものに限る)（means/rust/connection.md）
  - [型で表せない前提は、`asserts` を戻り値の型に持つ検査関数で確かめ、外れた分岐は `never` で止める](../../means/typescript/connection.md#型で表せない前提はasserts-を戻り値の型に持つ検査関数で確かめ外れた分岐は-never-で止める)（means/typescript/connection.md）
- [typed-expected-failures](./typed-expected-failures.md)
  - [失敗は非ゼロの終了ステータスで返し、失敗の種類ごとの値を決める](../../means/cli.md#失敗は非ゼロの終了ステータスで返し失敗の種類ごとの値を決める)（means/cli.md）
  - [想定内の失敗は閉じた型の Failed か Result で返し、キャンセルは OperationCanceledException のまま通す](../../means/csharp/connection.md#想定内の失敗は閉じた型の-failed-か-result-で返しキャンセルは-operationcanceledexception-のまま通す)（means/csharp/connection.md）
  - [想定内の失敗は操作ごとの `enum` で返し、キャンセルは外側の `Result` の `Canceled` で返し、欠陥はパニックにする](../../means/rust/connection.md#想定内の失敗は操作ごとの-enum-で返しキャンセルは外側の-result-の-canceled-で返し欠陥はパニックにする)（means/rust/connection.md）
  - [想定内の失敗は `Result` と判別共用体で返し、`unwrap` をテストの外で使わない](../../means/typescript/connection.md#想定内の失敗は-result-と判別共用体で返しunwrap-をテストの外で使わない)（means/typescript/connection.md）
- [value-origin-classification](./value-origin-classification.md)
  - [想定内の失敗は閉じた型の Failed か Result で返し、キャンセルは OperationCanceledException のまま通す](../../means/csharp/connection.md#想定内の失敗は閉じた型の-failed-か-result-で返しキャンセルは-operationcanceledexception-のまま通す)（means/csharp/connection.md）

<!-- generated:end -->
