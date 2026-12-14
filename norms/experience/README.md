# experience

experience は、利用者が判断し操作する面をどう組むかを決める規範の群で、利用者面が利用者の判断と操作を、楽に、安全に、迷いなくすることを保証する。
対象は GUI の viewer を主に、拡張の UI と console の対話にも及ぶ。

[accessibility](../accessibility/README.md) は experience の最低保証で、この群の規範はそれを満たしたうえに足す。
console の入出力の形は [console](../../structure/surfaces/console/layout.md)、viewer の構造は [viewer](../../structure/surfaces/viewer/layout.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [利用者のデータを消す、上書きする、外へ送る操作には、実行の後の取り消しか、実行の前の確認を備える](./error-prevention-recovery.md) | 必須 | 利用者面から上の操作ができ、`永続データ: 作り直せない` か操作が系の外へ届く系。 |
| [同じ目的の入力、表示、操作の後の遷移は、どの画面でも同じ部品と同じ振る舞いにする](./consistent-components.md) | 既定 | 複数の画面を持つ利用者面。 |
| [候補が決まっている値は自由入力でなく選択で受け、連動する選択肢は成り立つ組だけを出す](./constrained-input.md) | 既定 | 利用者面の対話の入力。 |
| [その場の判断に要る情報と操作を一緒に置き、無関係なものを同じ強さで並べない](./decision-simplicity.md) | 既定 | 利用者が判断して操作する利用者面。 |
| [効かない操作を効くように見せず、権限や前提の欠けた操作は非活性にして理由を示す](./honest-capability-display.md) | 既定 | 利用者面に操作を並べる系。 |
| [操作に即時に反応し、系の現状と結果を示す](./immediate-feedback.md) | 既定 | 利用者面を持つ系。 |
| [対話できない呼び出しでは入力を待たず、要る入力が無ければ効果を起こす前に理由を返して失敗する](./non-interactive-callers.md) | 既定 | script、CI、エージェント、他のプロセスから呼ばれうる console の面。 |
| [多くの利用者がそのまま受け入れる値だけを選択済みにし、予測できない項目は空にする](./predictable-defaults.md) | 既定 | 利用者面で値の入力を受ける系。 |
| [完了へ進む操作が定まる面では、その操作を際立たせる](./primary-action-defaults.md) | 既定 | visual UI。 |
| [状態が変わっても、操作と主な領域の位置を動かさない](./stable-layout.md) | 既定 | visual UI。 |
| [画面の語を利用者の業務の語にし、操作名から効果を予測できるようにする](./user-vocabulary-affordance.md) | 既定 | 利用者面を持つ系。 |
| [画面の構成と遷移を作業の流れに沿わせ、戻っても作業の文脈を失わせない](./workflow-aligned-navigation.md) | 既定 | 複数の画面や区画を行き来する visual UI。 |

### 手段

- [error-prevention-recovery](./error-prevention-recovery.md)
  - [対話の可否は TTY と明示の指定で決め、非対話では待たずに拒否する](../../structure/surfaces/console/layout.md#対話の可否は-tty-と明示の指定で決め非対話では待たずに拒否する)（structure/surfaces/console/layout.md）
  - [消す、上書きする、外へ送るコマンドは、対象を示して確認し、非対話では対象を特定した明示の承認を要求する](../../structure/surfaces/console/layout.md#消す上書きする外へ送るコマンドは対象を示して確認し非対話では対象を特定した明示の承認を要求する)（structure/surfaces/console/layout.md）
- [consistent-components](./consistent-components.md)
  - [同じ値の入力は、プロジェクトで一つの入力部品と一つの候補の源で受ける](../../languages/typescript/viewer.md#同じ値の入力はプロジェクトで一つの入力部品と一つの候補の源で受ける)（languages/typescript/viewer.md）
  - [見た目は @theme の token と markup の class で組み、実行時に style を生成しない](../../languages/typescript/viewer.md#見た目は-theme-の-token-と-markup-の-class-で組み実行時に-style-を生成しない)（languages/typescript/viewer.md）
  - [選択肢は入力先の操作が公開する集合から ui port で受け、区分は識別子で送る](../../structure/surfaces/viewer/layout.md#選択肢は入力先の操作が公開する集合から-ui-port-で受け区分は識別子で送る)（structure/surfaces/viewer/layout.md）
  - [見た目の値は design tokens に集め、振る舞いは headless の部品に置く](../../structure/surfaces/viewer/layout.md#見た目の値は-design-tokens-に集め振る舞いは-headless-の部品に置く)（structure/surfaces/viewer/layout.md）
- [constrained-input](./constrained-input.md)
  - [候補が決まる値は Kobalte の選択と専用の入力で受け、連動する候補は書き込める派生で外す](../../languages/typescript/viewer.md#候補が決まる値は-kobalte-の選択と専用の入力で受け連動する候補は書き込める派生で外す)（languages/typescript/viewer.md）
  - [選択肢は入力先の操作が公開する集合から ui port で受け、区分は識別子で送る](../../structure/surfaces/viewer/layout.md#選択肢は入力先の操作が公開する集合から-ui-port-で受け区分は識別子で送る)（structure/surfaces/viewer/layout.md）
- [immediate-feedback](./immediate-feedback.md)
  - [重い同期の計算は Web Worker へ移す](../../languages/typescript/coordination.md#重い同期の計算は-web-worker-へ移す)（languages/typescript/coordination.md）
  - [表示までの時間は、ブラウザで入力と表示の時刻を測る integration のテストで判定する](../../languages/typescript/inspection.md#表示までの時間はブラウザで入力と表示の時刻を測る-integration-のテストで判定する)（languages/typescript/inspection.md）
  - [再実行と取り消しの結果は、業務の確定の前か後かを区別して表示する](../../structure/surfaces/console/layout.md#再実行と取り消しの結果は業務の確定の前か後かを区別して表示する)（structure/surfaces/console/layout.md）
- [non-interactive-callers](./non-interactive-callers.md)
  - [対話の可否は TTY と明示の指定で決め、非対話では待たずに拒否する](../../structure/surfaces/console/layout.md#対話の可否は-tty-と明示の指定で決め非対話では待たずに拒否する)（structure/surfaces/console/layout.md）
- [predictable-defaults](./predictable-defaults.md)
  - [選択の部品は、予測できる既定値がある項目のほかは未選択で出す](../../languages/typescript/viewer.md#選択の部品は予測できる既定値がある項目のほかは未選択で出す)（languages/typescript/viewer.md）
- [user-vocabulary-affordance](./user-vocabulary-affordance.md)
  - [文言は単一の locale で作り、多言語化は要求が現れたときに足す](../../structure/surfaces/viewer/layout.md#文言は単一の-locale-で作り多言語化は要求が現れたときに足す)（structure/surfaces/viewer/layout.md）
- [workflow-aligned-navigation](./workflow-aligned-navigation.md)
  - [一覧と詳細は、route を分けるなら別の page に、並置するなら一つの page の widget にし、一覧の条件を URL に置く](../../structure/surfaces/viewer/layout.md#一覧と詳細はroute-を分けるなら別の-page-に並置するなら一つの-page-の-widget-にし一覧の条件を-url-に置く)（structure/surfaces/viewer/layout.md）

<!-- generated:end -->
