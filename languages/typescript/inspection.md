# inspection

TypeScript の検査の手段を置く。個々の規範の破れを見つける検査は、その手段の判定に書く。

## Vite+ は built-in のコマンドだけを Nx の target から呼び、部品の設定を vite.config.ts に集める

task の定義、依存の順序、cache は [nx](../../tools/build/nx.md) が持ち、[vite-plus](./vite-plus.md) の `vp run` と `vite.config.ts` の `run` block を task の編成に使わない。使うと task の正本が二つになる。
部品の設定は `vite.config.ts` の `lint`、`fmt`、`test` の block に置き、部品ごとの設定ファイルを置かない。プロジェクトの devDependency の `vp` を呼び、global の `vp` CLI と `vp env` を前提にしない。

- 実現する: [consistent-patterns](../../norms/code/consistent-patterns.md)
- 判定:
  - `vp run` か `vite.config.ts` の `run` block に、task の依存か順序が定義されている。
  - `.oxlintrc.json`、`.oxfmtrc.json`、`vitest.config.ts` などの部品ごとの設定ファイルがある。
  - 検証入口か Nx の target が、global の `vp` か `vp env` に依っている。

## 型検査は TypeScript の tsc で行い、型検査と lint の警告を検証入口でエラーにする

検証入口は TypeScript の `tsc --noEmit` を実行する。`vp check` の型検査は TypeScript の移植（[tsrs](./tsrs.md)）が行うので、型検査の正本にはしない。

- 実現する: [machine-enforced-constraints](../../norms/verification/machine-enforced-constraints.md)
- 判定:
  - tsconfig で `strict`、`noUncheckedIndexedAccess`、`exactOptionalPropertyTypes` のどれかが無効になっている。
  - `vp check` の診断だけで型検査を済ませているか、`tsc` で emit している。
  - lint を型情報なしで実行しているか、警告を検証入口で通している。

## テストのファイルの集合を一つに定め、製品のコードの検査から外す

テストのファイルは、テストの runner が発見するファイルと、プロジェクトが構造検査の設定に列挙したテストの支援のファイルである。それ以外が製品のコードである。呼び出し位置の検査、host API の lint、`unwrap` の検査など、テストを除外する検査は全てこの一つの集合を使う。

- 実現する: [consistent-patterns](../../norms/code/consistent-patterns.md)
- 判定: 構造検査、lint の override、runner の設定が、別々の集合をテストとして扱っているか、runner が発見しない支援のファイルが列挙されていない。

## 依存の向きと公開面は、解決した import の edge に規則を当てて止める

[typescript-compiler-api](./typescript-compiler-api.md) の構造検査で、import 宣言と export 宣言のモジュール specifier を採用している TypeScript の解決規則でファイルへ解決し、別名、再輸出、パッケージの公開面を経た参照も同じ edge として扱う。edge は型だけの import と実行時の import に分け、[skeleton](../../structure/skeleton.md) の依存表から生成した許可の edge と照合する。import を介さない参照（global の API）は lint の `no-restricted-*` が扱う。

- 実現する: [stable-abstract-dependencies](../../norms/modularity/stable-abstract-dependencies.md)
- 前提: 層や root を持つリポジトリ。
- 判定:
  - 許可の edge に無い import を構造検査が拒否しない。
  - ビルドとテストのソース依存が製品の成果物の依存の閉包に入っても、構造検査が失敗しない。

## 環境変数は設定を解決する一つのモジュールでだけ読む

構造検査で、設定を解決するモジュールの外の参照を拒む。Vite が埋め込む `import.meta.env` の値もビルド時の設定の源として同じモジュールで読む。道具が慣習として読む値は対象にしない。

- 実現する: [single-config-source](../../norms/configuration/single-config-source.md)
- 判定: 設定を解決するモジュールの外で、`process.env` か `import.meta.env` を読んでいる。

## 大きさと複雑さのしきい値を lint で止め、緩めるときは理由を残す

oxlint の `max-lines`、`max-lines-per-function`、`max-depth` と、[eslint-plugin-sonarjs](./eslint-plugin-sonarjs.md) の `sonarjs/cognitive-complexity` を使う。既存の違反の抑止は、その関数の直前の理由つきの `oxlint-disable-next-line` に限り、`reportUnusedDisableDirectives` をエラーにして、直した後に残った抑止で検証入口を止める。既定から緩めたしきい値は逸脱として、理由と見直しの契機を残す。

- 実現する: [split-by-cohesion](../../norms/code/split-by-cohesion.md)
- 前提: 手で書く TypeScript のコード。生成物は対象にしない。
- 判定:
  - oxlint の `complexity`（cyclomatic complexity を測る別の尺度）を有効にしている。
  - ファイル単位の抑止か、理由の無い `oxlint-disable-next-line` がある。`reportUnusedDisableDirectives` がエラーになっていない。
  - 既定から緩めたしきい値に、理由と見直しの契機が無い。

## 汎用名を oxlint の id-denylist で拒む

汎用名は [oxlint](./oxlint.md) の `id-denylist` の一覧で止める。

- 実現する: [restrict-generic-names](../../norms/naming/restrict-generic-names.md)
- 判定: `id-denylist` の一覧が空である。

## viewer と extension では、console の出力を oxlint で止めて観測を telemetry の port から出す

`no-console` は viewer と extension で有効にし、telemetry の port の adapter だけを外す。人が読む CLI の出力層は対象にしない。

- 実現する: [structured-events](../../norms/observability/structured-events.md)
- 判定: viewer か extension のコードで、telemetry の port の外から `console` に出力している。

