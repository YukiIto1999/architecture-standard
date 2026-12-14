# connection

TypeScript で効果、依存、想定内の失敗を扱う手段を置く。

## 効果の型は、Effect の関数として遅延させ、deferEffect だけで作る

TypeScript では、ライブラリでなく次の形を効果の型として採用する。`Effect<Env, E, A>` は `(env, signal: AbortSignal, deadlineAt: number) => AsyncResult<A, E>` として呼べる値で、プロジェクトが一つ持つ effect モジュールの `deferEffect` だけが作る。この形は、生成器の TypeScript 出力が `typescript-effect-module` に求める契約と同じである。駆動は言語の Promise と `AbortSignal` に任せる（[delegate-to-language-async](../../norms/concurrency/delegate-to-language-async.md)）。`Effect`、`deferEffect`、期限の wrapper の内部の作りは、そのモジュールの文書とテストが持つ。

[effect-system](../../norms/effects/effect-system.md) の前提が成り立たず、生成した通信処理だけを使うプロジェクトは、`Effect` と `deferEffect` だけのモジュールを置き、生成した呼び出しを adapter の中で実行して、効果の型をコードの他の部分へ広げない。

- 実現する: [effect-system](../../norms/effects/effect-system.md)
- 判定:
  - `Effect` の型が通常の関数型と区別できない（nominal でない）か、型の偽装を含めて `deferEffect` の実装の外で作られている。
  - export された Effect の factory の本体が `deferEffect` への委譲の他に処理を持つか、parameter に default 値や destructuring の初期値がある（どちらも factory の本体より前に評価され、生成の時点で副作用を起こしうる）。構造検査で全件を見る。
  - fiber runtime や要求のチャネルを持つ効果ライブラリを、この形と並べて使っている。

### 例

```typescript
export const loadCurrent = (
  userId: UserId = readCurrentUserId(),
): Effect<HasUsers, LoadError, User> =>
  deferEffect((env, signal, deadlineAt) => env.users.find(userId, signal, deadlineAt));
```

```typescript
export const loadUser = (userId: UserId): Effect<HasUsers, LoadError, User> =>
  deferEffect((env, signal, deadlineAt) => env.users.find(userId, signal, deadlineAt));
```

前者は factory を呼んだ時点で `readCurrentUserId()` が走る。

## Effect は実行境界で、期限の wrapper を通してだけ実行する

TypeScript の host では実行境界が一つに集まらず、UI の event handler と JSX の `on` 属性、remote の読み口の `createMemo` の compute、extension と host のコマンド、メッセージ、event の listener、host が呼ぶ provider の method、`activate` と `deactivate` がそれに当たる。プロジェクトはその形（関数を渡す登録 API の symbol と引数の位置、object を渡す登録 API の method 名、JSX の属性名、host が名前で呼ぶ export 関数と entry のファイル）を構造検査の設定に列挙し、Effect はその内側で、プロジェクトが一つ持つ期限の wrapper（以下 `withDeadlineEffect`）から実行する。列挙した API が本当に入口かはレビューで確かめる。テストのファイル（[inspection](./inspection.md) の定義）は wrapper の契約を外から確かめるので対象にしない。

- 実現する: [effect-system](../../norms/effects/effect-system.md)
- 判定:
  - `withDeadlineEffect` の呼び出しが、列挙した実行境界の外にある。
  - `deferEffect` に渡す関数の内側で `withDeadlineEffect` を呼んでいる（理由は [coordination](./coordination.md) にある）。

## 依存は env の型か引数で受け、時刻、乱数、通信の host API は adapter の中でだけ呼ぶ

依存は、Effect の `env` の型、構成子の引数、関数の引数のどれで受けてもよく、プロジェクトの中でどれかに揃える。host の能力は viewer の ui port か extension の host port の型で宣言し、host の composition が実装を注入する。環境の型は宣言した能力しか示さないので、本体が `Date.now()` や `fetch` を直接呼んでも型検査は通る。`Date.now`、`Math.random`、`crypto.getRandomValues`、`fetch` などを oxlint の `no-restricted-properties` と `no-restricted-globals` に列挙し、host の adapter、`withDeadlineEffect` の実装、テストのファイルだけを override で外す。override は規則の option を置き換えるので、各 override に他の禁止項目を再掲する。

