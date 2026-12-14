# experience

experience は、利用者が判断し操作する面をどう組むかを決める規範の群で、利用者面が利用者の判断と操作を、楽に、安全に、迷いなくすることを保証する。
対象は `利用者面: console / 画面` の両方で、規範ごとに前提で絞る。

[accessibility](../accessibility/README.md) は experience の最低保証で、この群の規範はそれを満たしたうえに足す。
文言の言語と地域の書式は [localization](../localization/README.md)、利用者へ送る通知は [notifications](../notifications/README.md) が持つ。
console の入出力の形は [console](../../structure/surfaces/console/layout.md)、viewer の構造は [viewer](../../structure/surfaces/viewer/layout.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [利用者のデータを消す、上書きする、外へ送る操作には、実行の後の取り消しか、実行の前の確認を備える](./error-prevention-recovery.md) | 必須 | `利用者面: console / 画面` から利用者のデータを消す、上書きする、外へ送る操作ができる系で、`永続データ: 作り直せない` か操作が系の外へ届く。 |
| [通信販売の最終確認の画面に、法定の表示事項と申込みになることを示し、その画面から申込みの内容を確かめて訂正できるようにする](./final-confirmation-display.md) | 必須 | `法令や契約の要求: あり`（日本の特定商取引法の通信販売の規制）で、`利用者面: 画面` から申込みを受ける系。 |
| [利用者を利益に反する選択へ誘導する表示を置かず、始めることと同じ手間で止められるようにする](./non-deceptive-design.md) | 必須 | `利用者面: console / 画面` で、利用者が契約、購入、同意、個人情報の提供を選ぶ面。 |
| [同じ目的の入力、表示、操作の後の遷移は、どの画面でも同じ部品と同じ振る舞いにする](./consistent-components.md) | 既定 | `利用者面: console / 画面` で、複数の画面かコマンドを持つ面。 |
| [候補が決まっている値は自由入力でなく選択で受け、連動する選択肢は成り立つ組だけを出す](./constrained-input.md) | 既定 | `利用者面: console / 画面` の対話の入力。 |
| [その場の判断に要る材料と操作を同じ場所に置き、面は判断の境目で分ける](./decision-context-colocation.md) | 既定 | `利用者面: console / 画面` で、利用者が判断して操作する面。 |
| [表示する文字の字形が対象の端末で出るかを実機で確かめ、出ないときの書体の供給を言語の宣言とは別に決める](./font-glyph-supply.md) | 既定 | `利用者面: 画面` で、対象の端末か OS の組を主体が選べず、表示する文字に端末の既定の書体が持たない字形が入りうる系。 |
| [自由入力の書き方の揺れは系の側で正規化し、検証の結果は入力を終えた時点で項目の近くに直し方と一緒に示す](./forgiving-free-input.md) | 既定 | `利用者面: console / 画面` で、利用者が値を自由入力する面。 |
| [効かない操作を効くように見せず、権限や前提の欠けた操作は非活性にして理由を示す](./honest-capability-display.md) | 既定 | `利用者面: console / 画面` で、操作を並べる面。 |
| [操作に即時に反応し、系の現状と結果を示す](./immediate-feedback.md) | 既定 | `利用者面: console / 画面`。 |
| [項目と機能を並べる体系は、利用者が対象の何を知っているかと、決まった対象を取りに来るか見て回るかで選ぶ](./item-ordering.md) | 既定 | `利用者面: console / 画面` で、利用者が項目か機能を選ぶ一覧かメニューがある面。 |
| [対話できない呼び出しでは入力を待たず、要る入力が無ければ効果を起こす前に理由を返して失敗する](./non-interactive-callers.md) | 既定 | `利用者面: console` で、script、CI、エージェント、他のプロセスから呼ばれうる面。 |
| [多くの利用者がそのまま受け入れる値だけを選択済みにし、利用者の不利になる値と予測できない項目は選択済みにしない](./predictable-defaults.md) | 既定 | `利用者面: console / 画面` で、値の入力を受ける面。 |
| [今の判断に無関係なものを主な判断と同じ強さで並べず、文言は結論と操作を先に書く](./presentation-priority.md) | 既定 | `利用者面: console / 画面`。 |
| [完了へ進む操作が定まる面では、その操作を際立たせる](./primary-action-defaults.md) | 既定 | `利用者面: 画面`。 |
| [数量の図は比べさせたい関係で種類を選び、長さと面積を値に比例させ、色だけに意味を持たせない](./quantitative-charts.md) | 既定 | `利用者面: 画面` で、利用者に数量を図で見せる面。 |
| [見渡せない量の項目には検索と絞り込みを置き、0 件の結果に次の手を示す](./searchable-collections.md) | 既定 | `利用者面: 画面` で、利用者が一覧で見渡せない量の項目から探す面。 |
| [状態が変わっても、操作と主な領域の位置を動かさない](./stable-layout.md) | 既定 | `利用者面: 画面`。 |
| [推定、予測、生成の出力は確かな値と区別して見せ、不確かさと根拠と確かめる手段を添える](./uncertain-output-display.md) | 既定 | `利用者面: console / 画面` で、推定、予測、標本からの値か、確率的に生成した出力を利用者に見せる面。 |
| [使い勝手は利用者の代表に実際の作業をさせて観察し、少人数の観察を開発の周期ごとに繰り返す](./usability-evaluation.md) | 既定 | `利用者: 限られた組織の人 / 不特定`、`利用者面: console / 画面`。 |
| [利用者向けの手順書とヘルプは一段に一つの操作で番号を振り、注意は危険の重さで段階を分けて該当の段の前に置く](./user-procedure-docs.md) | 既定 | `利用者面: console / 画面` で、利用者に手順書かヘルプを配る系。 |
| [画面の語を利用者の業務の語にし、操作名から効果を予測できるようにする](./user-vocabulary-affordance.md) | 既定 | `利用者面: console / 画面`。 |
| [同じ操作の意味を状態で変えるモードは減らし、残すなら今のモードを常に見せて抜けた先を一つにそろえ、modal は続ける前に答えが要る判断に限る](./visible-modes.md) | 既定 | `利用者面: console / 画面`。 |
| [画面の構成と遷移を作業の流れに沿わせ、戻っても作業の文脈を失わせない](./workflow-aligned-navigation.md) | 既定 | `利用者面: 画面` で、複数の画面や区画を行き来する面。 |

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
- [workflow-aligned-navigation](./workflow-aligned-navigation.md)
  - [一覧と詳細は、route を分けるなら別の page に、並置するなら一つの page の widget にし、一覧の条件を URL に置く](../../structure/surfaces/viewer/layout.md#一覧と詳細はroute-を分けるなら別の-page-に並置するなら一つの-page-の-widget-にし一覧の条件を-url-に置く)（structure/surfaces/viewer/layout.md）

<!-- generated:end -->
