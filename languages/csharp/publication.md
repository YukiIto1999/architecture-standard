# publication

可視性と、server、worker、埋め込みの host を C# の機構で実現する。公開面と依存の向きは [structure/core](../../structure/core/layout.md)、surface ごとの配置は [structure/surfaces](../../structure/surfaces/) が持つ。ここには ASP.NET Core、Wolverine、Native AOT での形と、そこで規範が破れる兆候だけを書く。CLI と extension の接続は [consoleappframework](./consoleappframework.md) と [streamjsonrpc](./streamjsonrpc.md) の採用で足りる。

## コンテキストを一つの assembly にし、構築 API だけを public にして port と adapter を内側で結ぶ

C# でのコンテキストの可視性の単位は assembly で、既定は一つのコンテキストを一つの assembly にする。`public` にするのは利用側への公開面と、組み立てのための公開面であるコンテキストの構築 API だけにする。構築 API は最も外側の層に置き、port と adapter の結合を assembly の内側で行うので、port の署名が domain の型を運んでも `public` にしなくてよい（[structure/core](../../structure/core/layout.md) の公開面の節）。port、adapter、domain、infrastructure は `internal`、一つのファイルに閉じる型は `file` にする。`InternalsVisibleTo` は同じコンテキストのテストの assembly にだけ向ける。

- 実現する: [information-hiding](../../norms/modularity/information-hiding.md)
- 前提: コンテキストを持つ実装単位の assembly。
- 判定:
  - 公開面に無い型やメンバ（port、adapter、domain の型）が `public` である。CS0050 か CS0051 を解くために domain や port を `public` にしているものを含む。
  - composition がコンテキストの構築 API を経ずに adapter を生成している。
  - `InternalsVisibleTo` が別のコンテキストや composition の assembly に向いている。

## 配る package は、前の公開版を baseline にした package validation と、診断の識別子の release tracking を pack で通す

NuGet で他者へ配るライブラリは、`EnablePackageValidation` を `true` にし、`PackageValidationBaselineVersion` に前の公開版を置いて、`dotnet pack` の中で前の公開版との公開 API の差を検査する。検査は版の番号を見ずに互換を壊す差をエラーにするので、版の番号との照合は抑止の扱いで行う。
意図した破壊は大きな版を上げ、`dotnet pack /p:GenerateCompatibilitySuppressionFile=true` で生成した `CompatibilitySuppressions.xml` を同じ変更に入れて review に出す。公開の後は抑止を消し、baseline を公開した版へ進める。package にしない assembly を配るときは assembly validation を使う。
初めて公開する package には前の公開版が無いので、baseline との比較は非適用にし、`PackageValidationBaselineVersion` を置かない（未公開の版を baseline にしない）。初回の公開版を、次の版の baseline にする。analyzer の release tracking は比較でなく記録なので、初回から二つのファイルを置き、初回の公開で Unshipped の項目を Shipped の最初の版の節へ移す。
自作の analyzer を配る package では、診断の識別子も利用側が抑止や重大度の設定で引く公開面になる。package validation は識別子を見ないので、[Microsoft.CodeAnalysis.Analyzers](./microsoft-codeanalysis-analyzers.md) の release tracking で識別子の追加、削除、変更を版ごとに記録する。
Unshipped の項目は、公開する版の commit で Shipped のその版の節へ移し、その commit に tag を付けるのを既定にする。tag の Unshipped が空になり、tag の Shipped だけでその版までに公開した識別子が分かる。公開の後に移した tag では、その版で公開した識別子が tag の Unshipped に残るので、tag の Shipped と Unshipped の両方を比較元にする。
release tracking は記録の漏れを止めるだけで、版の番号とは照合しない。そこで二回目以降の公開の前に、前の公開版の tag と比べて次の四つを照合する。tag の後に足した記録とは、今の `AnalyzerReleases.Shipped.md` と `AnalyzerReleases.Unshipped.md` の項目のうち、tag のどちらのファイルにも無いものを言う。公開する版の commit で Unshipped を移す既定では、その版の記録は Unshipped でなく Shipped の新しい版の節にある。
- tag の `AnalyzerReleases.Shipped.md` と今の同じファイルを比べ、既存の版の節が変わっていないこと（追記だけであること）。
- tag までに公開した識別子（上の比較元の項目）のそれぞれに、今の `AnalyzerReleases.Shipped.md` か `AnalyzerReleases.Unshipped.md` の項目があること（消すなら、tag の後に足した記録の `### Removed Rules` に）。識別子を宣言と記録から一緒に消すと、記録の漏れの検査はその削除を拾わない。
- tag の後に足した記録に `### Removed Rules` か `### Changed Rules`（分類、既定の重大度、既定の有効の変更）の項目があれば、上げる版が大きな版であること。利用側の抑止と重大度の設定が効かなくなるか、ビルドの結果が変わるからである。Unshipped だけを見ると、Unshipped を移した公開の commit では何も見つからない。
- 識別子と属性を保ったまま、診断を出す条件（何を報告するか）を変える変更は release tracking に記録されない。既存の識別子のテストで期待する診断の位置と数が変わった差分を review で意味の変更として扱い、報告を増やすか減らす変更は大きな版にするか、新しい識別子に分けて旧い識別子を削除の手順に載せる。

