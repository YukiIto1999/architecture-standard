# inspection

## Vite+ は組み込みのコマンドだけをルートのタスク定義から呼び、コンポーネントの設定を `vite.config.ts` に集める

タスクの定義、依存の順序、キャッシュは、ルートのタスク定義（[Nx](../nx.md) を使うなら Nx のターゲット）に書き、[Vite+](./vite-plus.md) の `vp run` と `vite.config.ts` の `run` ブロックはタスクの編成に使わない。使うとタスクの正本が二つになる。
コンポーネントの設定は `vite.config.ts` の `lint`、`fmt`、`test` のブロックに置き、コンポーネントごとの設定ファイルを置かない。プロジェクトの `devDependencies` に入れた `vp` を呼び、グローバルの `vp` CLI と `vp env` を前提にしない。

- 実現する: [consistent-patterns](../../principles/code/consistent-patterns.md)
- 判定:
  - `vp run` か `vite.config.ts` の `run` ブロックに、タスクの依存か順序が定義されている。
  - `.oxlintrc.json`、`.oxfmtrc.json`、`vitest.config.ts` などのコンポーネントごとの設定ファイルがある。
  - 検証のコマンドかルートのタスク定義が、グローバルの `vp` か `vp env` に依存している。

## 型検査は TypeScript の `tsc` で行い、型検査と lint の警告を検証のコマンドでエラーにする

検証のコマンドは TypeScript の `tsc --noEmit` を実行する。`vp check` の型検査は TypeScript の移植（[tsrs](./tsrs.md)）が行うので、型検査の正本にはしない。

- 実現する: [machine-enforced-constraints](../../principles/verification/machine-enforced-constraints.md)
- 判定:
  - `tsconfig.json` で `strict`、`noUncheckedIndexedAccess`、`exactOptionalPropertyTypes` のどれかが無効になっている。
  - `vp check` の診断だけで型検査を済ませているか、`tsc` でファイルを出力している。
  - lint を型情報なしで実行しているか、警告があっても検証のコマンドを通している。

## テストファイルの集合を一つに定め、製品コードの検査から外す

