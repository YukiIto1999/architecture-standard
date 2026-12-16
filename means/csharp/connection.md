# connection

## 副作用を Effect で記述し、エントリポイントの EffectRuntime.Run でだけ実行する

副作用を伴う計算は `Effect<TRequirements, TFailure, TValue>` を返し、EffectSystem のコンビネーター（`Map`、`Bind`、クエリ式、`AcquireRelease` など）で合成する。実行は、リクエスト、メッセージ、ジョブを受ける host のエントリポイントの `EffectRuntime.Run` に限り、純粋な計算は Effect で包まない。

- 実現する: [effect-system](../../principles/effects/effect-system.md)、[effects-at-boundaries](../../principles/effects/effects-at-boundaries.md)
- 前提: [effectsystem](./effectsystem.md) を採用する実装単位。
- 判定:
  - エントリポイントの外に `EffectRuntime.Run` の呼び出しがある（EffectSystem のアナライザーが検出する）。
  - 純粋な計算が Effect で包まれている、または副作用を伴う計算が `Task` を直接返して生成時に動き出す。
  - 第二の Effect 型や Result 型、ライブラリの振る舞いを模倣した自作のランタイムがある。

## 想定内の失敗は閉じた型の Failed か Result で返し、キャンセルは OperationCanceledException のまま通す

想定内の失敗は、閉じた `sealed` レコードの階層を `TFailure` にして、Effect では `Failed` で、純粋な計算では TypeModeling の `Result<TValue, TFailure>` で返し、例外をスローしない。外部依存の失敗は adapter が値の出所で仕分け、回復できるものだけを `TFailure` にする。欠陥は例外のままスローさせる。キャンセルは `OperationCanceledException` のまま伝え、`TFailure` にも `Result` の失敗にも変換しない。EffectSystem ではランタイムがそれを `Canceled` の終了にし、Effect を使わない単位では例外のまま呼び出し元へ届く。

- 実現する: [typed-expected-failures](../../principles/failures/typed-expected-failures.md)、[failure-defect-cancellation](../../principles/failures/failure-defect-cancellation.md)、[value-origin-classification](../../principles/failures/value-origin-classification.md)
- 判定:
  - `catch (Exception)` ですべての例外を想定内の失敗にまとめている。
  - `OperationCanceledException` を捕捉して `Failed` か `Result.Failed` に変換している、または `TFailure` にキャンセルの `case` がある。
  - `TFailure` に例外か汎用の文字列の `case` がある。
  - `Result` の `Value` を `case` の型へキャストして取り出している、または `default` の `Result` を作っている（TYPMOD016 と TYPMOD015 が検出する）。

### 例

```csharp
try { return Result.Succeeded(Place(cart)); }
catch (Exception exception) { return Result.Failed(OrderError.From(exception)); }
```

```csharp
if (Price(cart).IsFailed(out var failed, out var price))
{
    return failed;
}
return Result.Succeeded(new Order(cart, price));
```

前者は欠陥とキャンセルまで `OrderError` にする。後者は想定内の失敗だけを型で返す。

## 型で表せない前提はスローヘルパーと UnreachableException で確かめ、Debug.Assert だけに頼らない

引数の前提は `ArgumentOutOfRangeException.ThrowIfNegative` などのスローヘルパーで確かめる。状態の前提は、条件を満たさないときに `InvalidOperationException` をスローして確かめる。到達しないはずの分岐では `UnreachableException` をスローする。シークレットを含みうる値は、封じた型（[sealed-secret-type](../../concerns/secrets/sealed-secret-type.md)）のままメッセージに入れ、中身を取り出して入れない。
`Debug.Assert` は `Conditional("DEBUG")` の付いたメソッドで、`DEBUG` を定義しないビルドでは呼び出しごと消える。製品のビルドで前提を守るための確認には使わず、計測でコストが問題になった確認にだけ使う。

- 実現する: [runtime-invariant-checks](../../principles/failures/runtime-invariant-checks.md)
- 判定:
  - 製品のコードで前提の確認が `Debug.Assert` だけで、計測の根拠が無い。
  - 到達しないはずの `switch` のアームか分岐が、`UnreachableException` をスローせずに既定の値を返すか何もせずに続けている。
  - 例外のメッセージに、封じた型から取り出したシークレットの値を入れている。

## 依存はコンストラクターか能力のインターフェースで受け、プロジェクトの中で一つの形に揃える

コンポーネントは依存をコンストラクターの引数で受けるか、EffectSystem を採用する単位では `IEffectRequirements` を継承した能力のインターフェース（`IRequireClock` など）をジェネリック制約で要求する。一つのプロジェクトの use-case はどちらかに揃え、能力のインターフェースでは計算ごとに必要な能力だけを要求する。テストでは同じ能力や port を固定値かインメモリの実装で満たす。