## 未使用のファイル、export、依存を、entry からの到達可能性で止める

[knip](./knip.md) を使う。局所の参照数では、相互に参照し合う孤立した島を見つけられない。

- 実現する: [no-speculation](../../norms/scope/no-speculation.md)
- 前提: entry を宣言できるパッケージ。
- 判定: knip の entry が設定に宣言されていないか、検出が検証入口を止めない。

## TypeScript が所有する公開面の仕様は cucumber-js で一度だけ実行し、binding を突き合わせる

[cucumber-js](./cucumber-js.md) を使い、feature の step、step binding、それが呼ぶ公開面の操作の三つの一覧を実体から導いて突き合わせる検査を、実装と同じ検証入口に置く。公開面を他の言語（core の Rust など）が所有するなら、Vitest を使っていても cucumber-js は要らない。

- 実現する: [executable-specification](../../norms/verification/executable-specification.md)、[enumerate-required-elements](../../norms/verification/enumerate-required-elements.md)
- 前提: TypeScript の実装単位が、業務語彙の scenario で検証される公開面を所有し、[executable-specification](../../norms/verification/executable-specification.md) が Gherkin を選ぶ系である。
- 判定:
  - 他の言語の実行系で実行する scenario を、cucumber-js でも実行している。
  - feature、step binding、公開面の対応の欠落か余剰を、突き合わせの検査が失敗にしない。

## カバレッジは branch まで数え、未実行の箇所を探すために読む

[vitest](./vitest.md) のカバレッジを使う。

- 実現する: [coverage-and-mutation-as-leads](../../norms/verification/coverage-and-mutation-as-leads.md)
- 判定:
  - カバレッジの下限で検証入口かリリースを止めている。
  - line だけを数え、実行した行の中の未実行の分岐が見えない。

## mutation の report は、原因を確かめてから未検出として扱う

[mutator](./mutator.md) の report の `Survived` と `NoCoverage` には、テストの不足のほか、分析が成り立たなかった変異、型として成立しない変異、等価な変異が混ざりうる。被覆するテストが実行されたことと、変異が型として成立することを確かめたものだけを未検出として扱い、report、要約、log、終了 status は生のまま残す。

- 実現する: [coverage-and-mutation-as-leads](../../norms/verification/coverage-and-mutation-as-leads.md)
- 判定:
  - 変異の型検査を無効にした実行の結果を使っているか、`Survived` と `NoCoverage` の件数をそのまま未検出として数えている。
  - 道具の承認機能で status を書き換えているか、品質 gate（score や生存数のしきい値）で終了 status を失敗にしている。

## 継続するブラウザの検査は Playwright Test に直接書き、結果は web-first assertion で待つ

[playwright](./playwright.md) の Playwright Test に操作と assertion を直接書き、Gherkin から変換する層を置かない。locator は role、label、text で一意に決める。

- 実現する: [deterministic-tests](../../norms/verification/deterministic-tests.md)
- 前提: 継続して守る UI の経路がある viewer。
- 判定: 固定の待機（`waitForTimeout` など）で結果を待っているか、CSS の構造に依存した locator で要素を選んでいる。

## 表示までの時間は、ブラウザで入力と表示の時刻を測る integration のテストで判定する

Playwright でブラウザに入力し、状態や feedback が表示された時刻を測る。

- 実現する: [immediate-feedback](../../norms/experience/immediate-feedback.md)
- 判定:
  - handler の起動やサーバーの完了の時刻を、表示の時刻として扱っている。
  - 表示時刻の計測を、e2e の smoke に加えている。

## visual の baseline 画像は実行環境の指紋と組で版管理し、指紋が違えば比較しない

baseline 画像（または同じ環境を使う画像の集合）は、実行 image の digest、OS、arch、hardware rendering の分類、Playwright とブラウザの版、headless mode、font manifest の digest、viewport の metadata と組で版管理する。metadata と現在の環境を同じ canonical serialization から指紋にし、`toHaveScreenshot` の前に照合する。指紋が無いと、baseline との差が環境の差か退行かを判別できない。

- 実現する: [environment-bound-baselines](../../norms/verification/environment-bound-baselines.md)
- 前提: visual の差分を継続して検査する場合。
- 判定:
  - metadata の無い baseline 画像があるか、metadata が上の項目のどれかを欠く。
  - 指紋が一致しないまま screenshot を比較している。
  - 画像か metadata の片方だけを更新しているか、その更新をレビューせずに取り込んでいる。
  - baseline を新しく作っただけの実行（`--update-snapshots=missing` など）を、visual の合格に数えている。

## accessibility は、axe の機械判定と Playwright の実測を描画の状態ごとに行う

実ブラウザの描画で [axe-core-playwright](./axe-core-playwright.md) を操作の後の各状態に適用し、axe が判定し切れないもの（keyboard の到達性、pointer target の大きさ、例外を含む contrast）を Playwright の操作と表示後の値の実測で確かめる。コンポーネントと page の描画は integration、route と実際の応答を通す性質は e2e に置く（[test-scope-by-failure-causes](../../norms/verification/test-scope-by-failure-causes.md)）。

- 実現する: [wcag-conformance](../../norms/accessibility/wcag-conformance.md)、[keyboard-operation](../../norms/accessibility/keyboard-operation.md)
- 判定:
  - 操作の後の状態に axe を適用していないか、違反が検証入口を止めない。layout と style を計算しない描画の代替で、focus、contrast、pointer target を検査している。
  - pointer target の大きさや contrast を、表示後の値でなく設計の値で判定しているか、対象と理由の無い例外で検査から外している。
  - 機械検査の通過だけで accessibility を満たしたとしている。
