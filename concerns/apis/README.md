# apis

apis が守るのは、プロセスの境を越えて操作を呼ぶ機械が、呼び出しの結果と限界を契約から読み取り、次の行動を正しく選べることである。これが壊れると、仲介者の先読みと自動の再試行が意図しない変更を起こし、呼び出し側は再試行してよい失敗と諦める失敗を見分けられず、ページを辿る処理が要素を取りこぼすか二重に処理し、一つの要求が提供側のリソースを使い尽くす。他者のシステムを自動で使う側では、相手の意思に反する取得が相手の負担になり、拒否を招く。
最適化するのは、呼び出し側が人向けの文を読まずに、操作の意味、失敗の種類、上限を機械的に扱えることである。

- 対象: プロセスの境を越えて機械が呼ぶ操作の意味と限界（宣言する副作用、失敗の返し方、要求と結果の大きさ、ページ、一括の操作の成否）の示し方と、他者のシステムの自動の利用の仕方（契約の型と出所と、契約を変えるときに何を保つかは contracts、重複した要求の見分け方は idempotency、依存先の障害と過負荷への耐え方と流入の拒否は resilience、自分が取得される側の防御は untrusted-input、処理の結末の分け方と表し方は failures）
- 前提: 常に

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| API で操作に宣言する安全性と冪等性を、何に合わせて選ぶか。 | [API で操作に宣言する安全性と冪等性の意味を、操作の副作用と一致させる](./declared-operation-semantics.md) | 必須 | 常に |
| 信頼境界の外へ返すエラーに、内部の詳細をどこまで含めるか。 | [信頼境界の外へ返すエラーは内部の詳細を含めず、詳細はサーバー側の記録に残す](./public-error-shape.md) | 必須 | `アクセス元: 組織内ネットワーク / インターネット` か `外部の利用者: いる` |
| ページを辿って全体を処理する読み取りで、要素の重複と欠落をどう防ぐか。 | [ページを辿って全体を処理する読み取りは、一意のキーで終わる並び順と、並び順の値で指す続きの位置により、要素を重複も欠落もさせない](./stable-pagination.md) | 必須 | 常に |
| 外部へ返す失敗を、呼び出し側が次の行動を選べるように、どう分類して返すか。 | [外部へ返す失敗は、呼び出し側が次の行動を機械的に選べる分類で返し、入力の誤りは位置を添えてまとめて返す](./actionable-errors.md) | 既定 | `外部の利用者: いる` |
| 公開の操作が受け付ける要求と返す集合の大きさを、どう限るか。 | [公開の操作が受け付ける要求と返す集合の大きさを、契約に書いた上限と許可する条件に限る](./bounded-operations.md) | 既定 | `外部の利用者: いる` か `アクセス元: 組織内ネットワーク / インターネット` |
| 複数の対象への一括の操作で、一部の対象だけが失敗したときの結果をどう決め、どう返すか。 | [複数の対象への一括の操作は、全体で一つの成否にするか対象ごとの結果を返すかを契約で決める](./partial-failure-results.md) | 既定 | `外部の利用者: いる` か `呼び出し元: 別プロセスか別マシン` |
| 他者のシステムを自動で利用するとき、相手の意思と負担をどう扱うか。 | [他者のシステムを自動で利用するときは、相手が示す可否と速度の意思に従い、身元を名乗り、拒否を回避しない](./polite-automated-access.md) | 既定 | 常に |

### 手段

- [declared-operation-semantics](./declared-operation-semantics.md)
  - [操作はリソースのパスと標準のメソッドで表し、メソッドの安全と冪等の意味を副作用と一致させる](../../means/http.md#操作はリソースのパスと標準のメソッドで表しメソッドの安全と冪等の意味を副作用と一致させる)（means/http.md）
- [public-error-shape](./public-error-shape.md)
  - [外へ返すエラーは生成した接続と UseExceptionHandler で problem+json にし、例外の内容を載せない](../../means/csharp/publication.md#外へ返すエラーは生成した接続と-useexceptionhandler-で-problemjson-にし例外の内容を載せない)（means/csharp/publication.md）
  - [エラーは problem+json で返し、内部の詳細を含めない](../../means/http.md#エラーは-problemjson-で返し内部の詳細を含めない)（means/http.md）
  - [axum は認証のミドルウェアで主体を特定し、ハンドラーは認証主体と生成 DTO を保護を適用するエントリポイントへ渡す](../../means/rust/publication.md#axum-は認証のミドルウェアで主体を特定しハンドラーは認証主体と生成-dto-を保護を適用するエントリポイントへ渡す)（means/rust/publication.md）
  - [信頼境界の外へ出す表現は、エラーの Display、ソースの連鎖、Debug の出力から作らない](../../means/rust/translation.md#信頼境界の外へ出す表現はエラーの-displayソースの連鎖debug-の出力から作らない)（means/rust/translation.md）
- [stable-pagination](./stable-pagination.md)
  - [ページは不透明なカーソル、ページの大きさの既定値と上限、安定した並びで表す](../../means/skeleton/contracts/canonical.md#ページは不透明なカーソルページの大きさの既定値と上限安定した並びで表す)（means/skeleton/contracts/canonical.md）
- [actionable-errors](./actionable-errors.md)
  - [認証の失敗は 401 で返し、読めない対象は 404 で返し、見えるが操作を許されない対象だけを 403 で返す](../../means/http.md#認証の失敗は-401-で返し読めない対象は-404-で返し見えるが操作を許されない対象だけを-403-で返す)（means/http.md）
  - [エラーは problem+json で返し、内部の詳細を含めない](../../means/http.md#エラーは-problemjson-で返し内部の詳細を含めない)（means/http.md）
- [bounded-operations](./bounded-operations.md)
  - [一つの操作が返す範囲は、利用者の一つのタスクを少ない往復で済ませる大きさにし、返す項目を選択させて大きさを絞らせる](../../means/skeleton/contracts/canonical.md#一つの操作が返す範囲は利用者の一つのタスクを少ない往復で済ませる大きさにし返す項目を選択させて大きさを絞らせる)（means/skeleton/contracts/canonical.md）
  - [ページは不透明なカーソル、ページの大きさの既定値と上限、安定した並びで表す](../../means/skeleton/contracts/canonical.md#ページは不透明なカーソルページの大きさの既定値と上限安定した並びで表す)（means/skeleton/contracts/canonical.md）
  - [入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせず、サービスメッシュは各サービスで揃えきれなくなるまで導入しない](../../means/skeleton/deploy/layout.md#入口の横断的な処理はリバースプロキシかゲートウェイの宣言に置いて業務の判断を持たせずサービスメッシュは各サービスで揃えきれなくなるまで導入しない)（means/skeleton/deploy/layout.md）
- [polite-automated-access](./polite-automated-access.md)
  - [他者のサイトを自動で取得するときは、robots.txt を RFC 9309 のとおりに読み、User-Agent に名前と連絡先を入れる](../../means/http.md#他者のサイトを自動で取得するときはrobotstxt-を-rfc-9309-のとおりに読みuser-agent-に名前と連絡先を入れる)（means/http.md）
  - [取得先の 429 と 503 では速度を下げて Retry-After に従い、繰り返し取得するリソースは条件付きの要求で取る](../../means/http.md#取得先の-429-と-503-では速度を下げて-retry-after-に従い繰り返し取得するリソースは条件付きの要求で取る)（means/http.md）

<!-- generated:end -->
