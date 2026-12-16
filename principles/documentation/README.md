# documentation

documentation は、文書と決定の記録をどこにどう置き、どう書くかを決める規範のグループである。
情報は種類と通用する範囲ごとに一つの正本に置き、文書はコードとテストで表せない理由と読者向けの説明だけを持つ。
判断の理由は Git のコミットとコードの注釈に置き、今も適用されている既定からの逸脱だけを現在の一覧として保つ。
配布するものの利用者向けの文書は英語を正本にし、利用者向けの手順書は 1 ステップに一つの操作で書く。

文末の形は、揃っていることに価値がある規約で、[consistent-patterns](../code/consistent-patterns.md) を実現する既定のやり方として置く。Git のコミットの件名の書き方は、[Git](../../means/git.md) の採用ファイルの手段で定める。

- 対象: 文書と決定の記録の置き場と書き方（UI の操作手順の文書は interaction）

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [判断の理由は Git のコミットとコードの注釈に置き、今も適用されている既定からの逸脱だけを、システムの性質と同じ一か所に現在の一覧として保つ](./decision-records.md) | 既定 | `寿命: 期限つき / 継続する`。 |
| [情報は種類ごとに決めた一つの正本に置き、他の場所は投影か参照にする](./information-owners.md) | 既定 | 表の置き場を持たないプロジェクト（テストを持たない使い捨てのツールなど）では、その行は非適用であり、最も近い置き場で足りる。 |
| [教訓、採用、事実は、それが通用する範囲の置き場に書き、広い置き場から狭い置き場の存在を前提にしない](./information-scope.md) | 既定 | プロジェクト、標準、開発環境の設定、エージェントの記憶のうち、二つ以上の置き場を使う作業に適用される。 |
| [文書には読み手の判断と行動に要る記述だけを置き、禁止には代わりの手段を添え、強調は少数の文に限る](./minimal-high-signal.md) | 既定 | 読み手のいる文書（README、継続する読み手の文書、エージェントへの指示）に適用される。 |
| [配布するものの利用者向けの文書は英語を正本にし、訳は同じ変更で合わせる](./published-docs-in-english.md) | 既定 | `外部の利用者: いる`。 |
| [日本語のラベルは体言止めで句読点を付けず、文書の文は句点で終わる一文一行で書く](./sentence-endings.md) | 既定 | 日本語で書く記述に適用され、`type` のような接頭辞を持つ件名では接頭辞の後の部分に適用される。 |
| [継続する読み手の文書と作業の記録を分け、作業の記録は保守の対象にしない](./separate-document-types.md) | 既定 | `寿命: 期限つき / 継続する`。 |

### 手段

- [decision-records](./decision-records.md)
  - [既存の構成が下の置き方と違えば、規範に反する差と手段だけの差を分け、手段だけの差は揃える便益とコストを比べてから揃えるか残すかを決める](../../means/skeleton/README.md#既存の構成が下の置き方と違えば規範に反する差と手段だけの差を分け手段だけの差は揃える便益とコストを比べてから揃えるか残すかを決める)（means/skeleton/README.md）
- [information-owners](./information-owners.md)
  - [routes は生成した接続を登録するだけにし、マッピングを重ねない](../../means/skeleton/surfaces/server/layout.md#routes-は生成した接続を登録するだけにしマッピングを重ねない)（means/skeleton/surfaces/server/layout.md）
  - [状態は正本の所在と寿命で分けて置く](../../means/skeleton/surfaces/viewer/layout.md#状態は正本の所在と寿命で分けて置く)（means/skeleton/surfaces/viewer/layout.md）
- [information-scope](./information-scope.md)
  - [同じ所有者のプロジェクトは同じ deploy の形を使い、各プロジェクトのデプロイの宣言はそのプロジェクトの中に置く](../../means/skeleton/deploy/layout.md#同じ所有者のプロジェクトは同じ-deploy-の形を使い各プロジェクトのデプロイの宣言はそのプロジェクトの中に置く)（means/skeleton/deploy/layout.md）
- [sentence-endings](./sentence-endings.md)
  - [ドキュメントコメントの要否はレビューで決め、存在を一律に強制せず、書いたコメントの形をアナライザーで検査する](../../means/csharp/conventions.md#ドキュメントコメントの要否はレビューで決め存在を一律に強制せず書いたコメントの形をアナライザーで検査する)（means/csharp/conventions.md）

<!-- generated:end -->
