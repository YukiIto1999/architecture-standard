# verification

verification は、何をどの技法とどの期待値で確かめ、何を受入の判定に使うかを決める規範の群である。

検証は次の四つの問いに答える。
最初の問いは [requirements](../requirements/README.md) が持ち、この群は残りの三つと、重さと待ち時間の規律を置く。
検証義務の決め方、判定を得る時点、止める条件は [process/verification](../../process/verification.md) が持つ。
作業者が判定器と受入の観測をどう扱うかは、作業の規律の [protected-judges](../../process/rules/protected-judges.md) と [user-facing-acceptance](../../process/rules/user-facing-acceptance.md) が持つ。

| 問い | 何で答えるか |
|---|---|
| 仕様は目的を表しているか | 目的から挙げた成功と拒否の例で、不足と過剰を探す（[specification-quality](../requirements/specification-quality.md)） |
| 実装は仕様に適合するか | 性質ごとに判定できる最も内側の手段（型、静的検査、実行テスト、計測）と、公開の振る舞いを単位にしたテスト |
| 検査は意味のある誤りを見分けるか | 実装と別の出所から実装の前に決めた期待値と、判定器が小さな誤実装で落ち、仕様が許す振る舞いでは落ちないことの確認 |
| 実行は成立したか | 受け入れる内容に対して、出所を示さずに変更が書き換えていない判定器で、選んだ検査が判定まで至ったことと、結果が揺れないこと |

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [テストは使う側から実装より先に書き、公開の振る舞いを単位にして、性質を壊しうる原因を含む最も小さい範囲で確かめ、安全網の無い範囲は変える前に現行の振る舞いを固定する](./behavioral-safety-net.md) | 既定 | 自動テストを置く場面。 |
| [検証の技法は確かめる性質と入力の領域から選び、入力は有効と拒否の領域を別々に生成し、状態を持つ対象は参照モデルに対する操作列で確かめる](./choose-technique-by-property.md) | 既定 | 型か実行テストで確かめる性質の技法を選ぶときに効く。 |
| [業務の受入条件は、拒否と境界値を含めて、テストの前に期待結果を決めた実行可能な例に書き、修正では同じ例を更新する](./executable-specification.md) | 既定 | `利用者: 限られた組織の人 / 不特定` で、業務の利害関係者と受入条件を合意する系。 |
| [自動の検証が覆わない欠陥は目的を定めた探索で探し、見つけた欠陥と反例は直していない版で落ちる破った性質の検査として固定する](./exploratory-testing.md) | 既定 | 探索は、利用者が操作する面を足すか変える変更と、自動の検証が覆わない組合せが多い変更に効く。 |
| [期待値は、検証対象と別の方法で求める](./independent-oracle.md) | 既定 | すべての期待値に効く。 |
| [繰り返し破られた制約と破れると守るものが壊れる制約を判定できる最も内側の機械検査に固定し、要件が存在を定める要素は正本から導いた一覧と実在を突き合わせる](./machine-enforced-constraints.md) | 既定 | 検査を足すか外すかを決める場面。 |
| [テストは実行の順序と環境から独立して同じ結果を返すようにし、受け入れる内容で判定まで至ったと確かめられない検証は、合格にせず未確認として報告する](./no-vacuous-pass.md) | 既定 | 自動テストと、自動の検証の結果を報告するか、受入に使う場面。 |
| [検証の重さは、守る性質の影響、変更の取り返し、系の利用者と寿命に合わせ、変更ごとに待つ検証はその変更が触れる性質に限る](./proportional-verification.md) | 既定 | 検証の技法と段を選び、変更ごとの受入の深さを決める場面。 |
| [頼る判定器は、守る性質の違反で落ち、仕様が許す振る舞いでは落ちないことを確かめてから頼り、カバレッジと mutation の結果は判定器の弱さを探す手掛かりにして門や目標にしない](./test-reliability.md) | 既定 | 安全網として頼る判定器（リファクタリング、テストを減らす判断、移行の前）と、新しく足すか大きく変えた判定器。 |

### 手段

