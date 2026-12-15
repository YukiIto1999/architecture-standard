# failures

failures は、処理の結末を呼び出し側が取り違えない形で表すために、想定内の失敗、欠陥、キャンセルをどう分けて表すかを決める規範のグループである。
想定内の失敗は、まず引数の型で排除し、排除できないものはその操作で起きうるものだけを戻り値の型に表す。
欠陥とキャンセルは失敗の型に混ぜず、失敗と欠陥は値の出所で分ける。
層を越えて渡す失敗は受け手の語彙へ変換して原因を残し、独立した検証の失敗はまとめて返す。

終了の分類（期限の超過、結果不明を含む）、キャンセル、期限の意味は [concurrency](../concurrency/README.md) が定め、このグループはそれを型でどう表すかだけを定める。
外へ返すエラーの形は [public-error-shape](../apis/public-error-shape.md) が定める。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [失敗の種類で後の処理を決める操作では、欠陥とキャンセルを失敗の型に混ぜず、別の結果として返す](./failure-defect-cancellation.md) | 必須 | 失敗の種類で、再試行、補償、利用者への応答、記録を決める操作。 |
| [層を越えて上へ渡す失敗は受け手の語彙へ変換し、実行していた操作と元の原因を残す](./failure-translation.md) | 既定 | 想定内の失敗を、層、モジュール、ライブラリの境界を越えて上へ渡す処理。 |
| [型で消せない前提と不変条件は、それに依存する地点で実行時に確かめ、違反はリリースビルドでも欠陥として止める](./runtime-invariant-checks.md) | 既定 | 型で表せない前提か不変条件に依存する処理。 |
| [想定内の失敗は引数の型で消すか、その操作で起きうるものだけを戻り値の型に表す](./typed-expected-failures.md) | 既定 | 想定内の失敗を持つ関数。 |
| [独立した検証の失敗はすべて返し、依存するステップは先の失敗で止める](./validation-accumulation.md) | 既定 | 複数の検証やステップを合成する処理。 |
| [失敗と欠陥は、値の出所で分ける](./value-origin-classification.md) | 既定 | エラーを失敗と欠陥に振り分ける箇所。 |

### 手段

- [failure-defect-cancellation](./failure-defect-cancellation.md)
  - [想定内の失敗は閉じた型の Failed か Result で返し、キャンセルは OperationCanceledException のまま通す](../../languages/csharp/connection.md#想定内の失敗は閉じた型の-failed-か-result-で返しキャンセルは-operationcanceledexception-のまま通す)（languages/csharp/connection.md）
  - [mobile へ埋め込む core は Native AOT の共有ライブラリにし、blittable な C ABI だけを公開する](../../languages/csharp/publication.md#mobile-へ埋め込む-core-は-native-aot-の共有ライブラリにしblittable-な-c-abi-だけを公開する)（languages/csharp/publication.md）
  - [生成した契約の型と通信処理を手書きの型で補わず、そのまま使う](../../languages/csharp/translation.md#生成した契約の型と通信処理を手書きの型で補わずそのまま使う)（languages/csharp/translation.md）
  - [想定内の失敗は操作ごとの `enum` で返し、キャンセルは外側の `Result` の `Canceled` で返し、欠陥はパニックにする](../../languages/rust/connection.md#想定内の失敗は操作ごとの-enum-で返しキャンセルは外側の-result-の-canceled-で返し欠陥はパニックにする)（languages/rust/connection.md）
  - [キャンセルは `Err` にせず、シグナルの `reason` による拒否のまま返す](../../languages/typescript/connection.md#キャンセルは-err-にせずシグナルの-reason-による拒否のまま返す)（languages/typescript/connection.md）
  - [`throw` しうる API は、`Result.wrap` と `Result.wrapAsync` に渡す関数の中で呼ぶ](../../languages/typescript/connection.md#throw-しうる-api-はresultwrap-と-resultwrapasync-に渡す関数の中で呼ぶ)（languages/typescript/connection.md）
  - [生成した通信処理は host の adapter だけが使い、結果の分類を作り直さない](../../languages/typescript/translation.md#生成した通信処理は-host-の-adapter-だけが使い結果の分類を作り直さない)（languages/typescript/translation.md）
  - [生成したクライアントが返す結果の区別を、失敗の分類へそのままマッピングする](../../structure/contracts/generated.md#生成したクライアントが返す結果の区別を失敗の分類へそのままマッピングする)（structure/contracts/generated.md）
  - [失敗は非ゼロの終了ステータスで返し、失敗の種類ごとの値を決める](../../structure/surfaces/console/layout.md#失敗は非ゼロの終了ステータスで返し失敗の種類ごとの値を決める)（structure/surfaces/console/layout.md）
- [runtime-invariant-checks](./runtime-invariant-checks.md)
  - [型で表せない前提はスローヘルパーと UnreachableException で確かめ、Debug.Assert だけに頼らない](../../languages/csharp/connection.md#型で表せない前提はスローヘルパーと-unreachableexception-で確かめdebugassert-だけに頼らない)（languages/csharp/connection.md）
  - [型で表せない前提は `assert!` と `unreachable!` で確かめ、`debug_assert!` はコストを計測したものに限る](../../languages/rust/connection.md#型で表せない前提は-assert-と-unreachable-で確かめdebug_assert-はコストを計測したものに限る)（languages/rust/connection.md）
  - [型で表せない前提は、`asserts` を戻り値の型に持つ検査関数で確かめ、外れた分岐は `never` で止める](../../languages/typescript/connection.md#型で表せない前提はasserts-を戻り値の型に持つ検査関数で確かめ外れた分岐は-never-で止める)（languages/typescript/connection.md）
- [typed-expected-failures](./typed-expected-failures.md)
  - [想定内の失敗は閉じた型の Failed か Result で返し、キャンセルは OperationCanceledException のまま通す](../../languages/csharp/connection.md#想定内の失敗は閉じた型の-failed-か-result-で返しキャンセルは-operationcanceledexception-のまま通す)（languages/csharp/connection.md）
  - [想定内の失敗は操作ごとの `enum` で返し、キャンセルは外側の `Result` の `Canceled` で返し、欠陥はパニックにする](../../languages/rust/connection.md#想定内の失敗は操作ごとの-enum-で返しキャンセルは外側の-result-の-canceled-で返し欠陥はパニックにする)（languages/rust/connection.md）
  - [想定内の失敗は `Result` と判別共用体で返し、`unwrap` をテストの外で使わない](../../languages/typescript/connection.md#想定内の失敗は-result-と判別共用体で返しunwrap-をテストの外で使わない)（languages/typescript/connection.md）
  - [失敗は非ゼロの終了ステータスで返し、失敗の種類ごとの値を決める](../../structure/surfaces/console/layout.md#失敗は非ゼロの終了ステータスで返し失敗の種類ごとの値を決める)（structure/surfaces/console/layout.md）
- [value-origin-classification](./value-origin-classification.md)
  - [想定内の失敗は閉じた型の Failed か Result で返し、キャンセルは OperationCanceledException のまま通す](../../languages/csharp/connection.md#想定内の失敗は閉じた型の-failed-か-result-で返しキャンセルは-operationcanceledexception-のまま通す)（languages/csharp/connection.md）

<!-- generated:end -->