- 実現する: [composition-root](../../norms/modularity/composition-root.md)、[transitive-effect-classification](../../norms/effects/transitive-effect-classification.md)
- 判定:
  - 列挙した host API を、host の adapter と `withDeadlineEffect` の実装の外で呼んでいる。引数なしの `new Date()` や列挙に無い host API で迂回している（レビューで見る）。
  - モジュールの最上位で作った可変なインスタンス（`export const gateway = new Gateway()` など）を、他のモジュールが import して使っている。

## 想定内の失敗は Result と判別子つき union で返し、unwrap をテストの外で使わない

想定内の失敗は [ts-results-es](./ts-results-es.md) の `Result` と `AsyncResult` で返し、エラーは判別子つきの union にする。Err は `isErr()` で絞った後の `error`、`mapErr`、`unwrapOr` で扱う。

- 実現する: [typed-expected-failures](../../norms/failures/typed-expected-failures.md)
- 判定:
  - 想定内の失敗を throw で表している。
  - ts-results-es の `unwrap`、`expect`、`unwrapErr`、`expectErr` の呼び出しが、テストのファイルの外にある（Err や Ok のときに送出し、型に現れた失敗を欠陥へ変える）。構造検査で見る。

## 型で表せない前提は、asserts の型を持つ確かめの関数で確かめ、外れた分岐は never で止める

型で表せない前提は、依る地点で、`asserts condition` を戻り値の型に持つプロジェクトの一つの確かめの関数で確かめる。確かめの関数は条件を満たさないとき、破れた条件と実際の値を文に入れた `Error` を throw する。secret を持ちうる値は、封じた型（[sealed-secret-type](../../norms/secrets/sealed-secret-type.md)）のまま文に入れ、中身を取り出して入れない。網羅した分岐の外れは、値を `never` で受ける関数で throw する。
Node の `node:assert` はブラウザの実行環境に無いので、viewer と extension と共有するコードでは使わない。

- 実現する: [runtime-invariant-checks](../../norms/failures/runtime-invariant-checks.md)
- 判定:
  - 型で表せない前提を、非 null assertion か型 assertion で消して確かめずに進んでいる。
  - 確かめの関数がプロジェクトに複数あるか、throw する文に実際の値が無い。
  - throw する文に、封じた型から取り出した secret の値を入れている。
  - 到達しないはずの分岐が、既定の値を返すか何もせずに続けている。

## 取り消しは Err にせず、signal の reason の rejection のまま返す

TypeScript では、取り消しを `AbortSignal` の reason で reject された Promise として返し、`E` の一つの種類にしない。欠陥は throw のまま伝える。どこで取り消しと識別するかは [coordination](./coordination.md) にある。生成したクライアントも同じ形で返す。

- 実現する: [failure-defect-cancellation](../../norms/failures/failure-defect-cancellation.md)
- 判定:
  - `E` の union に、`cancelled` や `aborted` のような取り消しを表す種類がある。
  - mapper か `catch` が、中断と識別した rejection を Err か成功の既定値へ写している。

## throw しうる API は、Result.wrap と Result.wrapAsync に渡す関数の中で呼ぶ

Promise を返す API は `new AsyncResult(Result.wrapAsync(() => call()).then((r) => r.mapErr(mapper)))`、同期の DOM API と `postMessage` は `Result.wrap(() => call()).mapErr(mapper)` の形で受け、mapper で想定内の失敗だけを判別子つきのエラーへ写し、欠陥と中断は再送出する。構造検査の設定に、Promise を返す API と同期の API の symbol を別の集合として列挙する。

- 実現する: [failure-defect-cancellation](../../norms/failures/failure-defect-cancellation.md)
- 判定:
  - 呼び出し式を関数リテラルの外で評価している（Promise を返す前の同期の throw が変換を抜ける）。
  - `Result.wrap` か `Result.wrapAsync` のエラーの型引数が `unknown` でない（捕まえた値を無検査で当てるので実体と食い違う）か、結果に `mapErr` が繋がっていない。

## Web BFF の frontend は認証の token を受け取らず、セッション cookie と CSRF のヘッダーで呼ぶ

CSRF token はメモリだけに置く。

- 実現する: [browser-session](../../norms/authentication/browser-session.md)
- 前提: Web BFF を使う通常の Web frontend。資格情報を扱う別の host（Chromium、VSCode）は [publication](./publication.md) にある。
- 判定:
  - frontend が access token か refresh token を応答で受け取るか、JavaScript から読める場所（Web storage、IndexedDB、store）に置いている。
  - CSRF token を Web storage に置いているか、状態を変える要求に専用ヘッダーで付けていない（実行テストで見る）。
