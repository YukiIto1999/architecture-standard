# typescript

TypeScript が担う役割（viewer、extension、web の entry と bundler、IDE と browser-extension の host）で、上位の保証と原則をどの機構と検査で満たすかと、採用物を置く。

## 言語の採用

- 採用: TypeScript の上流が現に開発する最新の系を既定にする。型検査は compiler の実行用パッケージで行い、構文木と型を読む構造検査は安定した compiler API を提供する別のパッケージで行う。
- 前提: TypeScript で書くと決めた実装単位。どの部分を TypeScript で書くかは [structure](../../structure/README.md) とプロジェクトが決める。
- 判断基準: 型検査と JSX を手段に使え、構造検査に要る compiler API を言語の版と別に固定できること。
- 撤回の契機: 上流の最新の系へ追随できなくなること。TypeScript 本体が安定した compiler API を再び同梱したときは、構造検査のパッケージの分離を見直す。
- 現行の設定（2026-12-02 確認、typescript 7.0.2）: 型検査は TypeScript 7、構造検査は `@typescript/typescript6` の compiler API。両者の解決は [typescript-compiler-api](./typescript-compiler-api.md) にある。

## 実現の軸

| ファイル | 扱うこと |
|---|---|
| [formation](./formation.md) | 値、型、不変条件 |
| [translation](./translation.md) | 信頼境界での parse と、生成した契約の利用 |
| [connection](./connection.md) | 効果、依存、想定内の失敗 |
| [coordination](./coordination.md) | 取り消し、期限、並行、後始末 |
| [viewer](./viewer.md) | viewer の状態、remote の読み口、見た目、telemetry |
| [publication](./publication.md) | 公開面と host（Chromium、VSCode、Vite の entry） |
| [inspection](./inspection.md) | 型検査、lint、構造検査、テストの実行系 |
| [conventions](./conventions.md) | 命名、整形、ドキュメントコメント |

## 採用物

| ファイル | 用途 | 前提 |
|---|---|---|
| [axe-core-playwright](./axe-core-playwright.md) | 実ブラウザの描画で、機械判定できる accessibility の違反を検出する | Playwright で利用者面を検査する |
| [chromium](./chromium.md) | browser-extension の host | browser-extension を配る |
| [cucumber-js](./cucumber-js.md) | 業務語彙の executable spec を実行する（Gherkin） | 業務の例を Gherkin で書く系で、検証される公開面 を TypeScript の実装単位が所有する |
| [eslint-plugin-sonarjs](./eslint-plugin-sonarjs.md) | 関数の cognitive complexity を lint で測る | oxlint で lint する |
| [fast-check](./fast-check.md) | property-based testing | 性質で確かめる対象がある |
| [knip](./knip.md) | 到達可能性で未使用のファイル、export、依存を見つける | entry を宣言できるパッケージ |
| [kobalte](./kobalte.md) | 見た目を持たない headless の UI コンポーネント | SolidJS の viewer |
| [mutator](./mutator.md) | mutation 分析 | mutation 分析を行う |
| [opentelemetry-js](./opentelemetry-js.md) | viewer の trace と構造化 event の収集 | 採用済みの collector を持つ |
| [oxfmt](./oxfmt.md) | formatter | TypeScript のコード |
| [oxlint](./oxlint.md) | 型情報を要さない lint | TypeScript のコード |
| [playwright](./playwright.md) | ブラウザを駆動するテストの実行系 | ブラウザで動く利用者面がある |
| [solidjs](./solidjs.md) | GUI の surface を組む骨格 | GUI の viewer を持つ |
| [tailwind](./tailwind.md) | styling | SolidJS の viewer |
| [testcontainers](./testcontainers.md) | 実依存のコンテナを使う結合テスト | テストの実行環境でコンテナを動かせる |
| [ts-results-es](./ts-results-es.md) | 想定内の失敗を表す Result と AsyncResult | TypeScript のコード |
| [tsdoc](./tsdoc.md) | ドキュメントコメントの構文の parse | 構造検査でドキュメントコメントを見る |
| [tsrs](./tsrs.md) | 型情報を要する lint の backend | TypeScript のコード |
| [typescript-compiler-api](./typescript-compiler-api.md) | 構文木と型を読む構造検査 | 構造検査を持つ |
| [valibot](./valibot.md) | 公開契約の外の入力と業務の値のスキーマ | TypeScript のコード |
| [vite](./vite.md) | viewer の entry と bundler | viewer を持つ |
| [vite-plus](./vite-plus.md) | ビルド、lint、format、テストの統合 toolchain | TypeScript のコード |
| [vitest](./vitest.md) | 単体、性質、結合のテストの実行系とカバレッジ | TypeScript のコード |
| [vscode-jsonrpc](./vscode-jsonrpc.md) | extension と core のプロセスの JSON-RPC 接続 | extension が別プロセスの core に接続する |
| [vscode](./vscode.md) | IDE の host | IDE の extension を配る |

公開契約の型、構築、codec、通信処理は、[tools/build/typespec](../../tools/build/typespec.md) が採用する生成器の TypeScript の出力を使い、言語別のスキーマの生成器を重ねて採用しない。境界の契約は [translation](./translation.md) にある。
