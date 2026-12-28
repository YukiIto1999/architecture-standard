# publication

## コンテキストを一つのアセンブリにし、構築 API だけを `public` にして port と adapter を内側で結ぶ

C# でのコンテキストの可視性の単位はアセンブリで、一つのコンテキストを一つのアセンブリにする。`public` にするのは、呼び出し側への公開 API と、組み立てのための公開 API であるコンテキストの構築 API だけにする。構築 API は最も外側の層に置き、port と adapter の結合をアセンブリの内側で行うので、port のシグネチャが domain の型を含んでも `public` にしなくてよい。port、adapter、domain、infrastructure は `internal`、一つのファイルに閉じる型は `file` にする。`InternalsVisibleTo` は同じコンテキストのテストのアセンブリにだけ向ける。

- 実現する: [information-hiding](../../principles/modularity/information-hiding.md)
- 前提: コンテキストを持つ実装単位のアセンブリ。
- 判定:
  - 公開 API に無い型やメンバー（port、adapter、domain の型）が `public` である。CS0050 か CS0051 を解くために domain や port を `public` にしているものを含む。
  - `InternalsVisibleTo` が別のコンテキストや composition のアセンブリに向いている。

## 配布するパッケージは、前回公開したバージョンをベースラインにしたパッケージの検証と、診断 ID のリリース追跡を `dotnet pack` で通す

NuGet で他者へ配布するライブラリは、`EnablePackageValidation` を `true` にし、`PackageValidationBaselineVersion` に前回公開したバージョンを指定して、`dotnet pack` の中で前回公開したバージョンとの公開 API の差分を検査する。この検査はバージョン番号を見ずに互換性を壊す差分をエラーにするので、バージョン番号との照合は抑制の扱いで行う。
意図した破壊的変更ではメジャーバージョンを上げ、`dotnet pack /p:GenerateCompatibilitySuppressionFile=true` で生成した `CompatibilitySuppressions.xml` を同じ変更に含める。この抑制は、照合が互換性を壊す差を通す設定に当たる。公開の後は抑制を削除し、ベースラインを公開したバージョンへ進める。パッケージにしないアセンブリを配布するときはアセンブリの検証を使う。
初めて公開するパッケージには前回公開したバージョンが無いので、ベースラインとの比較は非適用にし、`PackageValidationBaselineVersion` を指定しない（未公開のバージョンをベースラインにしない）。初回に公開したバージョンを、次のバージョンのベースラインにする。アナライザーのリリース追跡は比較でなく記録なので、初回から二つのファイルを置き、初回の公開で Unshipped の項目を Shipped の最初のバージョンの節へ移す。
自作のアナライザーを配布するパッケージでは、利用者が抑制や重大度の設定で参照する診断 ID も公開 API になる。パッケージの検証は診断 ID を見ないので、[Microsoft.CodeAnalysis.Analyzers](./microsoft-codeanalysis-analyzers.md) のリリース追跡で診断 ID の追加、削除、変更をバージョンごとに記録する。
Unshipped の項目は、公開するバージョンのコミットで Shipped のそのバージョンの節へ移し、そのコミットにタグを付ける。こうするとタグ時点の Unshipped は空になり、タグ時点の Shipped だけでそのバージョンまでに公開した診断 ID が分かる。公開の後に項目を移した場合は、そのバージョンで公開した診断 ID がタグ時点の Unshipped に残るので、タグ時点の Shipped と Unshipped の両方を比較元にする。
リリース追跡は記録の漏れを防ぐだけで、バージョン番号とは照合しない。そこで二回目以降の公開の前に、前回公開したバージョンのタグと比べて次の四つを照合する。「タグの後に追加した記録」とは、現在の `AnalyzerReleases.Shipped.md` と `AnalyzerReleases.Unshipped.md` の項目のうち、タグ時点のどちらのファイルにも無いものを指す。公開するバージョンのコミットで Unshipped を移す上の手順では、そのバージョンの記録は Unshipped でなく Shipped の新しいバージョンの節にある。
- タグ時点の `AnalyzerReleases.Shipped.md` と現在の同じファイルを比べ、既存のバージョンの節が変わっていないこと（追記だけであること）。
- タグまでに公開した診断 ID（上の比較元の項目）のそれぞれについて、現在の `AnalyzerReleases.Shipped.md` か `AnalyzerReleases.Unshipped.md` に項目があること（削除するなら、タグの後に追加した記録の `### Removed Rules` に記載する）。診断 ID を宣言と記録から一緒に消すと、記録漏れの検査はその削除を検出しない。
- タグの後に追加した記録に `### Removed Rules` か `### Changed Rules`（カテゴリ、既定の重大度、既定の有効・無効の変更）の項目があれば、上げるバージョンがメジャーバージョンであること。利用者の抑制や重大度の設定が適用されなくなるか、ビルドの結果が変わるからである。Unshipped だけを見ると、Unshipped を移した公開のコミットでは何も見つからない。
- 診断 ID と属性を保ったまま、診断を出す条件（何を報告するか）を変える変更はリリース追跡に記録されない。既存の診断 ID のテストで期待する診断の位置や数が変わった差分は、照合が見ない種類の差を含む変更として扱う。報告を増やすか減らす変更は、メジャーバージョンにするか、新しい診断 ID に分けて古い診断 ID を削除の手順に載せる。

