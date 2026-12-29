# connection

## Effect 型は、`Effect` の関数として遅延させ、`deferEffect` だけで作る

TypeScript では、ライブラリでなく次の形を Effect 型として採用する。`Effect<Env, E, A>` は `(env, signal: AbortSignal, deadlineAt: number) => AsyncResult<A, E>` として呼べる値で、プロジェクトに一つだけ置く、`Effect` を定義するモジュールの `deferEffect` だけが作る。この形は、ジェネレーターの TypeScript 出力が `typescript-effect-module` に求める契約と同じである。駆動は言語の Promise と `AbortSignal` に任せる（[delegate-to-language-async](../../concerns/concurrency/delegate-to-language-async.md)）。

[effect-system](../../principles/effects/effect-system.md) の範囲の注のうち、ジェネレーターが Effect 型で生成した通信処理を呼ぶコードにだけ当たるプロジェクト（副作用を伴う処理の再試行、合成、解放、依存の差し替えをコードの広い範囲で扱わない）は、`Effect` と `deferEffect` だけのモジュールを置き、生成した呼び出しを adapter の中で実行して、Effect 型をコードの他の部分へ広げない。

- 実現する: [effect-system](../../principles/effects/effect-system.md)
- 判定:
  - `Effect` の型が通常の関数型と区別できない（公称型として区別されない）か、型の偽装を含めて `deferEffect` の実装の外で作られている。
  - エクスポートされた `Effect` のファクトリの本体が `deferEffect` への委譲の他に処理を持つか、パラメーターに既定値や分割代入の初期値がある（どちらもファクトリの本体より前に評価され、生成の時点で副作用を起こしうる）。構造検査で全件を見る。
  - ファイバーのランタイムや要求のチャネルを持つ effect system のライブラリを、この形と並べて使っている。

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

前者はファクトリを呼んだ時点で `readCurrentUserId()` が実行される。

## `Effect` はエントリポイントで、期限のラッパーを通してだけ実行する

TypeScript の host ではエントリポイントが一つに集まらない。UI のイベントハンドラーと JSX の `on` 属性、remote の値を読む `createMemo` と `createDeferred` の計算関数、extension と host のコマンド、メッセージ、イベントのリスナー、host が呼ぶプロバイダーのメソッド、`activate` と `deactivate` がそれに当たる。プロジェクトはその形（関数を渡す登録 API のシンボルと引数の位置、オブジェクトを渡す登録 API のメソッド名、JSX の属性名、host が名前で呼ぶエクスポート関数とエントリのファイル）を構造検査の設定に列挙し、`Effect` はその内側で、プロジェクトに一つだけ置く期限のラッパー（以下 `withDeadlineEffect`）から実行する。列挙した API が本当にエントリポイントかはレビューで確かめる。テストのファイル（[inspection](./inspection.md) の定義）はラッパーの契約を外から確かめるので対象にしない。

- 実現する: [effect-system](../../principles/effects/effect-system.md)
- 判定:
  - `withDeadlineEffect` の呼び出しが、列挙したエントリポイントの外にある。
  - `deferEffect` に渡す関数の内側で `withDeadlineEffect` を呼んでいる。

## 依存は `env` の型か引数で受け、時刻、乱数、通信の host API は adapter の中でだけ呼ぶ

依存は、`Effect` の `env` の型、コンストラクターの引数、関数の引数のどれで受けてもよく、プロジェクトの中でどれかに揃える。環境の型は宣言した能力しか示さないので、本体が `Date.now()` や `fetch` を直接呼んでも型検査は通る。`Date.now`、`Math.random`、`crypto.getRandomValues`、`fetch` などを Oxlint の `no-restricted-properties` と `no-restricted-globals` に列挙し、host の adapter、`withDeadlineEffect` の実装、テストのファイルだけをオーバーライドで対象から外す。オーバーライドは規則のオプションを置き換えるので、各オーバーライドに他の禁止項目を再掲する。

