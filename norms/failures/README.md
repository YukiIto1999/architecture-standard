# failures

failures は、処理の結末を呼び出し側が取り違えない形で表すために、想定内の失敗、欠陥、取り消しをどう分けて表すかを決める規範の群である。
想定内の失敗は、まず引数の型で消し、消せないものはその operation で起きうるものだけを戻り値の型に現す。
欠陥と取り消しは失敗の型に混ぜず、失敗と欠陥は値の出所で分ける。
層を越えて渡す失敗は受け手の語彙へ訳して原因を残し、独立した検証の失敗はまとめて返す。

終了の分類（期限の超過、結果不明を含む）、取り消し、期限の意味は [concurrency](../concurrency/README.md) が定め、この群はそれを型でどう表すかだけを持つ。
外へ返すエラーの形は [public-error-shape](../apis/public-error-shape.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [失敗の種類で後の処理を決める operation では、欠陥と取り消しを失敗の型に混ぜず、別の結果として返す](./failure-defect-cancellation.md) | 必須 | 失敗の種類で、再試行、補償、利用者への応答、記録を決める operation。 |
| [層を越えて上へ渡す失敗は受け手の語彙へ訳し、していたことと元の原因を残す](./failure-translation.md) | 既定 | 想定内の失敗を、層、モジュール、ライブラリの境界を越えて上へ渡す処理。 |
| [型で消せない前提と不変条件は依る地点で実行時に確かめ、破れは製品の版でも欠陥として止める](./runtime-invariant-checks.md) | 既定 | 型で表せない前提か不変条件に依る処理。 |
| [想定内の失敗は引数の型で消すか、その operation で起きうるものだけを戻り値の型に現す](./typed-expected-failures.md) | 既定 | 想定内の失敗を持つ関数。 |
| [独立した検証の失敗はすべて返し、依存する段は先の失敗で止める](./validation-accumulation.md) | 既定 | 複数の検証や段を合成する処理。 |
| [失敗と欠陥は、値の出所で分ける](./value-origin-classification.md) | 既定 | エラーを失敗と欠陥に振り分ける箇所。 |

### 手段

- [failure-defect-cancellation](./failure-defect-cancellation.md)
  - [想定内の失敗は閉じた型の Failed か Result で返し、取り消しは OperationCanceledException のまま通す](../../languages/csharp/connection.md#想定内の失敗は閉じた型の-failed-か-result-で返し取り消しは-operationcanceledexception-のまま通す)（languages/csharp/connection.md）
  - [mobile へ埋め込む core は Native AOT の共有ライブラリにし、blittable な C ABI だけを公開する](../../languages/csharp/publication.md#mobile-へ埋め込む-core-は-native-aot-の共有ライブラリにしblittable-な-c-abi-だけを公開する)（languages/csharp/publication.md）
  - [生成した契約の型と通信処理を手書きの型で補わず、そのまま使う](../../languages/csharp/translation.md#生成した契約の型と通信処理を手書きの型で補わずそのまま使う)（languages/csharp/translation.md）
  - [想定内の失敗は operation ごとの enum で返し、取り消しは外側の Result の Canceled で返し、欠陥は panic にする](../../languages/rust/connection.md#想定内の失敗は-operation-ごとの-enum-で返し取り消しは外側の-result-の-canceled-で返し欠陥は-panic-にする)（languages/rust/connection.md）
  - [取り消しは Err にせず、signal の reason の rejection のまま返す](../../languages/typescript/connection.md#取り消しは-err-にせずsignal-の-reason-の-rejection-のまま返す)（languages/typescript/connection.md）
  - [throw しうる API は、Result.wrap と Result.wrapAsync に渡す関数の中で呼ぶ](../../languages/typescript/connection.md#throw-しうる-api-はresultwrap-と-resultwrapasync-に渡す関数の中で呼ぶ)（languages/typescript/connection.md）
  - [生成した通信処理は host の adapter だけが使い、結果の分類を作り直さない](../../languages/typescript/translation.md#生成した通信処理は-host-の-adapter-だけが使い結果の分類を作り直さない)（languages/typescript/translation.md）
  - [生成したクライアントの結果の区別を、失敗の分類へそのまま写す](../../structure/contracts/generated.md#生成したクライアントの結果の区別を失敗の分類へそのまま写す)（structure/contracts/generated.md）
  - [失敗は非ゼロの終了 status で返し、失敗の種類ごとの値を決める](../../structure/surfaces/console/layout.md#失敗は非ゼロの終了-status-で返し失敗の種類ごとの値を決める)（structure/surfaces/console/layout.md）
- [runtime-invariant-checks](./runtime-invariant-checks.md)
  - [型で表せない前提は throw helper と UnreachableException で確かめ、Debug.Assert だけに頼らない](../../languages/csharp/connection.md#型で表せない前提は-throw-helper-と-unreachableexception-で確かめdebugassert-だけに頼らない)（languages/csharp/connection.md）
  - [型で表せない前提は assert! と unreachable! で確かめ、debug_assert! は計測した費用のあるものに限る](../../languages/rust/connection.md#型で表せない前提は-assert-と-unreachable-で確かめdebug_assert-は計測した費用のあるものに限る)（languages/rust/connection.md）
  - [型で表せない前提は、asserts の型を持つ確かめの関数で確かめ、外れた分岐は never で止める](../../languages/typescript/connection.md#型で表せない前提はasserts-の型を持つ確かめの関数で確かめ外れた分岐は-never-で止める)（languages/typescript/connection.md）
- [typed-expected-failures](./typed-expected-failures.md)
  - [想定内の失敗は閉じた型の Failed か Result で返し、取り消しは OperationCanceledException のまま通す](../../languages/csharp/connection.md#想定内の失敗は閉じた型の-failed-か-result-で返し取り消しは-operationcanceledexception-のまま通す)（languages/csharp/connection.md）
  - [想定内の失敗は operation ごとの enum で返し、取り消しは外側の Result の Canceled で返し、欠陥は panic にする](../../languages/rust/connection.md#想定内の失敗は-operation-ごとの-enum-で返し取り消しは外側の-result-の-canceled-で返し欠陥は-panic-にする)（languages/rust/connection.md）
  - [想定内の失敗は Result と判別子つき union で返し、unwrap をテストの外で使わない](../../languages/typescript/connection.md#想定内の失敗は-result-と判別子つき-union-で返しunwrap-をテストの外で使わない)（languages/typescript/connection.md）
  - [失敗は非ゼロの終了 status で返し、失敗の種類ごとの値を決める](../../structure/surfaces/console/layout.md#失敗は非ゼロの終了-status-で返し失敗の種類ごとの値を決める)（structure/surfaces/console/layout.md）
- [value-origin-classification](./value-origin-classification.md)
  - [想定内の失敗は閉じた型の Failed か Result で返し、取り消しは OperationCanceledException のまま通す](../../languages/csharp/connection.md#想定内の失敗は閉じた型の-failed-か-result-で返し取り消しは-operationcanceledexception-のまま通す)（languages/csharp/connection.md）

<!-- generated:end -->