- 実現する: [check-contract-changes](../../concerns/contracts/check-contract-changes.md)、[機械の照合が見ない種類の契約の差は、人が互換かを判断してバージョンの上げ方を決め、判断を変更に残す](../../process/data-and-contracts.md#機械の照合が見ない種類の契約の差は人が互換かを判断してバージョンの上げ方を決め判断を変更に残す)
- 前提: 他者へ NuGet で配布するライブラリとアナライザー。同じソリューションの中だけで参照するアセンブリは非適用。
- 判定:
  - 二回目以降の公開で、配布するパッケージのプロジェクトに `EnablePackageValidation` かベースラインのバージョンが無い。
  - ベースラインに、公開していないバージョンを指定している。
  - `CompatibilitySuppressions.xml` が、メジャーバージョンを上げない変更で破壊的な差分を抑制している。
  - 公開の後も、公開済みの破壊的変更の抑制と古いベースラインが残っている。
  - 配布するアナライザーのプロジェクトに `AnalyzerReleases.Shipped.md` と `AnalyzerReleases.Unshipped.md` が無いか、公開した診断 ID をメジャーバージョン以外のバージョンで削除するか意味を変えている。
  - 前回公開したバージョンのタグと比べて、`AnalyzerReleases.Shipped.md` の既存のバージョンの節が書き換わっている。
  - 前回公開したバージョンのタグ時点の `AnalyzerReleases.Unshipped.md` に項目が残っているのに、タグ時点の Shipped だけを比較元にしている。
  - 前回公開したバージョンのタグまでに公開した診断 ID が、現在の `AnalyzerReleases.Shipped.md` にも `AnalyzerReleases.Unshipped.md` にも無い。
  - 前回公開したバージョンのタグの後に追加した記録（現在の `AnalyzerReleases.Shipped.md` の新しいバージョンの節を含む）に `Removed Rules` か `Changed Rules` の項目があるのに、メジャーバージョンを上げずに公開している。

## 認証を認可の前に置き、宣言のないエンドポイントを FallbackPolicy で拒否する

ミドルウェアは `UseAuthentication`、`UseAuthorization` の順に登録し、各エンドポイントに `RequireAuthorization()` か `AllowAnonymous` を宣言し、`AuthorizationOptions.FallbackPolicy` に拒否のポリシーを設定する。

- 実現する: [evaluate-at-entry](../../concerns/authorization/evaluate-at-entry.md)、[default-deny](../../concerns/authorization/default-deny.md)
- 前提: ASP.NET Core で HTTP のエンドポイントを公開するサーバーと BFF。
- 判定:
  - `FallbackPolicy` が設定されていない。
  - `UseAuthorization` が `UseAuthentication` より前にある。
  - エンドポイントの `RequireAuthorization()` だけで、対象ごとの認可を満たしたとしている。

### 例

```csharp
builder.Services.AddAuthorization(options =>
    options.FallbackPolicy = new AuthorizationPolicyBuilder().RequireAssertion(_ => false).Build());
app.UseAuthentication();
app.UseAuthorization();
app.MapGet("/health", () => Results.Ok()).AllowAnonymous();
```

## 認証ミドルウェアが ClaimsPrincipal から業務の識別子を一度だけ作り、ルートは識別子だけを adapter へ渡す

認証ミドルウェアが検証済みの `ClaimsPrincipal` から認証主体を一度だけ特定し、業務の識別子へ変換してリクエストスコープに置く。ルートは DI で注入された識別子と検証済みの入力を adapter の保護されたエントリポイントへ渡す。リクエストごとの依存は、`IMiddleware` を実装してスコープ付きで登録するか、規約ベースのミドルウェアの `InvokeAsync` の引数で受け取る。

- 実現する: [credential-to-subject](../../concerns/authentication/credential-to-subject.md)、[subject-as-business-input](../../concerns/authentication/subject-as-business-input.md)
- 前提: 認証を行う ASP.NET Core のサーバーと BFF。
- 判定:
  - core の公開 API や業務の型に `ClaimsPrincipal`、トークン、クレームが現れる。
  - ルートが `ClaimsPrincipal` を受け取る、または認証主体を自分で組み立て直している。
  - 規約ベースのミドルウェアが、スコープ付きの依存をコンストラクターで受け取っている。

## BFF は SessionStore の ITicketStore にトークンを保存し、Cookie にはセッションの識別子だけを載せる

セッションは Cookie 認証で扱い、OIDC は標準のハンドラーで認可コードと PKCE を使って終端する。利用者の代わりに API を呼ぶ BFF は、`CookieAuthenticationOptions.SessionStore` に Valkey を使う `ITicketStore` を設定してトークンをサーバー側に保持し、トークンを [Duende.AccessTokenManagement](./duende-access-token-management.md) で更新する。利用者の代わりに API を呼ばない BFF は `SaveTokens` を有効にしない。Cookie は名前を `__Host-` で始め、`HttpOnly`、`SecurePolicy = Always`、`SameSite = Strict` を既定にし、外部のサイトからの遷移が必要なときだけ `Lax` にする。

- 実現する: [browser-session](../../concerns/authentication/browser-session.md)、[idp-login-response](../../concerns/authentication/idp-login-response.md)
- 前提: ブラウザの利用者を OIDC で認証する BFF。
- 判定:
  - `SaveTokens` を有効にしたまま `SessionStore` を設定していない。
  - Cookie の名前が既定の `.AspNetCore.Cookies` のままか、`HttpOnly`、`SecurePolicy`、`SameSite`、`Path` が browser-session の属性を満たしていない。
  - CSRF の期待値を Cookie に置く方式（ASP.NET Core の Antiforgery の既定）を、セッションに結び付けたトークンとヘッダーの照合の代わりにしている。

## BFF のセッションの無操作と絶対の期限は、サーバー側のチケットの時刻で判定する

認証した時刻と最後の操作の時刻を、`ITicketStore` に保存するチケットに持たせ、`CookieAuthenticationEvents.OnValidatePrincipal` で両方の期限を判定する。どちらかを過ぎたら `RejectPrincipal` で拒み、ストアからチケットを消す。
`ExpireTimeSpan` と `SlidingExpiration` だけでは絶対的な期限にならない。スライドのたびに期限が延び、操作を続ける限りセッションが終わらない。ストアの項目の TTL は掃除のためのもので、残りの短い方の期限に合わせる。

- 実現する: [session-lifetime](../../concerns/authentication/session-lifetime.md)、[idp-logout-bounds-session](../../concerns/authentication/idp-logout-bounds-session.md)
- 前提: ブラウザの利用者を OIDC で認証する BFF。
- 判定:
  - 期限が `SlidingExpiration` を有効にした `ExpireTimeSpan` だけで、認証した時刻からの上限が無い。
  - 期限を過ぎたセッションのチケットが、ストアに残って使える。

## 影響の大きい操作は、`auth_time` を見る認可のポリシーで守り、古ければ Prompt で再認証させる

ポリシーが古いと判断したら、`OpenIdConnectChallengeProperties.Prompt` に `login` を入れてチャレンジし、戻った `auth_time` を同じポリシーで判定し直す。`MaxAge` だけを付けない。

- 実現する: [reconfirm-high-impact-operations](../../concerns/authentication/reconfirm-high-impact-operations.md)
- 前提: OIDC で認証する ASP.NET Core のサーバーと BFF。
- 判定:
  - 再確認が必要な操作のエンドポイントに、`auth_time` を見るポリシーが無い。
  - 再認証から戻った後に、`auth_time` を判定し直さずに操作を通している。

## 外へ返すエラーは生成した接続と UseExceptionHandler で problem+json にし、例外の内容を載せない

- 実現する: [public-error-shape](../../concerns/apis/public-error-shape.md)
- 前提: 信頼境界の外へ HTTP の API を公開するサーバーと BFF。
- 判定:
  - 本番の構成で開発者例外ページが有効である、または `ProblemDetails.Detail` に `Exception.Message` を入れている。
  - 内部の例外やエラーの型が、マッピングを通らずにそのまま応答へシリアライズされている。

## Wolverine の受信は durable inbox にコミットしてから受領を返し、デコードと検証をハンドラーの業務処理より前に置く

上流の再配送に頼れない受信は、Wolverine の durable inbox（PostgreSQL のメッセージストア、リスナーの `UseDurableInbox()`）にコミットしてから受領を返す。拒否したメッセージは既定値で補わず、デッドレターキューへ送る。

- 実現する: [durable-receipt](../../concerns/messaging/durable-receipt.md)、[dead-letter-exit](../../concerns/messaging/dead-letter-exit.md)、[parse-at-boundary](../../principles/types/parse-at-boundary.md)
- 前提: C# の worker が Wolverine で上流から受信する場合。
- 判定:
  - メッセージストアだけを登録し、受領を返すリスナーかローカルキューを永続化していない。
  - 受信したペイロードのデコードと検証がハンドラーの業務処理の中にある、または不正なメッセージに既定値を補って処理している。

## 予約と内部のジョブを積むローカルキューは永続化し、旧バージョンのメッセージがストアに残る間は旧バージョンを読む

設定はキューごとの `UseDurableInbox()` か、すべてのキューに適用される `Policies.UseDurableLocalQueues()` である。予約したメッセージは実行時刻までストアに残るので、キューが空に見えても、旧バージョンのメッセージがストアに残る間は旧バージョンを読む解釈を残す。

- 実現する: [crash-tolerance](../../concerns/lifecycle/crash-tolerance.md)、[event-contract-versioning](../../concerns/contracts/event-contract-versioning.md)
- 前提: C# の worker が Wolverine のローカルキューに予約か内部のジョブを積む場合。
- 判定:
  - 予約か内部のジョブを積むローカルキューがインメモリのままである。
  - メッセージストアに旧バージョンの予約か再投入のメッセージが残っているのに、旧バージョンのメッセージを読む解釈を撤去している。

## mobile へ埋め込む core は Native AOT の共有ライブラリにし、blittable な C ABI だけを公開する

core と契約の adapter を Native AOT の共有ライブラリとして発行し、公開するアセンブリに `UnmanagedCallersOnly` と `EntryPoint` を指定したエクスポートを置く。エクスポートは protocol の binding から生成した C ABI に従い、blittable な型でバッファのポインターと長さ、要求の識別子と完了通知を受け渡す。

- 実現する: [memory-safety-boundary](../../principles/modularity/memory-safety-boundary.md)、[information-hiding](../../principles/modularity/information-hiding.md)、[failure-defect-cancellation](../../principles/failures/failure-defect-cancellation.md)、[resource-release](../../concerns/concurrency/resource-release.md)
- 前提: mobile のシェルに C# の core を同梱する場合。
- 判定:
  - マネージドオブジェクト、業務の DTO、`Task`、`CancellationToken` が ABI のシグネチャに出ている。
  - `UnmanagedCallersOnly` のエクスポートの本体が例外をすべて捕捉しておらず、マネージド例外がネイティブの呼び出し元へ伝わりうる。または完了が失敗、欠陥、キャンセルを区別していない。
  - バッファを確保時と異なるアロケーターで解放している、または完了前の要求が使うリソースを解放している。

## host が求めない Native AOT とトリミングは、起動時間とサイズの計測が必要を示したときに限って採用し、出荷する設定の発行で解析の警告をエラーにする

mobile への埋め込みのように host が Native AOT を求める場合とは別に、server、worker、CLI の起動時間、メモリ、成果物のサイズを改善するために Native AOT（`PublishAot`）かトリミング（`PublishTrimmed`）を選ぶのは最適化である。既定の JIT の発行で計測した値が目標を満たさないと示した後に限って選ぶ（[optimize-after-measurement](../../principles/scope/optimize-after-measurement.md)）。
採用するなら、出荷する設定のプロジェクトに `PublishAot` か `PublishTrimmed` を置き、発行時のトリミングと AOT の警告（IL2xxx、IL3xxx）をエラーにする。依存（ASP.NET Core が使う機能、シリアライズ、DI、Wolverine などリフレクションを使う仕組み）が AOT とトリミングに対応していなければ、この警告に現れる。警告を抑制して発行した成果物は、実行時にリフレクションの対象が消えて失敗しうる。採用した後の計測が改善を示さなければ外す。

- 実現する: [optimize-after-measurement](../../principles/scope/optimize-after-measurement.md)
- 前提: host が Native AOT を求めない server、worker、CLI。
- 判定:
  - 計測の根拠なく、`PublishAot` か `PublishTrimmed` を置いている。
  - `PublishAot` か `PublishTrimmed` を置いたプロジェクトで、トリミングと AOT の警告をエラーにしていないか、理由なく抑制している。
  - AOT とトリミングの解析が開発の設定にだけあり、出荷する設定の発行で有効になっていない。