- 実現する: [composition-root](../../principles/modularity/composition-root.md)、[transitive-effect-classification](../../principles/effects/transitive-effect-classification.md)
- 判定:
  - 列挙した host API を、host の adapter と `withDeadlineEffect` の実装の外で呼んでいる。引数なしの `new Date()` や列挙に無い host API で迂回している。
  - モジュールの最上位で作った可変なインスタンス（`export const gateway = new Gateway()` など）を、他のモジュールがインポートして使っている。

## 想定内の失敗は `Result` と判別共用体で返し、`unwrap` をテストの外で使わない

想定内の失敗は [ts-results-es](./ts-results-es.md) の `Result` と `AsyncResult` で返し、エラーは判別共用体にする。`Err` は `isErr()` で絞った後の `error`、`mapErr`、`unwrapOr` で扱う。

- 実現する: [typed-expected-failures](../../principles/failures/typed-expected-failures.md)
- 判定:
  - 想定内の失敗を `throw` で表している。
  - ts-results-es の `unwrap`、`expect`、`unwrapErr`、`expectErr` の呼び出しが、テストのファイルの外にある（`Err` や `Ok` のときにスローし、型に現れた失敗を欠陥へ変える）。構造検査で見る。

## 型で表せない前提は、`asserts` を戻り値の型に持つ検査関数で確かめ、外れた分岐は `never` で止める

型で表せない前提は、`asserts condition` を戻り値の型に持つ検査関数（プロジェクトに一つだけ置く）で確かめる。検査関数は条件を満たさないとき、`Error` を `throw` する。シークレットを含みうる値は、封じた型（[sealed-secret-type](../../concerns/secrets/sealed-secret-type.md)）のままメッセージに入れ、中身を取り出して入れない。網羅した分岐から外れた場合は、値を `never` で受ける関数で `throw` する。
Node.js の `node:assert` はブラウザの実行環境に無いので、viewer と extension と共有するコードでは使わない。

- 実現する: [runtime-invariant-checks](../../principles/failures/runtime-invariant-checks.md)
- 判定:
  - 型で表せない前提を、非 `null` アサーションか型アサーションで消して確かめずに進んでいる。
  - 検査関数がプロジェクトに複数ある。
  - `throw` するメッセージに、封じた型から取り出したシークレットの値を入れている。
  - 到達しないはずの分岐が、`never` で受ける関数で `throw` せずに既定の値を返すか何もせずに続けている。

## キャンセルは `Err` にせず、シグナルの `reason` による拒否のまま返す

TypeScript では、キャンセルを `AbortSignal` の `reason` で拒否された Promise として返し、`E` の一つの種類にしない。欠陥は `throw` のまま伝える。生成したクライアントも同じ形で返す。

- 実現する: [failure-defect-cancellation](../../principles/failures/failure-defect-cancellation.md)
- 判定:
  - `E` のユニオン型に、`cancelled` や `aborted` のようなキャンセルを表す種類がある。
  - マッパーか `catch` が、中断と識別した拒否を `Err` か成功の既定値へ変換している。

## `throw` しうる API は、`Result.wrap` と `Result.wrapAsync` に渡す関数の中で呼ぶ

Promise を返す API は `new AsyncResult(Result.wrapAsync(() => call()).then((r) => r.mapErr(mapper)))`、同期の DOM API と `postMessage` は `Result.wrap(() => call()).mapErr(mapper)` の形で受ける。マッパーは想定内の失敗だけを判別子つきのエラーへ変換し、欠陥と中断は再スローする。構造検査の設定に、Promise を返す API と同期の API のシンボルを別の集合として列挙する。

- 実現する: [failure-defect-cancellation](../../principles/failures/failure-defect-cancellation.md)
- 判定:
  - 呼び出し式を関数リテラルの外で評価している（Promise を返す前の同期の `throw` が変換を抜ける）。
  - `Result.wrap` か `Result.wrapAsync` のエラーの型引数が `unknown` でない（捕まえた値を無検査で当てるので実体と食い違う）か、結果に `mapErr` が繋がっていない。
