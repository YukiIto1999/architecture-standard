# typescript

TypeScript で実装する単位が使う言語のバージョン、実現の軸、採用したライブラリとツールを置く。

## 言語の採用

- 採用: TypeScript の上流が現在開発している最新の系列を既定にする。型検査はコンパイラの実行用パッケージで行い、構文木と型を読む構造検査は、安定した compiler API を提供する別のパッケージで行う。
- 前提: [実装言語の選択](../selection.md) で TypeScript を選んだ単位。
- 判断基準: 型検査と JSX を手段として使え、構造検査に必要な compiler API を言語のバージョンとは別に固定できること。
- 撤回の契機: 上流の最新の系列へ追随できなくなること。TypeScript 本体が安定した compiler API を再び同梱したときは、構造検査のパッケージの分離を見直す。
- 現行の設定（2026-12-02 確認、typescript 7.0.2）: 型検査は TypeScript 7、構造検査は `@typescript/typescript6` の compiler API。両者の解決は [typescript-compiler-api](./typescript-compiler-api.md) にある。

## 実現の軸

| ファイル | 扱うこと |
|---|---|
| [formation](./formation.md) | 値、型、不変条件 |
| [translation](./translation.md) | 信頼境界でのパースと、生成した契約の利用 |
| [connection](./connection.md) | 副作用、依存、想定内の失敗 |
| [coordination](./coordination.md) | キャンセル、期限、並行、後始末 |
| [viewer](./viewer.md) | viewer の状態、remote の値の読み取り、見た目、テレメトリ |
| [publication](./publication.md) | 公開 API と host（Chromium、VSCode、Vite のエントリポイント） |
| [inspection](./inspection.md) | 型検査、lint、構造検査、テストランナー |
| [conventions](./conventions.md) | 命名、整形、ドキュメントコメント |

## 採用

| ファイル | 用途 | 前提 |
|---|---|---|
| [axe-core-playwright](./axe-core-playwright.md) | 実ブラウザの描画で、自動検査で見つかるアクセシビリティの違反を検出する | Playwright で UI を検査する |
| [chromium](./chromium.md) | browser-extension の host | browser-extension を配る |
| [cucumber-js](./cucumber-js.md) | 業務語彙の実行可能な仕様を実行する（Gherkin） | 業務の例を Gherkin で書くシステムで、検証される公開 API を TypeScript の実装単位が所有する |
| [eslint-plugin-sonarjs](./eslint-plugin-sonarjs.md) | 関数の認知的複雑度を lint で測る | Oxlint で lint する |
| [fast-check](./fast-check.md) | プロパティベーステスト | 性質で確かめる対象がある |
| [knip](./knip.md) | 到達可能性で未使用のファイル、エクスポート、依存を見つける | エントリポイントを宣言できるパッケージ |
| [kobalte](./kobalte.md) | 見た目を持たないヘッドレスの UI コンポーネント | SolidJS の viewer |
| [mutator](./mutator.md) | ミューテーション分析 | ミューテーション分析を行う |
| [opentelemetry-js](./opentelemetry-js.md) | viewer のトレースと構造化イベントの収集 | 採用済みのコレクターがある |
| [oxfmt](./oxfmt.md) | フォーマッター | TypeScript のコード |
| [oxlint](./oxlint.md) | 型情報を要さない lint | TypeScript のコード |
| [playwright](./playwright.md) | ブラウザを駆動するテストランナー | ブラウザで動く UI がある |
| [solidjs](./solidjs.md) | GUI の surface を組む骨格 | GUI の viewer がある |
| [tailwind](./tailwind.md) | スタイリング | SolidJS の viewer |
| [testcontainers](./testcontainers.md) | 本物の依存（実際の DB など）をコンテナで動かす結合テスト | テストの実行環境でコンテナを動かせる |
| [ts-results-es](./ts-results-es.md) | 想定内の失敗を表す `Result` と `AsyncResult` | TypeScript のコード |
| [tsdoc](./tsdoc.md) | ドキュメントコメントの構文のパース | 構造検査でドキュメントコメントを見る |
| [tsrs](./tsrs.md) | 型情報を要する lint のバックエンド | TypeScript のコード |
| [typescript-compiler-api](./typescript-compiler-api.md) | 構文木と型を読む構造検査 | 構造検査がある |
| [valibot](./valibot.md) | 公開契約の外の入力と業務の値のスキーマ | TypeScript のコード |
| [vite](./vite.md) | viewer のエントリポイントとバンドラー | viewer がある |
| [vite-plus](./vite-plus.md) | ビルド、lint、フォーマット、テストの統合ツールチェーン | TypeScript のコード |
| [vitest](./vitest.md) | 単体テスト、プロパティベーステスト、結合テストのテストランナーとカバレッジ | TypeScript のコード |
| [vscode-jsonrpc](./vscode-jsonrpc.md) | extension と core のプロセスの JSON-RPC 接続 | extension が別プロセスの core に接続する |
| [vscode](./vscode.md) | IDE の host | IDE の extension を配る |

公開契約の型、構築、codec、通信処理には、[tools/build/typespec](../../tools/build/typespec.md) が採用するジェネレーターの TypeScript 出力を使い、言語別のスキーマジェネレーターを重ねて採用しない。境界の契約は [translation](./translation.md) にある。
