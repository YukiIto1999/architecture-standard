# accessibility

accessibility は、誰もが使える面にするために何を満たすかを決める規範の群で、利用者面が入力の手段（keyboard、pointer、支援技術）と知覚の違いによらず、操作と識別ができることを保証する。
[experience](../experience/README.md) の最低保証である。

視覚的な UI の基準は WCAG 2.2 の適合レベル AA を参照で採用し、基準の本文はここに写さない。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [法令や契約が適合を求める利用者面は、求められた基準を満たしてから提供する](./mandated-conformance.md) | 必須 | `法令や契約の要求: あり` で、その要求が accessibility の基準への適合を求める利用者面。 |
| [CJK の文字の対比は、大きな文字の値でなく通常の文字の値を既定で満たす](./cjk-text-contrast.md) | 既定 | CJK の文字を表示する visual UI で、[wcag-conformance](./wcag-conformance.md) が効く系。 |
| [すべての操作に keyboard で届かせ、フォーカスを閉じ込めない](./keyboard-operation.md) | 既定 | `利用者: 限られた組織の人 / 不特定` の利用者面。 |
| [他者が使う視覚的な UI は、WCAG 2.2 の適合レベル AA を満たす](./wcag-conformance.md) | 既定 | `利用者: 限られた組織の人 / 不特定` の visual UI（viewer、拡張の UI）。 |

### 手段

- [keyboard-operation](./keyboard-operation.md)
  - [accessibility は、axe の機械判定と Playwright の実測を描画の状態ごとに行う](../../languages/typescript/inspection.md#accessibility-はaxe-の機械判定と-playwright-の実測を描画の状態ごとに行う)（languages/typescript/inspection.md）
  - [見た目の値は design tokens に集め、振る舞いは headless の部品に置く](../../structure/surfaces/viewer/layout.md#見た目の値は-design-tokens-に集め振る舞いは-headless-の部品に置く)（structure/surfaces/viewer/layout.md）
- [wcag-conformance](./wcag-conformance.md)
  - [accessibility は、axe の機械判定と Playwright の実測を描画の状態ごとに行う](../../languages/typescript/inspection.md#accessibility-はaxe-の機械判定と-playwright-の実測を描画の状態ごとに行う)（languages/typescript/inspection.md）

<!-- generated:end -->