テストファイルは、テストランナーが発見するファイルと、プロジェクトが構造検査の設定に列挙したテスト支援ファイルである。[`spec/`](../skeleton/core/layout.md#仕様の正本にした形式モデルは規則を持つ単位の-spec-に導いた図表シナリオと並べて置きテストからだけ参照する) のファイルは、テストファイルにも製品コードにも数えない。それ以外が製品コードである。呼び出し位置の検査、host API の lint、`unwrap` の検査など、テストを除外する検査は全てこの一つの集合を使う。

- 実現する: [consistent-patterns](../../principles/code/consistent-patterns.md)
- 判定: 構造検査、lint のオーバーライド、ランナーの設定が別々の集合をテストとして扱っているか、ランナーが発見しないテスト支援ファイルが列挙されていない。

## 依存の向きと公開 API は、解決したインポートのエッジに規則を適用して止める

[typescript-compiler-api](./typescript-compiler-api.md) の構造検査で、インポート宣言とエクスポート宣言のモジュール指定子を、採用している TypeScript の解決規則でファイルへ解決する。別名、再エクスポート、パッケージの公開 API を経た参照も同じエッジとして扱う。エッジは型だけのインポートと実行時のインポートに分け、[skeleton](../skeleton/README.md) の依存表から生成した許可エッジと照合する。インポートを介さない参照（グローバルの API）は lint の `no-restricted-*` が扱う。
`spec/` は製品コードと別の単位としてエッジに入れる。`spec/` の外から `spec/` へのエッジは、規則を持つ単位のテストとルートの `tests/` からだけを許し、`spec/` から出るエッジは、同じ `spec/` の中とモデルを検査する道具へだけを許す。`package.json` の `exports` と `files` に `spec/` を入れない。

- 実現する: [stable-abstract-dependencies](../../principles/modularity/stable-abstract-dependencies.md)
- 前提: レイヤーやルートの単位があるリポジトリ。
- 判定:
  - 許可エッジに無いインポートを構造検査が拒否しない。
  - ビルドとテストのソース依存が製品の成果物の推移的な依存に入っても、構造検査が失敗しない。
  - `spec/` があるのに、製品コードか他の単位のテストから `spec/` へのインポートか、`spec/` から製品コードへのインポートを、構造検査が拒否しない。

## 環境変数は設定を解決する一つのモジュールでだけ読む

構造検査で、設定を解決するモジュールの外からの参照を拒む。Vite が埋め込む `import.meta.env` の値も、ビルド時の設定のソースとして同じモジュールで読む。ツールが慣習として読む値は対象にしない。

- 実現する: [single-config-source](../../concerns/configuration/single-config-source.md)
- 判定: 設定を解決するモジュールの外で、`process.env` か `import.meta.env` を読んでいる。

## 大きさと複雑さのしきい値を lint で止め、緩めるときは理由を残す

Oxlint の `max-lines`、`max-lines-per-function`、`max-depth` と、[eslint-plugin-sonarjs](./eslint-plugin-sonarjs.md) の `sonarjs/cognitive-complexity` を使う。既存の違反の抑制は、その関数の直前に置く理由つきの `oxlint-disable-next-line` に限る。`reportUnusedDisableDirectives` をエラーにして、違反を直した後に残った抑制で検証のコマンドを止める。既定から緩めたしきい値は逸脱として扱い、理由と見直しの契機を残す。

- 実現する: [split-by-cohesion](../../principles/modularity/split-by-cohesion.md)
- 前提: 手で書く TypeScript のコード。生成物は対象にしない。
- 判定:
  - Oxlint の `complexity`（循環的複雑度を測る別の尺度）を有効にしている。
  - ファイル単位の抑制か、理由の無い `oxlint-disable-next-line` がある。`reportUnusedDisableDirectives` がエラーになっていない。
  - 既定から緩めたしきい値に、理由と見直しの契機が無い。

## 汎用的な名前を Oxlint の `id-denylist` で拒む

汎用的な名前は [oxlint](./oxlint.md) の `id-denylist` の一覧で止める。

- 実現する: [restrict-generic-names](../../principles/naming/restrict-generic-names.md)
- 判定: `id-denylist` の一覧が空である。

## viewer と extension では、`console` への出力を Oxlint で止め、観測データをテレメトリの port から出す

`no-console` は viewer と extension で有効にし、テレメトリの port の adapter だけを除外する。人が読む CLI の出力レイヤーは対象にしない。

- 実現する: [structured-events](../../concerns/observability/structured-events.md)
- 判定: viewer か extension のコードで、テレメトリの port の外から `console` に出力している。

## 未使用のファイル、エクスポート、依存を、エントリポイントからの到達可能性で止める

[knip](./knip.md) を使う。局所的な参照数では、相互に参照し合う孤立した島を見つけられない。

- 実現する: [no-speculation](../../principles/scope/no-speculation.md)
- 前提: エントリポイントを宣言できるパッケージ。
- 判定: Knip のエントリポイントが設定に宣言されていないか、検出結果が検証のコマンドを止めない。

## TypeScript が所有する公開 API の仕様は Cucumber.js で一度だけ実行し、ステップバインディングを突き合わせる

[cucumber-js](./cucumber-js.md) を使う。フィーチャーファイルのステップ、ステップバインディング、ステップバインディングが呼ぶ公開 API の操作の三つの一覧を実体から導いて突き合わせる検査を、実装と同じ検証のコマンドに置く。公開 API を他の言語（core の C# など）が所有するなら、Vitest を使っていても Cucumber.js は要らない。

- 実現する: [executable-specification](../../principles/verification/executable-specification.md)、[enumerate-required-elements](../../principles/verification/enumerate-required-elements.md)
- 前提: TypeScript の実装単位が、業務語彙のシナリオで検証される公開 API を所有し、[executable-specification](../../principles/verification/executable-specification.md) が Gherkin を選ぶシステムである。
- 判定:
  - 他の言語のランタイムで実行するシナリオを、Cucumber.js でも実行している。
  - フィーチャーファイル、ステップバインディング、公開 API の対応の欠落か余剰を、突き合わせの検査が失敗にしない。

## カバレッジは分岐まで数え、未実行の箇所を探すために読む

[vitest](./vitest.md) のカバレッジを使う。

- 実現する: [coverage-and-mutation-as-leads](../../principles/verification/coverage-and-mutation-as-leads.md)
- 判定:
  - Vitest の `coverage.thresholds` で検証のコマンドかリリースを止めている。
  - カバレッジのレポートが行だけを出し、分岐（`branches`）を出していない。

## 継続して行うブラウザの検査は Playwright Test に直接書き、結果は web-first assertion で待つ

[playwright](./playwright.md) の Playwright Test に操作とアサーションを直接書き、Gherkin から変換するレイヤーを置かない。ロケーターはロール、ラベル、テキストで一意に決める。

- 実現する: [deterministic-tests](../../concerns/test-code/deterministic-tests.md)
- 前提: 継続して守る UI の経路がある viewer。
- 判定: 固定の待機（`waitForTimeout` など）で結果を待っているか、CSS の構造に依存したロケーターで要素を選んでいる。

## 表示までの時間は、ブラウザで入力と表示の時刻を測る結合テストで判定する

Playwright でブラウザに入力し、状態やフィードバックが表示された時刻を測る。

- 実現する: [immediate-feedback](../../concerns/interaction/immediate-feedback.md)
- 判定:
  - 表示の時刻を、Playwright で表示を待った後の時刻でなく、ハンドラーの起動かサーバーの完了の時刻から取っている。
  - 表示時刻の計測を、e2e のスモークテストに加えている。

## ビジュアルテストのベースライン画像は実行環境のフィンガープリントと組でバージョン管理し、フィンガープリントが違えば比較しない

ベースライン画像（または同じ環境を使う画像の集合）は、実行イメージのダイジェスト、OS、アーキテクチャ、ハードウェアレンダリングの分類、Playwright とブラウザのバージョン、ヘッドレスモード、フォントマニフェストのダイジェスト、ビューポートのメタデータと組でバージョン管理する。メタデータと現在の環境を同じ正規のシリアライズ形式からフィンガープリントにし、`toHaveScreenshot` の前に照合する。フィンガープリントが無いと、ベースラインとの差が環境の差かリグレッションかを判別できない。
受入のコマンドは `--update-snapshots` を付けずに実行し、無いベースラインだけを作る `missing` の値も付けない。ベースライン画像とメタデータは、変えたテストオラクルとして比較元との差分に挙がる。

- 実現する: [environment-bound-baselines](../../concerns/test-code/environment-bound-baselines.md)、[変えたテストオラクルは、比較元の宣言から挙げて出所を添える](../../process/checks.md#変えたテストオラクルは比較元の宣言から挙げて出所を添える)、[受入は更新のフラグを付けずに実行し、ベースラインには比較元でも出る違反だけを足す](../../process/checks.md#受入は更新のフラグを付けずに実行しベースラインには比較元でも出る違反だけを足す)
- 前提: ビジュアルの差分を継続して検査する場合。
- 判定:
  - メタデータの無いベースライン画像があるか、メタデータが上の項目のどれかを欠く。
  - フィンガープリントが一致しないままスクリーンショットを比較している。
  - 画像かメタデータの片方だけを更新している。
  - 受入のコマンドが、`--update-snapshots`（`missing` を含む）を付けて Playwright のテストを実行している。

## アクセシビリティは、axe の自動検査と Playwright の実測を描画の状態ごとに行う

実ブラウザの描画で、操作後の各状態に [axe-core-playwright](./axe-core-playwright.md) を適用する。axe が判定し切れないもの（キーボードでの到達性、ポインターターゲットの大きさ、例外を含むコントラスト）は、Playwright での操作と表示後の値の実測で確かめる。コンポーネントとページの描画は結合テスト、ルートと実際の応答を通す性質は e2e に置く（[test-scope-by-failure-causes](../../concerns/test-code/test-scope-by-failure-causes.md)）。

- 実現する: [screen-accessibility](../../concerns/accessibility/screen-accessibility.md)、[keyboard-operation](../../concerns/accessibility/keyboard-operation.md)
- 判定:
  - 操作後の状態に axe を適用していないか、違反しても検証のコマンドが失敗しない。レイアウトとスタイルを計算しない描画の代替で、フォーカス、コントラスト、ポインターターゲットを検査している。
  - ポインターターゲットの大きさやコントラストを、表示後の値でなく設計上の値で判定しているか、対象と理由の無い例外で検査から外している。

## 依存の解決結果はパッケージマネージャーのロックファイルでコミットし、CI の導入でロックファイルを書き換えさせない

パッケージマネージャーのロックファイル（`package-lock.json`、`pnpm-lock.yaml`、`bun.lock`）をリポジトリのルートに一つだけ置き、リポジトリに含める。CI の導入は、ロックファイルと `package.json` が食い違えば失敗し、ロックファイルを書き換えない形（`npm ci`、`pnpm install --frozen-lockfile`、`bun install --frozen-lockfile`）で行う。

- 実現する: [pinned-dependencies](../../principles/dependencies/pinned-dependencies.md)
- 判定:
  - ロックファイルがリポジトリに無いか、種類の違うロックファイルが並んでいる。
  - CI の導入が、ロックファイルを更新しうる形（`npm install`、`--no-frozen-lockfile`）で行われている。
