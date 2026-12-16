# accessibility

accessibility が守るのは、障害のある人を含む誰もが、入力の手段（キーボード、ポインター、支援技術）や知覚の違いによらず、UI を操作し識別でき、配られた文書を読めることである。これが壊れると、使えない人が手続きから締め出され、法令か契約が求める基準や配慮に違反しうる。
最適化するのは、基準を満たすための検査と確認の手間を、主要な流れと変えた箇所に集めることである。

- 対象: 障害のある人を含む誰もが UI と配る文書を操作し識別できること（利用者の操作への応え方は interaction、画面に見せるものの選び方は presentation）
- 前提: `UI: ターミナル / GUI` か `利用者: 特定の人 / 不特定多数`

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 障害のある人の個別の求めと、UI で行えない手続きを、どう受けてどう行うか。 | [障害のある人からの個別の求めを受ける窓口と、UI で行えない手続きを別の手段で行う手順を、基準への適合とは別に用意する](./accommodation-requests.md) | 必須 | `法令や契約の要求: あり` |
| 法令や契約が求めるアクセシビリティの要求を、どう判定し、どう満たして示すか。 | [法令や契約によるアクセシビリティの要求は、市場、対象、立場、適用日から適用される要求とバージョンを判定して記録し、提供する UI はその要求を満たす](./mandated-conformance.md) | 必須 | `法令や契約の要求: あり` |
| 利用者に配る文書を、支援技術で読めるようにどう作るか。 | [利用者に配る文書は、システムに画面があるかどうかにかかわらず、構造と代替テキストと読み順を付けて支援技術で読めるようにする](./accessible-documents.md) | 既定 | `利用者: 特定の人 / 不特定多数` |
| キーボードだけでの操作、自前のコンポーネントのキー操作、フォーカスの行き先をどう作るか。 | [すべての操作にキーボードで到達できるようにしてフォーカスを抜けられない場所に閉じ込めず、自前のコンポーネントのキーボード操作は慣習のパターンに合わせ、閉じたときはフォーカスを起点へ戻す](./keyboard-operation.md) | 既定 | `利用者: 特定の人 / 不特定多数`、`UI: ターミナル / GUI` |
| 他者が使う画面が、どの基準のどの水準を満たすか。 | [他者が使う画面は、自動検査で見つからない達成基準を含めて、採用した画面の基準の水準を満たす](./screen-accessibility.md) | 既定 | `利用者: 特定の人 / 不特定多数`、`UI: GUI` |

### 手段

- [accessible-documents](./accessible-documents.md)
  - [配る PDF はタグ付き PDF として構造を保つ設定で書き出し、文字を画像にしない](../../means/pdf.md#配る-pdf-はタグ付き-pdf-として構造を保つ設定で書き出し文字を画像にしない)（means/pdf.md）
  - [Web ページとして配る文書には WCAG 2.2 の AA を直接適用し、Web でない文書には WCAG2ICT を手引きに使う](../../means/wcag.md#web-ページとして配る文書には-wcag-22-の-aa-を直接適用しweb-でない文書には-wcag2ict-を手引きに使う)（means/wcag.md）
- [keyboard-operation](./keyboard-operation.md)
  - [自前のコンポーネントのキーボード操作は WAI-ARIA Authoring Practices のパターンに合わせる](../../means/html.md#自前のコンポーネントのキーボード操作は-wai-aria-authoring-practices-のパターンに合わせる)（means/html.md）
  - [見た目の値はデザイントークンに集め、振る舞いはヘッドレスのコンポーネントに置く](../../means/skeleton/surfaces/viewer/layout.md#見た目の値はデザイントークンに集め振る舞いはヘッドレスのコンポーネントに置く)（means/skeleton/surfaces/viewer/layout.md）
  - [アクセシビリティは、axe の自動検査と Playwright の実測を描画の状態ごとに行う](../../means/typescript/inspection.md#アクセシビリティはaxe-の自動検査と-playwright-の実測を描画の状態ごとに行う)（means/typescript/inspection.md）
- [screen-accessibility](./screen-accessibility.md)
  - [画面の文書の内容の言語は `lang` で宣言し、テンプレートの既定の値のまま残さない](../../means/html.md#画面の文書の内容の言語は-lang-で宣言しテンプレートの既定の値のまま残さない)（means/html.md）
  - [アクセシビリティは、axe の自動検査と Playwright の実測を描画の状態ごとに行う](../../means/typescript/inspection.md#アクセシビリティはaxe-の自動検査と-playwright-の実測を描画の状態ごとに行う)（means/typescript/inspection.md）
  - [画面は WCAG 2.2 の AA の達成基準を満たし、例外は達成基準と例外の名で示す](../../means/wcag.md#画面は-wcag-22-の-aa-の達成基準を満たし例外は達成基準と例外の名で示す)（means/wcag.md）
  - [CJK の文字のコントラストは、大きな文字に当たる大きさを決めるまで、大きな文字の値ではなく通常の文字の値で満たす](../../means/wcag.md#cjk-の文字のコントラストは大きな文字に当たる大きさを決めるまで大きな文字の値ではなく通常の文字の値で満たす)（means/wcag.md）

<!-- generated:end -->
