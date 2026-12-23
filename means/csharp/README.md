# csharp

## 言語の採用

- 言語: .NET と C# の最新の GA リリースを既定にする。採用したライブラリとツールがそのバージョンをターゲットにできる限り、バージョンを上げる。
- 前提: [実装言語の選択](../languages.md) で C# を選んだ単位。
- 撤回の契機: 次の .NET の GA、使っているバージョンの保守の終了、採用したライブラリとツールが新しいバージョンをターゲットにしないこと。
- 現行の設定（2026-12-23 確認、.NET 10.0.15）: .NET 10（LTS）と C# 14。.NET 11（C# 15）は 2026-11-10 に GA したが、[EffectSystem](./effectsystem.md) の v0.6.1 が net10.0 だけをターゲットにし、TypeModeling v0.5.0 を隣に置くことを求めているので、EffectSystem が net11.0 をターゲットにするまで上げない。[TypeModeling](./typemodeling.md) は v0.6.0 で net11.0 もターゲットにする。EffectSystem を使わない単位では、TypeModeling はこの判断を止めない。

## 採用

| 採用 | 用途 | 前提 |
|---|---|---|
| [effectsystem](./effectsystem.md) | 副作用の記述と実行（標準の所有者の自作） | [effectsystem の採用](./effectsystem.md#採用)の前提 |
| [typemodeling](./typemodeling.md) | 閉じた階層、Result、値オブジェクト（標準の所有者の自作） | 閉じた直和型（判別共用体）や検証済みの値を型で表す |
| [aspnet-core](./aspnet-core.md) | HTTP サーバー、ミドルウェア、BFF のセッション、OIDC クライアント | C# で HTTP の surface を持つ |
| [duende-access-token-management](./duende-access-token-management.md) | BFF が保持するトークンの更新 | BFF が利用者に代わって API を呼ぶ |
| [wolverine](./wolverine.md) | worker の永続的なキューと時刻指定の予約 | C# の worker を持ち、正本が PostgreSQL にある |
| [consoleappframework](./consoleappframework.md) | CLI の骨格 | C# で CLI の surface を持つ |
| [streamjsonrpc](./streamjsonrpc.md) | extension と core のプロセスの JSON-RPC 接続 | C# の core のプロセスに extension が接続する |
| [npgsql](./npgsql.md) | PostgreSQL のデータプロバイダー | C# から PostgreSQL に書き込む |
| [dapper](./dapper.md) | 手書き SQL の結果を型へマッピングするレイヤー | SQL を隠さず、変更追跡を持ち込まない |
| [dapper-aot](./dapper-aot.md) | Dapper のマッピングのビルド時生成 | Dapper を使う |
| [grate](./grate.md) | forward-only のスキーマ変更の適用 | C# の実装単位が PostgreSQL のスキーマを所有する |
| [stackexchange-redis](./stackexchange-redis.md) | Valkey のクライアント | セッション、キャッシュ、一時データを Valkey に置く |
| [tunit](./tunit.md) | テストランナー | C# の実装単位がテストを持つ |
| [cscheck](./cscheck.md) | プロパティベーステスト | 性質で表せる不変量か状態の遷移を持つ |
| [reqnroll](./reqnroll.md) | 業務語彙の実行可能な仕様（Gherkin） | 業務の例を Gherkin で書くシステムで、仕様を C# の公開 API に対して実行する |
| [testcontainers](./testcontainers.md) | 本物の依存（実際の DB など）をコンテナで動かすテスト | 本物の依存で確かめる結合テストを持つ |
| [coverlet-mtp](./coverlet-mtp.md) | カバレッジの計測 | TUnit の実行基盤でテストを実行する |
| [mutation-dotnet](./mutation-dotnet.md) | ミューテーション分析（標準の所有者の自作） | C# の実装単位でミューテーション分析を行う |
| [archunit-net](./archunit-net.md) | 依存の向きと境界の構造検査 | 複数の層か単位を持つ |
| [sonaranalyzer-csharp](./sonaranalyzer-csharp.md) | リンター | C# の実装単位がある |
| [banned-api-analyzers](./banned-api-analyzers.md) | 禁止した API の呼び出しの検出 | C# の実装単位がある |
| [microsoft-codeanalysis-analyzers](./microsoft-codeanalysis-analyzers.md) | 配布するアナライザーの診断 ID のリリース追跡（release tracking） | 自作のアナライザーをパッケージで他者へ配布する |
| [roslyn-documentation-comment-analyzer](./roslyn-documentation-comment-analyzer.md) | ドキュメントコメントの検査 | ドキュメントコメントを書く |
| [csharpier](./csharpier.md) | フォーマッター | C# の実装単位がある |
