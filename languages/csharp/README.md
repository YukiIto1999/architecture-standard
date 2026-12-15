# csharp

C# で実装する単位が使う言語のバージョンと、エコシステムから採用したライブラリとツールを置く。上位の保証と原則をどの機構と検査で満たすかは実現の軸のファイルに、言語固有の規約は [conventions](./conventions.md) に置く。

## バージョン

- 言語: .NET と C# の最新の GA リリースを既定にする。採用したライブラリとツールがそのバージョンをターゲットにできる限り、バージョンを上げる。
- 前提: [実装言語の選択](../selection.md) で C# を選んだ単位。
- 撤回の契機: 次の .NET の GA、使っているバージョンの保守の終了、採用したライブラリとツールが新しいバージョンをターゲットにしないこと。
- 現行の設定（2026-12-02 確認、.NET 10.0.15）: .NET 10（LTS）と C# 14。.NET 11（C# 15）は 2026-11-10 に GA したが、[EffectSystem](./effectsystem.md) と [TypeModeling](./typemodeling.md) の v0.4.0 が net10.0 をターゲットにしているので、それらが net11.0 をターゲットにするまで上げない。

## 実現の軸

| ファイル | 扱うこと |
|---|---|
| [formation](./formation.md) | 値、型、不変条件のモデリング |
| [translation](./translation.md) | 外界の表現とドメイン型の変換、生成した契約の利用 |
| [connection](./connection.md) | 副作用、依存の渡し方、データアクセス |
| [coordination](./coordination.md) | 非同期、並行、キャンセル、リソースの解放 |
| [publication](./publication.md) | 可視性と、サーバー・worker・埋め込みの host |
| [inspection](./inspection.md) | 警告、アナライザー、構造検査の設定 |
| [conventions](./conventions.md) | 命名、ファイル、整形、ドキュメントコメント |

## 採用

| ファイル | 用途 | 前提 |
|---|---|---|
| [effectsystem](./effectsystem.md) | 副作用の記述と実行（標準の所有者の自作） | 業務規則と副作用を持ち、寿命のある実装単位 |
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

ライブラリを採用せず言語機構で満たす用途: 非同期のランタイムとキャンセル（Task と CancellationToken。[coordination](./coordination.md)）、シリアライズ（System.Text.Json と生成した codec。[translation](./translation.md)）、未使用コードの検出（コンパイラとアナライザーの診断。[inspection](./inspection.md)）。
