# apis

apis は、API（HTTP、RPC、機械が読む出力）の操作の意味と限界（エラー、ページング、上限、再試行）を、呼び出し側へどう示すかを決める規範のグループである。他者の API を自動で呼ぶときに何を守るかもここで決める。
操作に宣言する安全性と冪等性の意味は実際の副作用と一致させる。失敗は呼び出し側が次に取る行動で分類し、内部の詳細を含めずに返す。
リクエストと返す集合の大きさは契約の上限に収める。ページを辿る読み取りでは要素の重複も欠落も起こさず、一括操作では一部の失敗を対象ごとに返す。
他者のシステムを自動で使うときは、相手が示す可否と速さに従う。

契約の型と正本は [contracts](../contracts/README.md)、重複したリクエストの見分け方は [idempotency](../idempotency/README.md)、上限に達したときの拒否は [admission-control](../resilience/admission-control.md) が扱う。
HTTP での実現は [means/skeleton/contracts/http](../../means/skeleton/contracts/http.md) が扱う。

- 対象: プロセスの境を越えて機械が呼ぶ操作の意味と限界の示し方と、他者の API の呼び方
- 前提: 常に

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [API で操作に宣言する安全性と冪等性の意味を、操作の副作用と一致させる](./declared-operation-semantics.md) | 必須 | API が、仲介者かクライアントが再試行とキャッシュの判断に使う操作の意味（HTTP のメソッドなど）を持つ。 |
| [信頼境界の外へ返すエラーは内部の詳細を含めず、詳細はサーバー側の記録に残す](./public-error-shape.md) | 必須 | `アクセス元: 組織内ネットワーク / インターネット` か、`外部の利用者: いる`。 |
| [ページを辿って全体を処理する読み取りは、一意のキーで終わる並び順と、並び順の値で指す続きの位置により、要素を重複も欠落もさせない](./stable-pagination.md) | 必須 | 集合をページかカーソルで分けて返し、呼び出し側がページを辿って全体を処理する読み取り（同期、エクスポート、一括処理、`外部の利用者: いる` の契約の一覧）。 |
| [外部へ返す失敗は、呼び出し側が次の行動を機械的に選べる分類で返し、入力の誤りは位置を添えてまとめて返す](./actionable-errors.md) | 既定 | `外部の利用者: いる`。 |
| [公開の操作が受け付ける要求と返す集合の大きさを、契約に書いた上限と許可する条件に限る](./bounded-operations.md) | 既定 | `外部の利用者: いる` か `アクセス元: 組織内ネットワーク / インターネット`。 |
| [複数の対象への一括の操作は、全体で一つの成否にするか対象ごとの結果を返すかを契約で決める](./partial-failure-results.md) | 既定 | 一つの要求で複数の対象を作るか変える操作が、外部の利用者か別のプロセスへ公開されている。 |
| [他者のシステムを自動で利用するときは、相手が示す可否と速度の意思に従い、身元を名乗り、拒否を回避しない](./polite-automated-access.md) | 既定 | システムが、所有者の管理外にある他者のシステムを、人の操作でなく自動で利用するか取得する。 |

### 手段

- [declared-operation-semantics](./declared-operation-semantics.md)
  - [操作はリソースのパスと標準のメソッドで表し、メソッドの安全と冪等の意味を副作用と一致させる](../../means/skeleton/contracts/http.md#操作はリソースのパスと標準のメソッドで表しメソッドの安全と冪等の意味を副作用と一致させる)（means/skeleton/contracts/http.md）
- [public-error-shape](./public-error-shape.md)
  - [外へ返すエラーは生成した接続と UseExceptionHandler で problem+json にし、例外の内容を載せない](../../means/csharp/publication.md#外へ返すエラーは生成した接続と-useexceptionhandler-で-problemjson-にし例外の内容を載せない)（means/csharp/publication.md）
  - [axum は認証のミドルウェアで主体を特定し、ハンドラーは認証主体と生成 DTO を保護を適用するエントリポイントへ渡す](../../means/rust/publication.md#axum-は認証のミドルウェアで主体を特定しハンドラーは認証主体と生成-dto-を保護を適用するエントリポイントへ渡す)（means/rust/publication.md）
  - [信頼境界の外へ出す表現は、エラーの Display、ソースの連鎖、Debug の出力から作らない](../../means/rust/translation.md#信頼境界の外へ出す表現はエラーの-displayソースの連鎖debug-の出力から作らない)（means/rust/translation.md）
  - [エラーは problem+json で返し、内部の詳細を含めない](../../means/skeleton/contracts/http.md#エラーは-problemjson-で返し内部の詳細を含めない)（means/skeleton/contracts/http.md）
- [stable-pagination](./stable-pagination.md)
  - [ページは不透明なカーソル、ページの大きさの既定値と上限、安定した並びで表す](../../means/skeleton/contracts/canonical.md#ページは不透明なカーソルページの大きさの既定値と上限安定した並びで表す)（means/skeleton/contracts/canonical.md）
- [actionable-errors](./actionable-errors.md)
  - [エラーは problem+json で返し、内部の詳細を含めない](../../means/skeleton/contracts/http.md#エラーは-problemjson-で返し内部の詳細を含めない)（means/skeleton/contracts/http.md）
- [bounded-operations](./bounded-operations.md)
  - [一つの操作が返す範囲は、利用者の一つのタスクを少ない往復で済ませる大きさにし、返す項目を選択させて大きさを絞らせる](../../means/skeleton/contracts/canonical.md#一つの操作が返す範囲は利用者の一つのタスクを少ない往復で済ませる大きさにし返す項目を選択させて大きさを絞らせる)（means/skeleton/contracts/canonical.md）
  - [ページは不透明なカーソル、ページの大きさの既定値と上限、安定した並びで表す](../../means/skeleton/contracts/canonical.md#ページは不透明なカーソルページの大きさの既定値と上限安定した並びで表す)（means/skeleton/contracts/canonical.md）

<!-- generated:end -->