- 実現する: [check-contract-changes](../../norms/compatibility/check-contract-changes.md)
- 前提: 他者へ NuGet で配るライブラリと analyzer。同じ solution の中だけで参照する assembly は非適用。
- 判定:
  - 二回目以降の公開で、配る package の project に `EnablePackageValidation` か baseline の版が無い。
  - baseline に、公開していない版を置いている。
  - `CompatibilitySuppressions.xml` が、大きな版を上げない変更の破壊の差を抑止している。
  - 公開の後も、公開済みの破壊の抑止と古い baseline が残っている。
  - 配る analyzer の project に `AnalyzerReleases.Shipped.md` と `AnalyzerReleases.Unshipped.md` が無いか、公開した識別子を小さな版で削除するか意味を変えている。
  - 前の公開版の tag と比べて、`AnalyzerReleases.Shipped.md` の既存の版の節が書き換わっている。
  - 前の公開版の tag の `AnalyzerReleases.Unshipped.md` に項目が残るのに、tag の Shipped だけを比較元にしている。
  - 前の公開版の tag までに公開した識別子が、今の `AnalyzerReleases.Shipped.md` にも `AnalyzerReleases.Unshipped.md` にも無い。
  - 前の公開版の tag の後に足した記録（今の `AnalyzerReleases.Shipped.md` の新しい版の節を含む）に `Removed Rules` か `Changed Rules` の項目があるのに、大きな版を上げずに公開している。
  - 既存の識別子のテストの期待する診断が変わった差分を、版を上げる判断の対象にしていない。

## 認証を認可の前に置き、宣言のない endpoint を FallbackPolicy で拒否する

middleware は `UseAuthentication`、`UseAuthorization` の順に積み、各 endpoint に `RequireAuthorization()` か `AllowAnonymous` を宣言し、`AuthorizationOptions.FallbackPolicy` に拒否の policy を置く。操作と対象の認可は、endpoint が呼ぶ [contracts/adapters](../../structure/contracts/adapters.md) の保護された入口が適用する。

- 実現する: [evaluate-at-entry](../../norms/authorization/evaluate-at-entry.md)、[default-deny](../../norms/authorization/default-deny.md)
- 前提: ASP.NET Core で HTTP の endpoint を公開する server と BFF。
- 判定:
  - `FallbackPolicy` が設定されていない。
  - `UseAuthorization` が `UseAuthentication` より前にある。
  - endpoint の `RequireAuthorization()` だけで、対象の単位の認可を満たしたとしている。handler が自分で認可を呼んだり許可の結果を引数で受けたりしている。

### 例

```csharp
builder.Services.AddAuthorization(options =>
    options.FallbackPolicy = new AuthorizationPolicyBuilder().RequireAssertion(_ => false).Build());
app.UseAuthentication();
app.UseAuthorization();
app.MapGet("/health", () => Results.Ok()).AllowAnonymous();
```

## 認証の middleware が ClaimsPrincipal から業務の識別子を一度だけ作り、route は識別子だけを adapter へ渡す

認証の middleware が検証済みの `ClaimsPrincipal` から認証主体を一度だけ特定し、業務の識別子へ写して request スコープに置く。route は DI で注入された識別子と検証済みの入力を adapter の保護された入口へ渡す。要求ごとの依存は、`IMiddleware` を実装して scoped に登録するか、規約ベースの middleware の `InvokeAsync` の引数で受ける。

