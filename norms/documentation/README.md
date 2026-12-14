# documentation

documentation は、文書と決定の記録をどこにどう置くかを決める規範の群である。
情報は種類と通用する範囲ごとに一つの正本に置き、文書はコードとテストで表せない理由と読者向けの説明だけを持つ。
判断の理由は Git のコミットとコードの注釈に置き、今も効く既定からの逸脱だけを現在の一覧として保つ。

Git のコミットの件名と文末の形は、揃っていることに価値がある約束で、[consistent-patterns](../code/consistent-patterns.md) を実現する既定のやり方として置く。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [Git のコミットの件名には、変更の対象と、そこで成り立つ結果を書く](./commit-purpose.md) | 既定 | Git のコミットの件名に効く。 |
| [判断の理由は Git のコミットとコードの注釈に置き、今も効く既定からの逸脱だけを、系の性質と同じ一か所に現在の一覧として保つ](./decision-records.md) | 既定 | `寿命: 期限つき / 継続する`。 |
| [情報は種類ごとに決めた一つの正本に置き、他の場所は投影か参照にする](./information-owners.md) | 既定 | 表の置き場を持たないプロジェクト（テストを持たない使い捨ての道具など）では、その行は非適用であり、最も近い置き場で足りる。 |
| [教訓、採用、事実は、それが通用する範囲の置き場に書き、広い置き場から狭い置き場の存在を前提にしない](./information-scope.md) | 既定 | プロジェクト、標準、開発環境の設定、エージェントの記憶のうち、二つ以上の置き場を使う作業に効く。 |
| [文書には読み手の判断と行動に要る記述だけを置き、禁止には代わりの手段を添え、強調は少数の文に限る](./minimal-high-signal.md) | 既定 | 読み手のいる文書（README、継続する読み手の文書、エージェントへの指示）に効く。 |
| [日本語のラベルは体言止めで句読点を付けず、文書の文は句点で終わる一文一行で書く](./sentence-endings.md) | 既定 | 日本語で書く記述に効き、type のような接頭辞を持つ件名では接頭辞の後に効く。 |
| [継続する読み手の文書と作業の記録を分け、作業の記録は保守の対象にしない](./separate-document-types.md) | 既定 | `寿命: 期限つき / 継続する`。 |

### 手段

- [information-owners](./information-owners.md)
  - [routes は生成した接続を登録するだけにし、写像を重ねない](../../structure/surfaces/server/layout.md#routes-は生成した接続を登録するだけにし写像を重ねない)（structure/surfaces/server/layout.md）
  - [状態は正本の所在と寿命で分けて置く](../../structure/surfaces/viewer/layout.md#状態は正本の所在と寿命で分けて置く)（structure/surfaces/viewer/layout.md）
- [information-scope](./information-scope.md)
  - [同じ主体のプロジェクトは同じ deploy の形を使い、各プロジェクトの配備の宣言はそのプロジェクトの中に置く](../../structure/deploy/layout.md#同じ主体のプロジェクトは同じ-deploy-の形を使い各プロジェクトの配備の宣言はそのプロジェクトの中に置く)（structure/deploy/layout.md）
- [sentence-endings](./sentence-endings.md)
  - [ドキュメントコメントの要否はレビューで決め、存在を一律に強制せず、書いたコメントの形を analyzer で検査する](../../languages/csharp/conventions.md#ドキュメントコメントの要否はレビューで決め存在を一律に強制せず書いたコメントの形を-analyzer-で検査する)（languages/csharp/conventions.md）

<!-- generated:end -->
