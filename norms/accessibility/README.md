# accessibility

accessibility は、誰もが使える面にするために何を満たすかを決める規範の群で、利用者面が入力の手段（keyboard、pointer、支援技術）と知覚の違いによらず、操作と識別ができることを保証する。
[experience](../experience/README.md) の最低保証である。

画面の基準は WCAG 2.2 の適合レベル AA を参照で採用し、基準の本文はここに写さない。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [障害のある人の個別の求めを受ける窓口と、面で行えない手続きを別の手段で行う手順を、基準への適合とは別に備える](./accommodation-requests.md) | 必須 | `法令や契約の要求: あり` で、要求が障害のある人の個別の求めへの対応を含む系。 |
| [法令や契約の accessibility の要求は、市場と対象と立場と適用日から効く要求と版を先に判定して記録し、その要求を満たしてから提供する](./mandated-conformance.md) | 必須 | `法令や契約の要求: あり` で、要求が accessibility を含みうる利用者面。 |
| [利用者に配る文書は、系が画面を持つかによらず、構造と代替テキストと読み順を付けて支援技術で読めることを確かめる](./accessible-documents.md) | 既定 | `利用者: 限られた組織の人 / 不特定` で、系か主体が利用者に文書を配る。 |
| [CJK の文字の対比は、大きな文字の値でなく通常の文字の値を既定で満たす](./cjk-text-contrast.md) | 既定 | `利用者面: 画面` で CJK の文字を表示し、[wcag-conformance](./wcag-conformance.md) が効く系。 |
| [すべての操作に keyboard で届かせてフォーカスを抜けられない場所に閉じ込めず、自前の部品の keyboard の操作は慣習の型に合わせ、閉じたフォーカスは起点へ戻す](./keyboard-operation.md) | 既定 | `利用者: 限られた組織の人 / 不特定`、`利用者面: console / 画面`。 |
| [他者が使う画面は WCAG 2.2 の適合レベル AA を満たし、自動の検査に手と支援技術での確認を足して確かめる](./wcag-conformance.md) | 既定 | `利用者: 限られた組織の人 / 不特定`、`利用者面: 画面`。 |

### 手段

- [keyboard-operation](./keyboard-operation.md)
  - [accessibility は、axe の機械判定と Playwright の実測を描画の状態ごとに行う](../../languages/typescript/inspection.md#accessibility-はaxe-の機械判定と-playwright-の実測を描画の状態ごとに行う)（languages/typescript/inspection.md）
  - [見た目の値は design tokens に集め、振る舞いは headless の部品に置く](../../structure/surfaces/viewer/layout.md#見た目の値は-design-tokens-に集め振る舞いは-headless-の部品に置く)（structure/surfaces/viewer/layout.md）
- [wcag-conformance](./wcag-conformance.md)
  - [accessibility は、axe の機械判定と Playwright の実測を描画の状態ごとに行う](../../languages/typescript/inspection.md#accessibility-はaxe-の機械判定と-playwright-の実測を描画の状態ごとに行う)（languages/typescript/inspection.md）

<!-- generated:end -->