- 実現する: [credential-to-subject](../../norms/authentication/credential-to-subject.md)、[subject-as-business-input](../../norms/authentication/subject-as-business-input.md)
- 前提: 認証を持つ ASP.NET Core の server と BFF。
- 判定:
  - core の公開 API や業務の型に `ClaimsPrincipal`、token、claim がある。
  - route が `ClaimsPrincipal` を受け取る、または認証主体を自分で組み立て直している。
  - 規約ベースの middleware が、scoped な依存を constructor で受けている。

## BFF は SessionStore の ITicketStore に token を置き、cookie にはセッションの識別子だけを載せる

セッションは cookie 認証、OIDC は標準の handler でコードと PKCE により終端する。利用者の代理で API を呼ぶ BFF は、`CookieAuthenticationOptions.SessionStore` に Valkey を使う `ITicketStore` を差して token をサーバー側に保持し、更新を [Duende.AccessTokenManagement](./duende-access-token-management.md) に任せる。代理で API を呼ばない BFF は `SaveTokens` を有効にしない。cookie は名前を `__Host-` で始め、`HttpOnly`、`SecurePolicy = Always`、`SameSite = Strict` を既定にし、外部のサイトからの遷移が要るときだけ `Lax` にする。BFF の配置は [structure/surfaces/server](../../structure/surfaces/server/layout.md) が扱う。

- 実現する: [browser-session](../../norms/authentication/browser-session.md)、[oidc-client](../../norms/authentication/oidc-client.md)
- 前提: ブラウザの利用者を OIDC で認証する BFF。
- 判定:
  - `SaveTokens` を有効にしたまま `SessionStore` を差していない。
  - cookie の名前が既定の `.AspNetCore.Cookies` のままか、`HttpOnly`、`SecurePolicy`、`SameSite`、`Path` が browser-session の属性を満たしていない。
  - CSRF の期待値を cookie に置く方式（ASP.NET Core の Antiforgery の既定）を、セッションに結び付けた token とヘッダーの照合の代わりにしている。

## 影響の大きい操作は、auth_time を見る認可の policy で守り、古ければ MaxAge か Prompt で再認証させる

- 実現する: [reconfirm-high-impact-operations](../../norms/authentication/reconfirm-high-impact-operations.md)
- 前提: OIDC で認証する ASP.NET Core の server と BFF。
- 判定: 確かめ直す操作の endpoint に、`auth_time` を見る policy が無い。

## 外へ返すエラーは生成した接続と UseExceptionHandler で problem+json にし、例外の内容を載せない

- 実現する: [public-error-shape](../../norms/apis/public-error-shape.md)
- 前提: 信頼境界の外へ HTTP の API を公開する server と BFF。
- 判定:
  - 本番の構成で developer exception page が有効である、または `ProblemDetails.Detail` に `Exception.Message` を入れている。
  - 内部の例外やエラーの型が、写像を通らずにそのまま応答へ直列化されている。

## Wolverine の受信は durable な inbox にコミットしてから受領を返し、decode と検証を handler の業務処理より前に置く

上流の再配送に頼れない受信は、Wolverine の durable inbox（PostgreSQL のメッセージ store、listener の `UseDurableInbox()`）にコミットしてから受領を返す。拒否したメッセージは既定値で補わず、行き止まりへ送る。

- 実現する: [durable-receipt](../../norms/messaging/durable-receipt.md)、[dead-letter-exit](../../norms/messaging/dead-letter-exit.md)、[parse-at-boundary](../../norms/types/parse-at-boundary.md)
- 前提: C# の worker が Wolverine で上流から受信する場合。
- 判定:
  - メッセージ store だけを登録し、受領を返す listener か local queue を durable にしていない。
  - 受信した payload の decode と検証が handler の業務処理の中にある、または不正なメッセージに既定値を補って処理している。

## 予約と内部の仕事を積む local queue は durable にし、旧版の有無は store の中身で確かめる

設定は queue ごとの `UseDurableInbox()` か、すべてに効く `Policies.UseDurableLocalQueues()` である。

- 実現する: [crash-tolerance](../../norms/lifecycle/crash-tolerance.md)、[event-contract-versioning](../../norms/compatibility/event-contract-versioning.md)
- 前提: C# の worker が Wolverine の local queue に予約か内部の仕事を積む場合。
- 判定:
  - 予約か内部の仕事を積む local queue が in-memory のままである。
  - queue が空に見えることを、予約や再投入の経路に旧版のメッセージが残らない根拠にしている。予約したメッセージは実行時刻まで store に残る。

