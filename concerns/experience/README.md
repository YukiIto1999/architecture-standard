# experience

experience は、利用者面が利用者の判断と操作を、楽に、安全に、迷いなくすることを保証する規範の群である。対象は GUI の viewer を主に、拡張の UI と console の対話にも及ぶ。
[accessibility](../accessibility/README.md) は experience の最低保証で、experience の規範はそれを満たしたうえに足す。
console の入出力の形は [console](../../structure/surfaces/console/layout.md)、viewer の構造は [viewer](../../structure/surfaces/viewer/layout.md) が扱う。

## 規範

| 規範 | 強さ |
|---|---|
| [利用者のデータを消す、上書きする、外へ送る操作には、実行の後の取り消しか、実行の前の確認を備える](./error-prevention-recovery.md) | 必須 |
| [その場の判断に要る情報と操作を一緒に置き、無関係なものを同じ強さで並べない](./decision-simplicity.md) | 既定 |
| [完了へ進む操作が定まる面では、その操作を際立たせる](./primary-action-defaults.md) | 既定 |
| [多くの利用者がそのまま受け入れる値だけを選択済みにし、予測できない項目は空にする](./predictable-defaults.md) | 既定 |
| [操作に即時に反応し、系の現状と結果を示す](./immediate-feedback.md) | 既定 |
| [候補が決まっている値は自由入力でなく選択で受け、連動する選択肢は成り立つ組だけを出す](./constrained-input.md) | 既定 |
| [画面の語を利用者の業務の語にし、操作名から効果を予測できるようにする](./user-vocabulary-affordance.md) | 既定 |
| [同じ目的の入力、表示、操作の後の遷移は、どの画面でも同じ部品と同じ振る舞いにする](./consistent-components.md) | 既定 |
| [画面の構成と遷移を作業の流れに沿わせ、戻っても作業の文脈を失わせない](./workflow-aligned-navigation.md) | 既定 |
| [状態が変わっても、操作と主な領域の位置を動かさない](./stable-layout.md) | 既定 |
| [効かない操作を効くように見せず、権限や前提の欠けた操作は非活性にして理由を示す](./honest-capability-display.md) | 既定 |
| [対話できない呼び出しでは入力を待たず、要る入力が無ければ効果を起こす前に理由を返して失敗する](./non-interactive-callers.md) | 既定 |
