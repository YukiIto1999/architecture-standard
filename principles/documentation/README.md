# documentation

documentation が守るのは、読み手が現在の意味と判断の理由を、一つの正本から食い違い無く辿れることである。これが壊れると、同じ情報の複製が食い違って古い説明が現在の仕様として読まれ、理由の分からない選択が覆されるか、覆すべき選択が残り続ける。
最適化するのは、正本を保つ手間と読み手が読む量の少なさである。情報は同じ変更で更新される置き場に一度だけ置き、文書はコードとテストで表せない理由と読者向けの説明だけを持ち、読み手の判断を変えない記述を置かない。

- 対象: 文書と決定の記録の置き場と書き方

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 判断の理由と既定からの逸脱を、どこにどう残すか。 | [判断の理由はコミットとコードの注釈に置き、今も適用されている既定からの逸脱だけを、システムの性質と同じ一か所に現在の一覧として保つ](./decision-records.md) | 既定 | `寿命: 期限つき / 継続する` |
| プロジェクトの中の情報を、種類ごとにどこを正本にして置くか。 | [情報は種類ごとに決めた一つの正本に置き、他の場所は投影か参照にする](./information-owners.md) | 既定 | 常に |
| 作業で得た教訓、採用、事実を、プロジェクト、標準、開発環境、記憶のどこに書くか。 | [教訓、採用、事実は、それが通用する範囲の置き場に書き、広い置き場から狭い置き場の存在を前提にしない](./information-scope.md) | 既定 | 常に |
| 読み手のいる文書に、何を書き、何を書かないか。 | [文書には読み手の判断と行動に要る記述だけを置き、禁止には代わりの手段を添え、強調は少数の文に限る](./minimal-high-signal.md) | 既定 | 常に |
| 配布するものの利用者向けの文書を、どの言語で正本にするか。 | [配布するものの利用者向けの文書は英語を正本にし、訳は同じ変更で合わせる](./published-docs-in-english.md) | 既定 | `外部の利用者: いる` |
| 日本語のラベルと文書の文を、どの文末と行の形で書くか。 | [日本語のラベルは体言止めで句読点を付けず、文書の文は句点で終わる一文一行で書く](./sentence-endings.md) | 既定 | 常に |
| 継続する読み手の文書と作業の記録を、どう分けて置くか。 | [継続する読み手の文書と作業の記録を分け、作業の記録は保守の対象にしない](./separate-document-types.md) | 既定 | `寿命: 期限つき / 継続する` |
| 利用者向けの手順書とヘルプの手順と注意を、どう書くか。 | [利用者向けの手順書とヘルプは 1 ステップに一つの操作で番号を振り、注意はリスクの重さで段階を分けて該当するステップの前に置く](./user-procedure-docs.md) | 既定 | 常に |

### 手段

- [decision-records](./decision-records.md)
  - [継続する読み手の文書はルートの docs に、作業の記録はチェックアウトの中のバージョン管理しない work に置く](../../means/skeleton/README.md#継続する読み手の文書はルートの-docs-に作業の記録はチェックアウトの中のバージョン管理しない-work-に置く)（means/skeleton/README.md）
- [information-owners](./information-owners.md)
  - [仕様の正本にした形式モデルは、規則を持つ単位の `spec/` に、導いた図、表、シナリオと並べて置き、テストからだけ参照する](../../means/skeleton/core/layout.md#仕様の正本にした形式モデルは規則を持つ単位の-spec-に導いた図表シナリオと並べて置きテストからだけ参照する)（means/skeleton/core/layout.md）
  - [routes は生成した接続を登録するだけにし、マッピングを重ねない](../../means/skeleton/surfaces/server/layout.md#routes-は生成した接続を登録するだけにしマッピングを重ねない)（means/skeleton/surfaces/server/layout.md）
  - [状態は正本の所在と寿命で分けて置く](../../means/skeleton/surfaces/viewer/layout.md#状態は正本の所在と寿命で分けて置く)（means/skeleton/surfaces/viewer/layout.md）
- [information-scope](./information-scope.md)
  - [同じ所有者のプロジェクトは同じ deploy の形を使い、各プロジェクトのデプロイの宣言はそのプロジェクトの中に置く](../../means/skeleton/deploy/layout.md#同じ所有者のプロジェクトは同じ-deploy-の形を使い各プロジェクトのデプロイの宣言はそのプロジェクトの中に置く)（means/skeleton/deploy/layout.md）
- [sentence-endings](./sentence-endings.md)
  - [ドキュメントコメントは存在を一律に強制せず、書いたコメントの形をアナライザーで検査する](../../means/csharp/conventions.md#ドキュメントコメントは存在を一律に強制せず書いたコメントの形をアナライザーで検査する)（means/csharp/conventions.md）
  - [段落の中の行は軟らかい改行でつなぎ、硬い改行を使わない](../../means/markdown.md#段落の中の行は軟らかい改行でつなぎ硬い改行を使わない)（means/markdown.md）
- [separate-document-types](./separate-document-types.md)
  - [継続する読み手の文書はルートの docs に、作業の記録はチェックアウトの中のバージョン管理しない work に置く](../../means/skeleton/README.md#継続する読み手の文書はルートの-docs-に作業の記録はチェックアウトの中のバージョン管理しない-work-に置く)（means/skeleton/README.md）

<!-- generated:end -->
