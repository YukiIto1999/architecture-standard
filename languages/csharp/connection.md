# connection

副作用、依存の渡し方、データアクセスを C# の機構で実現する。上位は [effects](../../norms/effects/README.md)、[modularity](../../norms/modularity/README.md)、[consistency](../../norms/consistency/README.md) の規範で、ここには C# での形、利用側が守る [EffectSystem](./effectsystem.md) の使い方、そこで規範が破れる兆候だけを書く。PostgreSQL での実現（鍵、時刻の列、冪等の記録の列）は [postgresql](../../tools/platforms/postgresql.md) が持つ。

## 副作用を Effect で記述し、実行境界の EffectRuntime.Run でだけ実行する

副作用を伴う計算は `Effect<TRequirements, TFailure, TValue>` を返し、EffectSystem の combinator（`Map`、`Bind`、query 式、`AcquireRelease` など）で合成する。実行は実行境界（request、メッセージ、job を受ける host の入口）の `EffectRuntime.Run` に限り、純粋な計算は Effect で包まない。

- 実現する: [effect-system](../../norms/effects/effect-system.md)、[effects-at-boundaries](../../norms/effects/effects-at-boundaries.md)
- 前提: [effectsystem](./effectsystem.md) を採る実装単位。
- 判定:
  - 実行境界の外に `EffectRuntime.Run` の呼び出しがある（EffectSystem の analyzer が検出する）。
  - 純粋な計算が Effect で包まれている、または副作用を伴う計算が `Task` を直接返して生成時に動き出す。
  - 第二の Effect 型や Result 型、ライブラリの振る舞いを写した自作の runtime がある。

## 想定内の失敗は閉じた型の Failed か Result で返し、取り消しは OperationCanceledException のまま通す

想定内の失敗は閉じた sealed record の階層を `TFailure` にして Effect の `Failed` で、純粋な計算では TypeModeling の `Result<TValue, TFailure>` で返し、throw しない。外部依存の失敗は adapter が値の出所で仕分け、回復できるものだけを `TFailure` にする。欠陥は例外のまま送出させる。取り消しは `OperationCanceledException` のまま伝え、`TFailure` にも `Result` の失敗にも写さない。EffectSystem では runtime がそれを `Canceled` の終了にし、Effect を使わない単位では例外のまま呼び出し元へ届く。

- 実現する: [typed-expected-failures](../../norms/failures/typed-expected-failures.md)、[failure-defect-cancellation](../../norms/failures/failure-defect-cancellation.md)、[value-origin-classification](../../norms/failures/value-origin-classification.md)
- 判定:
  - `catch (Exception)` ですべての例外を想定内の失敗へ畳んでいる。
  - `OperationCanceledException` を捕まえて `Failed` か `Result.Failed` に写している、または `TFailure` に取り消しの case がある。
  - `TFailure` に例外か汎用の文字列の case がある。
  - `Result` の `Value` を case の型へ cast して取り出している、または `default` の `Result` を作っている（TYPMOD016 と TYPMOD015 が検出する）。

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

前者は欠陥と取り消しまで `OrderError` にする。後者は想定内の失敗だけを型で返す。

## 型で表せない前提は throw helper と UnreachableException で確かめ、Debug.Assert だけに頼らない

型で表せない前提は、依る地点で確かめる。引数の前提は `ArgumentOutOfRangeException.ThrowIfNegative` などの throw helper で、状態の前提は条件を満たさないときの `InvalidOperationException` の送出で確かめ、到達しないはずの分岐は `UnreachableException` を送出する。例外の文には、破れた条件と実際の値を入れる。secret を持ちうる値は、封じた型（[sealed-secret-type](../../norms/secrets/sealed-secret-type.md)）のまま文に入れ、中身を取り出して入れない。
`Debug.Assert` は `Conditional("DEBUG")` の付いた method で、`DEBUG` を定義しない build では呼び出しごと消える。製品の版で前提を守る確かめには使わず、計測で費用が問題になった確かめにだけ使う。