- 実現する: [composition-root](../../principles/modularity/composition-root.md)、[effect-system](../../principles/effects/effect-system.md)
- 判定:
  - 同じプロジェクトの use-case に、二つの形が理由なく混在している。
  - すべての能力を持つ一つの環境型を、すべての計算が要求している。
  - `Provide` で `NoRequirements` へ畳んだ後に、時刻、乱数、ID、I/O を直接呼んでいる。
  - 能力の実装と adapter の外で `DateTimeOffset.UtcNow` などの副作用を直接起こす API を呼んでいる（EffectSystem のアナライザーが検出する）。

## 配線は Program.cs と構築 API に置き、処理の本体で IServiceProvider から依存を取得しない

コンポジションルートの `Program.cs` は、各コンテキストの構築 API を呼んで設定と技術的な依存（DB の接続や HTTP クライアントなど）を渡し、要件（`TRequirements`）の値を組み立てる。`IServiceProvider` を受け取ってよいのは DI の登録ファクトリだけで、その本体は配線だけを行い、プロバイダーを保存しない。

- 実現する: [composition-root](../../principles/modularity/composition-root.md)
- 前提: DI のコンテナで依存を組み立てる実装単位。
- 判定:
  - ミドルウェア、エンドポイント、adapter、業務処理の本体が `IServiceProvider.GetService` や `HttpContext.RequestServices` で依存を取得している。
  - 登録ファクトリが業務判断を含む、またはプロバイダーを保存するか注入先へ渡している。
  - スコープ付きの依存がルートプロバイダーから解決されているか、シングルトンに保持されている。

## Npgsql の型は infrastructure のスコープの実装に閉じ、use-case が AcquireRelease でスコープを開いてコミットする

application がスコープの port を宣言し、infrastructure が `NpgsqlConnection` と `NpgsqlTransaction` を内部に保持する型で実装する。use-case は `AcquireRelease` の取得（acquire）でスコープを開き、使用（use）の中で読み取り、判断、書き込み、`Commit` を行い、解放（release）でスコープの `DisposeAsync` を呼ぶ。Effect を使わない単位では、use-case の非同期メソッドが `await using` のスコープの中で同じ順序に従う。ストアはスコープの接続とトランザクションの中で書き込み、トランザクションの開始、コミット、ロールバックを呼ばない。

- 実現する: [application-owned-transactions](../../concerns/consistency/application-owned-transactions.md)
- 前提: Npgsql で書き込む実装単位。
- 判定:
  - application、domain、composition の型やシグネチャに `NpgsqlConnection`、`NpgsqlTransaction`、`PostgresException` が現れる。
  - ストアや composition がトランザクションを開始するかコミットする、または `AcquireRelease` の取得や解放が `Commit` を呼ぶ。
  - 業務の失敗に `PostgresException` や `Exception.Message` を載せている。

## CommitAsync の失敗は、PostgresException であることだけで未コミットにしない

コミットしなかったスコープは `NpgsqlTransaction.DisposeAsync` にロールバックさせる。

- 実現する: [commit-outcome](../../concerns/consistency/commit-outcome.md)
- 前提: Npgsql でトランザクションをコミットする書き込み。
- 判定:
  - `PostgresException` や通信の例外であることだけから、未コミットと判断している。
  - コミットした後の `DisposeAsync` の失敗で、コミット済みの結果を失敗に置き換えている。

## 競合は名前を付けた制約の違反と、条件付き UPDATE の影響行数 0 だけで返す

競合として扱う一意制約と主キーには名前を付ける。`PostgresException.SqlState` が `PostgresErrorCodes.UniqueViolation` で、かつ `ConstraintName` がその名前と一致するときだけ、競合の失敗に変換する。バージョンを比べる条件付き `UPDATE` では、Dapper の `ExecuteAsync` が返す影響行数が 0 のとき競合に変換する。

- 実現する: [concurrent-write-conflicts](../../concerns/consistency/concurrent-write-conflicts.md)
- 前提: 一意制約やバージョンの比較で、同時更新による競合を検出する書き込み。
- 判定:
  - `UniqueViolation` であることだけで競合と判定している。
  - 条件付き `UPDATE` の影響行数を見ずに成功としている。

## 重複の判定は、意図のキーに一意制約を付けた挿入の影響行数で行う

再実行で同じ意図が届く書き込みでは、意図のキーの列に一意制約を持つテーブルへ、Dapper の `ExecuteAsync` で `INSERT ... ON CONFLICT DO NOTHING` を送る。影響行数が 1 のときだけ処理を続け、0 なら既存の結果を返す。挿入は業務の書き込みと同じスコープのトランザクションで行う。