- [behavioral-safety-net](./behavioral-safety-net.md)
  - [配るなら、shell、native ライブラリ、その依存物を一組の成果物にし、開発環境の無い端末で確かめる](../../structure/runtimes/mobile/layout.md#配るならshellnative-ライブラリその依存物を一組の成果物にし開発環境の無い端末で確かめる)（structure/runtimes/mobile/layout.md）
  - [CLI の振る舞いは、呼び出しごとに stdout、stderr、終了 status、状態の変化を分けて確かめる](../../structure/surfaces/console/layout.md#cli-の振る舞いは呼び出しごとに-stdoutstderr終了-status状態の変化を分けて確かめる)（structure/surfaces/console/layout.md）
  - [size はテストが実際に使う資源で決め、同じテストを複数の size に置かない](../../structure/tests/layout.md#size-はテストが実際に使う資源で決め同じテストを複数の-size-に置かない)（structure/tests/layout.md）
  - [テストは確かめる性質を壊しうる原因の範囲で置き場を選ぶ](../../structure/tests/layout.md#テストは確かめる性質を壊しうる原因の範囲で置き場を選ぶ)（structure/tests/layout.md）
  - [性能の計測と構造の静的検査は、機能の合否のテストと別の区画に置く](../../structure/tests/layout.md#性能の計測と構造の静的検査は機能の合否のテストと別の区画に置く)（structure/tests/layout.md）
  - [一つの対象に閉じるダブルとフィクスチャはそのテストの近くに置き、共有するものは root の tests に置く](../../structure/tests/layout.md#一つの対象に閉じるダブルとフィクスチャはそのテストの近くに置き共有するものは-root-の-tests-に置く)（structure/tests/layout.md）
  - [root の tests は検証する対象の公開面だけを参照し、他の root と製品のコードはテストを参照しない](../../structure/tests/layout.md#root-の-tests-は検証する対象の公開面だけを参照し他の-root-と製品のコードはテストを参照しない)（structure/tests/layout.md）
- [executable-specification](./executable-specification.md)
  - [TypeScript が所有する公開面の仕様は cucumber-js で一度だけ実行し、binding を突き合わせる](../../languages/typescript/inspection.md#typescript-が所有する公開面の仕様は-cucumber-js-で一度だけ実行しbinding-を突き合わせる)（languages/typescript/inspection.md）
  - [業務の受入の例は conformance に置き、公開の入口越しに実行する](../../structure/tests/layout.md#業務の受入の例は-conformance-に置き公開の入口越しに実行する)（structure/tests/layout.md）
- [machine-enforced-constraints](./machine-enforced-constraints.md)
  - [Nullable を有効にし、コンパイラと analyzer の警告を検証の入口でエラーにする](../../languages/csharp/inspection.md#nullable-を有効にしコンパイラと-analyzer-の警告を検証の入口でエラーにする)（languages/csharp/inspection.md）
  - [共有の analyzer は Directory.Build.props から一度だけ取り込み、出荷する構成ごとに solution をビルドして確かめる](../../languages/csharp/inspection.md#共有の-analyzer-は-directorybuildprops-から一度だけ取り込み出荷する構成ごとに-solution-をビルドして確かめる)（languages/csharp/inspection.md）
  - [自作の analyzer と generator は netstandard2.0 の別プロジェクトにし、Analyzer として参照する](../../languages/csharp/inspection.md#自作の-analyzer-と-generator-は-netstandard20-の別プロジェクトにしanalyzer-として参照する)（languages/csharp/inspection.md）
  - [依存の向きと境界は ArchUnitNET の規則として検証の入口で実行する](../../languages/csharp/inspection.md#依存の向きと境界は-archunitnet-の規則として検証の入口で実行する)（languages/csharp/inspection.md）
  - [依存の向きは workspace の crate 依存で強制し、crate に乗らない規則は syn で検査する](../../languages/rust/inspection.md#依存の向きは-workspace-の-crate-依存で強制しcrate-に乗らない規則は-syn-で検査する)（languages/rust/inspection.md）
  - [workspace の lint をすべての member に継承させ、警告を検証入口で失敗にする](../../languages/rust/inspection.md#workspace-の-lint-をすべての-member-に継承させ警告を検証入口で失敗にする)（languages/rust/inspection.md）
  - [型検査は TypeScript の tsc で行い、型検査と lint の警告を検証入口でエラーにする](../../languages/typescript/inspection.md#型検査は-typescript-の-tsc-で行い型検査と-lint-の警告を検証入口でエラーにする)（languages/typescript/inspection.md）
  - [TypeScript が所有する公開面の仕様は cucumber-js で一度だけ実行し、binding を突き合わせる](../../languages/typescript/inspection.md#typescript-が所有する公開面の仕様は-cucumber-js-で一度だけ実行しbinding-を突き合わせる)（languages/typescript/inspection.md）
  - [機構は公開 domain と application だけを外へ見せ、業務と core を参照せず、機構のあいだを循環させない](../../structure/libs/layout.md#機構は公開-domain-と-application-だけを外へ見せ業務と-core-を参照せず機構のあいだを循環させない)（structure/libs/layout.md）
  - [compile 時の検査と生成の道具は libs の機構に置き、消費側のビルド設定の共通の入口で一度だけ取り込む](../../structure/libs/layout.md#compile-時の検査と生成の道具は-libs-の機構に置き消費側のビルド設定の共通の入口で一度だけ取り込む)（structure/libs/layout.md）
  - [検証は同じ task 名で、リポジトリの入口の一つのコマンドから走らせる](../../structure/skeleton.md#検証は同じ-task-名でリポジトリの入口の一つのコマンドから走らせる)（structure/skeleton.md）
  - [root をまたぐ依存の表を、root の tests の arch テストで検査する](../../structure/skeleton.md#root-をまたぐ依存の表をroot-の-tests-の-arch-テストで検査する)（structure/skeleton.md）
  - [性能の計測と構造の静的検査は、機能の合否のテストと別の区画に置く](../../structure/tests/layout.md#性能の計測と構造の静的検査は機能の合否のテストと別の区画に置く)（structure/tests/layout.md）
- [no-vacuous-pass](./no-vacuous-pass.md)
  - [継続するブラウザの検査は Playwright Test に直接書き、結果は web-first assertion で待つ](../../languages/typescript/inspection.md#継続するブラウザの検査は-playwright-test-に直接書き結果は-web-first-assertion-で待つ)（languages/typescript/inspection.md）
  - [visual の baseline 画像は実行環境の指紋と組で版管理し、指紋が違えば比較しない](../../languages/typescript/inspection.md#visual-の-baseline-画像は実行環境の指紋と組で版管理し指紋が違えば比較しない)（languages/typescript/inspection.md）
  - [size はテストが実際に使う資源で決め、同じテストを複数の size に置かない](../../structure/tests/layout.md#size-はテストが実際に使う資源で決め同じテストを複数の-size-に置かない)（structure/tests/layout.md）
- [proportional-verification](./proportional-verification.md)
  - [受入の入口は nx affected にし、task が読む入力を inputs に宣言して、選択と cache の鍵の両方に使う](../../tools/build/nx.md#受入の入口は-nx-affected-にしtask-が読む入力を-inputs-に宣言して選択と-cache-の鍵の両方に使う)（tools/build/nx.md）
  - [検査は依存を変えたとき、リリースの前、定期の三つの時点で動かす](../../tools/build/osv-scanner.md#検査は依存を変えたときリリースの前定期の三つの時点で動かす)（tools/build/osv-scanner.md）
- [test-reliability](./test-reliability.md)
  - [未実行の region を検証の見直しの手掛かりに読み、--fail-under を門にしない](../../languages/rust/cargo-llvm-cov.md#未実行の-region-を検証の見直しの手掛かりに読み--fail-under-を門にしない)（languages/rust/cargo-llvm-cov.md）
  - [report の status を分けて読み、未検出の件数を門にしない](../../languages/rust/cargo-mutants.md#report-の-status-を分けて読み未検出の件数を門にしない)（languages/rust/cargo-mutants.md）
  - [カバレッジは branch まで数え、未実行の箇所を探すために読む](../../languages/typescript/inspection.md#カバレッジは-branch-まで数え未実行の箇所を探すために読む)（languages/typescript/inspection.md）
  - [mutation の report は、原因を確かめてから未検出として扱う](../../languages/typescript/inspection.md#mutation-の-report-は原因を確かめてから未検出として扱う)（languages/typescript/inspection.md）

<!-- generated:end -->
