# csharp

C# で実装する単位が使う、言語の版と ecosystem の採用を置く。上位の保証と原則をどの機構と検査で満たすかは実現の軸のファイルに、言語固有の規約は [conventions](./conventions.md) に置く。

## 版

- 言語: .NET と C# の最新の GA 版を既定にする。ecosystem の採用物がその版を target できる限り、版を上げる。
- 前提: [実装言語の選択](../selection.md) で C# を選んだ単位。
- 撤回の契機: 次の .NET の GA、使っている版の保守の終了、採用物が新しい版を target しないこと。
- 現行の設定（2026-12-02 確認、.NET 10.0.15）: .NET 10（LTS）と C# 14。.NET 11（C# 15）は 2026-11-10 に GA したが、[EffectSystem](./effectsystem.md) と [TypeModeling](./typemodeling.md) の v0.4.0 が net10.0 を target するので、それらが net11.0 を target するまで上げない。

## 実現の軸

| ファイル | 扱うこと |
|---|---|
| [formation](./formation.md) | 値、型、不変条件のモデリング |
| [translation](./translation.md) | 外界の表現とドメイン型の変換、生成した契約の利用 |
| [connection](./connection.md) | 副作用、依存の渡し方、データアクセス |
| [coordination](./coordination.md) | 非同期、並行、取り消し、資源の解放 |
| [publication](./publication.md) | 可視性と、server・worker・埋め込みの host |
| [inspection](./inspection.md) | 警告、analyzer、構造検査の設定 |
| [conventions](./conventions.md) | 命名、ファイル、整形、ドキュメントコメント |

## 採用

| ファイル | 用途 | 前提 |
|---|---|---|
| [effectsystem](./effectsystem.md) | 副作用の記述と実行（標準の所有者の自作） | 業務規則と副作用を持ち、寿命のある実装単位 |
| [typemodeling](./typemodeling.md) | 閉じた階層、Result、値オブジェクト（標準の所有者の自作） | 閉じた直和や検証済みの値を型で表す |
| [aspnet-core](./aspnet-core.md) | HTTP の server、middleware、BFF のセッション、OIDC クライアント | C# で HTTP の surface を持つ |
| [duende-access-token-management](./duende-access-token-management.md) | BFF が保持する token の更新 | BFF が利用者の代理で API を呼ぶ |
| [wolverine](./wolverine.md) | worker の durable な queue と時刻の予約 | C# の worker を持ち、正本が PostgreSQL にある |
| [consoleappframework](./consoleappframework.md) | CLI の骨格 | C# で CLI の surface を持つ |
| [streamjsonrpc](./streamjsonrpc.md) | extension と core のプロセスの JSON-RPC 接続 | C# の core のプロセスに extension が接続する |
| [npgsql](./npgsql.md) | PostgreSQL の data provider | C# から PostgreSQL に書き込む |
| [dapper](./dapper.md) | 手書き SQL の結果を型へ写す層 | SQL を隠さず、変更追跡を持ち込まない |
| [dapper-aot](./dapper-aot.md) | Dapper の写像のビルド時生成 | Dapper を使う |
| [grate](./grate.md) | forward-only のスキーマ変更の適用 | C# の実装単位が PostgreSQL のスキーマを所有する |
| [stackexchange-redis](./stackexchange-redis.md) | Valkey のクライアント | セッション、cache、一時データを Valkey に置く |
| [tunit](./tunit.md) | テストの実行系 | C# の実装単位がテストを持つ |
| [cscheck](./cscheck.md) | property-based testing | 性質で表せる不変量か状態の遷移を持つ |
| [reqnroll](./reqnroll.md) | 業務語彙の実行可能な仕様（Gherkin） | 業務の例を Gherkin で書く系で、仕様を C# の公開面に対して実行する |
| [testcontainers](./testcontainers.md) | 実依存のコンテナを使うテスト | 実依存で確かめる結合テストを持つ |
| [coverlet-mtp](./coverlet-mtp.md) | カバレッジの計測 | TUnit の実行基盤でテストを走らせる |
| [mutation-dotnet](./mutation-dotnet.md) | mutation 分析（標準の所有者の自作） | C# の実装単位で mutation 分析を行う |
| [archunit-net](./archunit-net.md) | 依存の向きと境界の構造検査 | 複数の層か単位を持つ |
| [sonaranalyzer-csharp](./sonaranalyzer-csharp.md) | linter | C# の実装単位がある |
| [banned-api-analyzers](./banned-api-analyzers.md) | 禁止した API の呼び出しの検出 | C# の実装単位がある |
| [microsoft-codeanalysis-analyzers](./microsoft-codeanalysis-analyzers.md) | 配る analyzer の診断の識別子の release tracking | 自作の analyzer を package で他者へ配る |
| [roslyn-documentation-comment-analyzer](./roslyn-documentation-comment-analyzer.md) | ドキュメントコメントの検査 | ドキュメントコメントを書く |
| [csharpier](./csharpier.md) | formatter | C# の実装単位がある |

採用物を持たず言語機構で満たす用途: 非同期の runtime と取り消し（Task と CancellationToken。[coordination](./coordination.md)）、直列化（System.Text.Json と生成 codec。[translation](./translation.md)）、未使用コードの検出（コンパイラと analyzer の診断。[inspection](./inspection.md)）。