- 実現する: [idempotent-operations](../../concerns/idempotency/idempotent-operations.md)
- 判定:
  - 記録を `SELECT` で確認してから `INSERT` するという二つの操作で重複を判定している。
  - Wolverine が付けるエンベロープの識別子や、キューのジョブの識別子を、意図のキーにしている。

## 消費の重複は、業務の結果と同じトランザクションに書く処理済みの記録で見分ける

元から冪等でないハンドラーは、契約の範囲とイベントの識別子を一意キーにした処理済みの記録を、業務の結果と同じ Npgsql のトランザクションで、意図のキーと同じ `ON CONFLICT DO NOTHING` の挿入で書き、挿入できた場合だけ結果を書く。Wolverine のインボックスがエンベロープの識別子で行う重複の排除は、この記録の代わりにしない。

- 実現する: [durable-inbox](../../concerns/idempotency/durable-inbox.md)
- 前提: 処理が元から冪等でない消費。
- 判定: 処理済みの記録が無く、Wolverine のエンベロープの識別子による重複の排除だけに頼っている。

## 業務の更新に伴う送信は、use-case が開いたトランザクションに Wolverine のアウトボックスを参加させて積む

ハンドラーの中で業務の更新を行わず、ハンドラーは application の use-case を呼ぶ。

- 実現する: [transactional-outbox](../../concerns/messaging/transactional-outbox.md)
- 前提: C# の実装単位が Wolverine でメッセージを送り、業務の状態が同じ PostgreSQL にある場合。
- 判定:
  - 業務の更新をコミットした後か前に、トランザクションの外で `IMessageBus` からメッセージを送っている。
  - ハンドラーの中で業務の更新とトランザクションの制御を行っている。

## テナントは問い合わせの引数として受け、すべての SQL の条件と一意制約に含める

`テナント: 複数` のシステムでは、ストアの操作が検証済みの `TenantId` を引数に取り、Dapper に渡す SQL の `WHERE` と、一意制約、キャッシュのキーに含める。ストアが要求の文脈からテナントを探して取得しない。

- 実現する: [tenant-isolation](../../concerns/tenancy/tenant-isolation.md)
- 判定:
  - テナントの列を持つテーブルに対して、テナントの条件がない `SELECT`、`UPDATE`、`DELETE` がある。
  - ストアが `HttpContext` や静的な状態からテナントを読んでいる。

## SQL の値を Dapper のパラメーターで渡す

- 実現する: [structured-interpreter-input](../../concerns/untrusted-input/structured-interpreter-input.md)
- 前提: Dapper や Npgsql で値を含む SQL を実行する箇所。
- 判定: SQL の文字列に `$"..."` の補間や `+` の連結で値が入っている。

### 例

```csharp
var user = connection.QueryFirstOrDefault<UserRecord>($"SELECT * FROM users WHERE email = '{email}'");
```

```csharp
var user = connection.QueryFirstOrDefault<UserRecord>(
    "SELECT * FROM users WHERE email = @Email", new { Email = email });
```

## SQL と `Record` の型と null 許容の対応を、データベースを起動しない照合テストで確かめる

スキーマ、SQL、パラメーターの型、`Record` の DTO を突き合わせ、プレースホルダーとパラメーターのメンバーの名前、列の型と null 許容の対応を見る。

- 実現する: [parse-at-boundary](../../principles/types/parse-at-boundary.md)
- 前提: Dapper で手書きの SQL を実行する実装単位。
- 判定:
  - SQL と `Record` の対応を照合するテストが無く、[DapperAOT](./dapper-aot.md) の診断だけがある。
  - null 許容の列を null 非許容のプロパティで受けている。

## `unsafe` と P/Invoke は一つの相互運用のプロジェクトに閉じ、SafeHandle と範囲を検証する安全な API の裏に置く

`unsafe` とネイティブライブラリの呼び出しは、`AllowUnsafeBlocks` を有効にした一つの相互運用のプロジェクト（か infrastructure の一つのファイル）に閉じる。宣言は `LibraryImport` で書き、ネイティブのリソースは `SafeHandle` の派生で保持し、バッファは `Span<T>` と長さを受けて範囲を確かめてから渡す。

- 実現する: [memory-safety-boundary](../../principles/modularity/memory-safety-boundary.md)
- 判定:
  - `AllowUnsafeBlocks` が相互運用の外のプロジェクトで有効になっている、または `unsafe` か `DllImport`、`LibraryImport` が業務のコードに散っている。
  - ネイティブのリソースを `IntPtr` や `nint` のまま公開 API で受け渡し、`SafeHandle` で寿命を管理していない。
  - ネイティブコードから呼ばれるコールバックか `UnmanagedCallersOnly` の関数が、例外を捕まえずに外へ出しうる。
