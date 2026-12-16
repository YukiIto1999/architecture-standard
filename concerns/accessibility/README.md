# accessibility

accessibility は、障害のある人を含む誰もが使えるよう、UI と配る文書がどの基準を満たすかを決める規範のグループで、入力の手段（キーボード、ポインター、支援技術）や知覚の違いによらず、UI を操作し識別できることを保証する。
利用者の操作への応え方は [interaction](../interaction/README.md)、画面に見せるものは [presentation](../presentation/README.md) が扱う。

画面の基準は WCAG 2.2 の適合レベル AA を参照によって採用し、基準の本文はここにコピーしない。

- 対象: 障害のある人を含む誰もが UI と配る文書を操作し識別できること
- 前提: `UI: ターミナル / GUI`

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [障害のある人からの個別の求めを受ける窓口と、UI で行えない手続きを別の手段で行う手順を、基準への適合とは別に用意する](./accommodation-requests.md) | 必須 | `法令や契約の要求: あり` で、要求が障害のある人の個別の求めへの対応を含むシステム。 |
| [法令や契約によるアクセシビリティの要求は、市場、対象、立場、適用日から適用される要求とバージョンを先に判定して記録し、その要求を満たしてから提供する](./mandated-conformance.md) | 必須 | `法令や契約の要求: あり` で、要求がアクセシビリティを含みうる UI。 |
| [利用者に配る文書は、システムに画面があるかどうかにかかわらず、構造と代替テキストと読み順を付けて支援技術で読めることを確かめる](./accessible-documents.md) | 既定 | `利用者: 特定の人 / 不特定多数` で、システムか所有者が利用者に文書を配る。 |
| [CJK の文字のコントラストは、大きな文字の値ではなく通常の文字の値を既定で満たす](./cjk-text-contrast.md) | 既定 | `UI: GUI` で CJK の文字を表示し、[wcag-conformance](./wcag-conformance.md) が適用されるシステム。 |
| [すべての操作にキーボードで到達できるようにしてフォーカスを抜けられない場所に閉じ込めず、自前のコンポーネントのキーボード操作は慣習のパターンに合わせ、閉じたときはフォーカスを起点へ戻す](./keyboard-operation.md) | 既定 | `利用者: 特定の人 / 不特定多数`、`UI: ターミナル / GUI`。 |
| [他者が使う画面は WCAG 2.2 の適合レベル AA を満たし、自動検査に手作業と支援技術での確認を加えて確かめる](./wcag-conformance.md) | 既定 | `利用者: 特定の人 / 不特定多数`、`UI: GUI`。 |

### 手段

- [keyboard-operation](./keyboard-operation.md)
  - [見た目の値はデザイントークンに集め、振る舞いはヘッドレスのコンポーネントに置く](../../means/skeleton/surfaces/viewer/layout.md#見た目の値はデザイントークンに集め振る舞いはヘッドレスのコンポーネントに置く)（means/skeleton/surfaces/viewer/layout.md）
  - [アクセシビリティは、axe の自動検査と Playwright の実測を描画の状態ごとに行う](../../means/typescript/inspection.md#アクセシビリティはaxe-の自動検査と-playwright-の実測を描画の状態ごとに行う)（means/typescript/inspection.md）
- [wcag-conformance](./wcag-conformance.md)
  - [アクセシビリティは、axe の自動検査と Playwright の実測を描画の状態ごとに行う](../../means/typescript/inspection.md#アクセシビリティはaxe-の自動検査と-playwright-の実測を描画の状態ごとに行う)（means/typescript/inspection.md）

<!-- generated:end -->