## 消費の重複は、業務の結果と同じトランザクションに書く処理済みの記録で見分ける

元から冪等でない handler は、契約の範囲と event の識別子を一意にした処理済みの記録を、業務の結果と同じ Npgsql のトランザクションで挿入し、挿入できた場合だけ結果を書く（[connection](./connection.md) の重複の判定）。Wolverine の inbox が envelope の識別子で行う重複の排除は、この記録の代わりにしない。

- 実現する: [durable-inbox](../../norms/idempotency/durable-inbox.md)
- 前提: 処理が元から冪等でない消費。
- 判定: 処理済みの記録が無く、Wolverine の envelope の識別子による重複の排除だけに頼っている。

## 業務の更新に伴う送信は、use-case が開いたトランザクションに Wolverine の outbox を参加させて積む

handler の中で業務の更新を行わず、handler は application の use-case を呼ぶ。

- 実現する: [transactional-outbox](../../norms/messaging/transactional-outbox.md)
- 前提: C# の実装単位が Wolverine でメッセージを送り、業務の状態が同じ PostgreSQL にある場合。
- 判定:
  - 業務の更新をコミットした後か前に、トランザクションの外で `IMessageBus` からメッセージを送っている。
  - handler の中で業務の更新とトランザクションの制御を行っている。

## mobile へ埋め込む core は Native AOT の共有ライブラリにし、blittable な C ABI だけを公開する

core と契約の adapter を Native AOT の共有ライブラリとして publish し、公開する assembly に `UnmanagedCallersOnly` と `EntryPoint` を持つ export を置く。export は protocol の binding から生成した C ABI に従い、blittable な型で buffer の pointer と長さ、要求の識別子と完了通知を受け渡す。

- 実現する: [memory-safety-boundary](../../norms/security/memory-safety-boundary.md)、[information-hiding](../../norms/modularity/information-hiding.md)、[failure-defect-cancellation](../../norms/failures/failure-defect-cancellation.md)、[resource-release](../../norms/concurrency/resource-release.md)
- 前提: mobile の shell に C# の core を同梱する場合。
- 判定:
  - 管理された object、業務の DTO、`Task`、`CancellationToken` が ABI の署名に出ている。
  - `UnmanagedCallersOnly` の export の本体が例外をすべて捕まえておらず、管理例外が native の呼び出し元へ出うる。または完了が失敗、欠陥、取り消しを区別していない。
  - buffer を確保と異なる allocator で解放している、または完了前の要求が使う資源を解放している。

## host が求めない Native AOT と trimming は、起動と大きさの計測と依存の互換を確かめてから、出荷する設定の解析と合わせて採る

mobile の埋め込みのように host が Native AOT を求める場合と別に、server、worker、CLI の起動の時間、メモリ、成果物の大きさのために Native AOT（`PublishAot`）か trimming（`PublishTrimmed`）を選ぶのは最適化であり、既定の JIT の publish で計測した値が目標を満たさないと示した後に限る（[optimize-after-measurement](../../norms/scope/optimize-after-measurement.md)）。
採る前に、依存（ASP.NET Core の使う機能、直列化、DI、Wolverine などの reflection を使う機構）が AOT と trimming に対応しているかを、出荷する設定で publish して確かめる。採ったら、出荷する設定の project に `PublishAot` か `PublishTrimmed` を置き、publish の trim と AOT の警告（IL2xxx、IL3xxx）を [inspection](./inspection.md) と同じくエラーにする。警告を抑止して publish した成果物は、実行時に reflection の対象が消えて失敗しうる。採った後も同じ条件で計測し、改善を確かめられなければ外す。

- 実現する: [optimize-after-measurement](../../norms/scope/optimize-after-measurement.md)
- 前提: host が Native AOT を求めない server、worker、CLI。
- 判定:
  - 計測の根拠なく、`PublishAot` か `PublishTrimmed` を置いている。
  - `PublishAot` か `PublishTrimmed` を置いた project で、trim と AOT の警告をエラーにしていないか、理由なく抑止している。
  - 開発の設定でだけ AOT の解析を通し、出荷する設定の publish で確かめていない。