- 実現する: [runtime-invariant-checks](../../norms/failures/runtime-invariant-checks.md)
- 判定:
  - 製品のコードの前提の確かめが `Debug.Assert` だけで、計測の根拠が無い。
  - 到達しないはずの分岐が、既定の値を返すか何もせずに続けている。
  - 前提の破れを送出する例外の文に、実際の値が無い。
  - 例外の文に、封じた型から取り出した secret の値を入れている。

## 依存は constructor か能力の interface で受け、プロジェクトの中で一つの形に揃える

構成要素は依存を constructor の引数で受けるか、EffectSystem を採る単位では `IEffectRequirements` を継承した能力の interface（`IRequireClock` など）を generic constraint で要求する。どちらも依存が型に現れる形で、違反ではない。一つのプロジェクトの use-case はどちらかに揃え、能力の interface では計算ごとに要る能力だけを要求する。テストは同じ能力や port を固定値か in-memory の実装で満たす。

- 実現する: [composition-root](../../norms/modularity/composition-root.md)、[effect-system](../../norms/effects/effect-system.md)
- 判定:
  - 同じプロジェクトの use-case に、二つの形が理由なく混在している。
  - すべての能力を持つ一つの環境型を、すべての計算が要求している。
  - `Provide` で `NoRequirements` へ畳んだ後に、時刻、乱数、ID、I/O を直接呼んでいる。
  - 能力の実装と adapter の外で `DateTimeOffset.UtcNow` などの原始効果を呼んでいる（EffectSystem の analyzer が検出する）。

## 配線は Program.cs と構築 API に置き、処理の本体で IServiceProvider から依存を引かない

組立点の `Program.cs` は各コンテキストの構築 API（[publication](./publication.md)）を呼んで設定と技術能力を渡し、requirements を組み立てる。コンテキストの内側の port と adapter の結合は構築 API が行う。`IServiceProvider` を受け取ってよいのは DI の登録 factory だけで、その本体は配線だけを行い、provider を保存しない。

- 実現する: [composition-root](../../norms/modularity/composition-root.md)
- 前提: DI のコンテナで依存を組み立てる実装単位。
- 判定:
  - middleware、endpoint、adapter、業務処理の本体が `IServiceProvider.GetService` や `HttpContext.RequestServices` で依存を引いている。
  - 登録 factory が業務判断を持つ、または provider を保存するか注入先へ渡している。
  - scoped な依存が root provider から解決されているか、singleton に保持されている。

## Npgsql の型は infrastructure のスコープの実装に閉じ、use-case が AcquireRelease でスコープを開いてコミットする

application がスコープの port を宣言し、infrastructure が `NpgsqlConnection` と `NpgsqlTransaction` を内側に持つ型で実装する。use-case は `AcquireRelease` の acquire でスコープを開き、use の中で読み、判断、書き込み、`Commit` を行い、release でスコープの `DisposeAsync` を呼ぶ。Effect を使わない単位では、use-case の非同期メソッドが同じ順序を `await using` のスコープで持つ。store はスコープの connection とトランザクションの中で書き、begin、commit、rollback を呼ばない。

- 実現する: [application-owned-transactions](../../norms/consistency/application-owned-transactions.md)
- 前提: Npgsql で書き込む実装単位。
- 判定:
  - application、domain、composition の型やシグネチャに `NpgsqlConnection`、`NpgsqlTransaction`、`PostgresException` が現れる。
  - store や composition がトランザクションを begin かコミットする、または `AcquireRelease` の acquire や release が `Commit` を呼ぶ。
  - 業務の失敗に `PostgresException` や `Exception.Message` を載せている。

## CommitAsync の失敗は、PostgresException であることだけで未コミットにしない

コミットしなかったスコープは `NpgsqlTransaction.DisposeAsync` に rollback させる。

- 実現する: [commit-outcome](../../norms/consistency/commit-outcome.md)
- 前提: Npgsql でトランザクションをコミットする書き込み。
- 判定:
  - `PostgresException` や通信の例外であることだけから、未コミットと判断している。
  - コミットした後の `DisposeAsync` の失敗で、コミット済みの結果を失敗に置き換えている。

## 競合は名前を付けた制約の違反と、条件付き UPDATE の影響行数 0 だけで返す

競合として扱う一意制約と主キーには名前を付け、`PostgresException.SqlState` が `PostgresErrorCodes.UniqueViolation` で、`ConstraintName` がその名前と一致するときだけ競合の失敗に写す。版を比べる条件付き `UPDATE` は、Dapper の `ExecuteAsync` が返す影響行数の 0 を競合に写す。集約の鍵と版の比較の SQL は [postgresql](../../tools/platforms/postgresql.md) による。

- 実現する: [single-write-path](../../norms/consistency/single-write-path.md)
- 前提: 一意制約や版の比較で同時の更新の競合を検出する書き込み。
- 判定:
  - `UniqueViolation` であることだけで競合と判定している。
  - 条件付き `UPDATE` の影響行数を見ずに成功としている。

## 重複の判定は、意図の鍵への一意制約付きの挿入の影響行数で行う

再実行で同じ意図が届く書き込みは、意図の鍵の列に一意制約を持つ記録へ `INSERT ... ON CONFLICT DO NOTHING` を Dapper の `ExecuteAsync` で送り、影響行数が 1 のときだけ処理を続け、0 なら既にある結果を返す。挿入は業務の書き込みと同じスコープのトランザクションで行う。鍵の範囲の列は [postgresql](../../tools/platforms/postgresql.md) による。

- 実現する: [idempotent-operations](../../norms/idempotency/idempotent-operations.md)
- 判定:
  - 記録を `SELECT` で確かめてから `INSERT` する二つの操作で重複を見分けている。
  - Wolverine が付ける envelope の識別子や、queue の job の識別子を、意図の鍵にしている。

## tenant は問い合わせの引数として受け、すべての SQL の条件と一意制約に含める

`tenant: 複数` の系では、store の操作が検証済みの `TenantId` を引数に取り、Dapper に渡す SQL の `WHERE` と、一意制約、cache の鍵に含める。store が要求の文脈から tenant を探して取得しない。

- 実現する: [tenant-isolation](../../norms/tenancy/tenant-isolation.md)
- 判定:
  - tenant の条件を持たない `SELECT`、`UPDATE`、`DELETE` が、tenant を持つ関係に対してある。
  - store が `HttpContext` や static の文脈から tenant を読んでいる。

## SQL の値を Dapper の parameter で渡す

- 実現する: [structured-interpreter-input](../../norms/security/structured-interpreter-input.md)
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

## SQL と Record の型と nullable の対応を、データベースを起動しない照合テストで確かめる

スキーマ、SQL、parameter の型、`Record` の DTO を突き合わせ、placeholder と parameter member の名前、列の型と nullable の対応を見る。

- 実現する: [parse-at-boundary](../../norms/types/parse-at-boundary.md)
- 前提: Dapper で手書きの SQL を実行する実装単位。
- 判定:
  - [DapperAOT](./dapper-aot.md) の診断だけで対応を検証済みとしている。
  - nullable な列を非 nullable の property で受けている。

## unsafe と P/Invoke は一つの interop のプロジェクトに閉じ、SafeHandle と範囲を検証する安全な API の裏に置く

`unsafe` と native のライブラリの呼び出しは、`AllowUnsafeBlocks` を有効にした一つの interop のプロジェクト（か infrastructure の一つのファイル）に閉じる。宣言は `LibraryImport` で書き、native の資源は `SafeHandle` の派生で持ち、buffer は `Span<T>` と長さを受けて範囲を確かめてから渡す。外へは、どんな入力でも前提を守る安全な API だけを公開する。native から呼ばれる callback は本体で例外をすべて捕まえ、エラーの符号に変える。

- 実現する: [memory-safety-boundary](../../norms/security/memory-safety-boundary.md)
- 判定:
  - `AllowUnsafeBlocks` が interop の外のプロジェクトで有効になっている、または `unsafe` か `DllImport`、`LibraryImport` が業務のコードに散っている。
  - native の資源を `IntPtr` や `nint` のまま公開面で受け渡し、`SafeHandle` で寿命を持たせていない。
  - 公開する API が、pointer、長さ、寿命の前提を呼び出し側に守らせている。
  - native から呼ばれる callback か `UnmanagedCallersOnly` の関数が、例外を捕まえずに外へ出しうる。
