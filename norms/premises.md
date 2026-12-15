# 前提の語彙から規範へ

この索引は [index.mjs](../skills/standard-update/scripts/index.mjs) が、規範と作業の規律の前提の欄から生成する。手で直さない。
規律は、前提の最初の文に書いた語彙の項の値の下に載る。効くかどうかは、規律の前提の欄の全体で確かめる。
前提の最初の文に語彙の項を持たない規律はここに載らない。作業の種類から [process](../process/README.md) のステップで引く。

## 利用者

### 特定の人

| 規律 | 強さ | グループ |
|---|---|---|
| [利用者に配る文書は、システムに画面があるかどうかにかかわらず、構造と代替テキストと読み順を付けて支援技術で読めることを確かめる](./accessibility/accessible-documents.md) | 既定 | [accessibility](./accessibility/README.md) |
| [すべての操作にキーボードで到達できるようにしてフォーカスを抜けられない場所に閉じ込めず、自前のコンポーネントのキーボード操作は慣習のパターンに合わせ、閉じたときはフォーカスを起点へ戻す](./accessibility/keyboard-operation.md) | 既定 | [accessibility](./accessibility/README.md) |
| [他者が使う画面は WCAG 2.2 の適合レベル AA を満たし、自動検査に手作業と支援技術での確認を加えて確かめる](./accessibility/wcag-conformance.md) | 既定 | [accessibility](./accessibility/README.md) |
| [アカウントの回復は認証と同じ強さで確かめ、回復したことを本人へ知らせる](./authentication/account-recovery.md) | 必須 | [authentication](./authentication/README.md) |
| [利用者の認証は ID プロバイダーに任せ、自前で持つなら資格情報のライフサイクル全体を引き受ける](./authentication/delegate-authentication.md) | 既定 | [authentication](./authentication/README.md) |
| [推測できる値の失敗はアカウントの認証器ごとに数えて上限でその認証器を止め、上限の手前は遅延と追加の確認で抑える](./authentication/guessing-limits.md) | 必須 | [authentication](./authentication/README.md) |
| [多要素の認証を提供し、権限の大きい利用者にはフィッシングに耐える要素を求める](./authentication/multi-factor.md) | 既定 | [authentication](./authentication/README.md) |
| [パスワードは長さの下限と漏えいした値の照合で受け、文字種の規則と定期の変更を課さない](./authentication/password-rules.md) | 必須 | [authentication](./authentication/README.md) |
| [悪用されると影響の大きい操作の直前に、本人であることを確かめ直す](./authentication/reconfirm-high-impact-operations.md) | 既定 | [authentication](./authentication/README.md) |
| [セッションには無操作タイムアウトと絶対的な期限を設け、長さは操作の影響と端末の共有の有無で決める](./authentication/session-lifetime.md) | 必須 | [authentication](./authentication/README.md) |
| [付与した権限は所有者を決めて定期的に見直し、所属が変わったら外す](./authorization/access-review.md) | 既定 | [authorization](./authorization/README.md) |
| [取り返しのつかない管理操作は、内容を示して別の人の承認を得てから実行する](./authorization/multi-party-approval.md) | 既定 | [authorization](./authorization/README.md) |
| [変更はデプロイと公開を分け、影響を受ける範囲を段階的に広げ、各ステージで目標の指標を見て進めるか戻すかを決める](./delivery/progressive-exposure.md) | 既定 | [delivery](./delivery/README.md) |
| [使い勝手は利用者の代表に実際の作業をさせて観察し、少人数の観察を開発の周期ごとに繰り返す](./experience/usability-evaluation.md) | 既定 | [experience](./experience/README.md) |
| [容量は測った限界点と需要の見込みから余裕を持って用意し、基盤の上限も容量として同じ一覧で扱う](./performance/capacity-headroom.md) | 既定 | [performance](./performance/README.md) |
| [運用するシステムは、利用者から見た成功、遅延、容量の目標を観測できる比で定め、対策と変更の速さをその目標で決める](./reliability/service-level-objectives.md) | 既定 | [reliability](./reliability/README.md) |
| [利用者の行動を変えるための機能は成果の仮説として扱い、作る前に期待する指標の変化と判定基準を書き、比較できる測り方で判定する](./requirements/outcome-hypotheses.md) | 既定 | [requirements](./requirements/README.md) |
| [業務の受入条件は、拒否と境界値を含めて、テストの前に期待結果を決めた実行可能な例に書き、修正では同じ例を更新する](./verification/executable-specification.md) | 既定 | [verification](./verification/README.md) |

### 不特定多数

| 規律 | 強さ | グループ |
|---|---|---|
| [利用者に配る文書は、システムに画面があるかどうかにかかわらず、構造と代替テキストと読み順を付けて支援技術で読めることを確かめる](./accessibility/accessible-documents.md) | 既定 | [accessibility](./accessibility/README.md) |
| [すべての操作にキーボードで到達できるようにしてフォーカスを抜けられない場所に閉じ込めず、自前のコンポーネントのキーボード操作は慣習のパターンに合わせ、閉じたときはフォーカスを起点へ戻す](./accessibility/keyboard-operation.md) | 既定 | [accessibility](./accessibility/README.md) |
| [他者が使う画面は WCAG 2.2 の適合レベル AA を満たし、自動検査に手作業と支援技術での確認を加えて確かめる](./accessibility/wcag-conformance.md) | 既定 | [accessibility](./accessibility/README.md) |
| [アカウントの回復は認証と同じ強さで確かめ、回復したことを本人へ知らせる](./authentication/account-recovery.md) | 必須 | [authentication](./authentication/README.md) |
| [利用者の認証は ID プロバイダーに任せ、自前で持つなら資格情報のライフサイクル全体を引き受ける](./authentication/delegate-authentication.md) | 既定 | [authentication](./authentication/README.md) |
| [推測できる値の失敗はアカウントの認証器ごとに数えて上限でその認証器を止め、上限の手前は遅延と追加の確認で抑える](./authentication/guessing-limits.md) | 必須 | [authentication](./authentication/README.md) |
| [多要素の認証を提供し、権限の大きい利用者にはフィッシングに耐える要素を求める](./authentication/multi-factor.md) | 既定 | [authentication](./authentication/README.md) |
| [パスワードは長さの下限と漏えいした値の照合で受け、文字種の規則と定期の変更を課さない](./authentication/password-rules.md) | 必須 | [authentication](./authentication/README.md) |
| [悪用されると影響の大きい操作の直前に、本人であることを確かめ直す](./authentication/reconfirm-high-impact-operations.md) | 既定 | [authentication](./authentication/README.md) |
| [セッションには無操作タイムアウトと絶対的な期限を設け、長さは操作の影響と端末の共有の有無で決める](./authentication/session-lifetime.md) | 必須 | [authentication](./authentication/README.md) |
| [取り返しのつかない管理操作は、内容を示して別の人の承認を得てから実行する](./authorization/multi-party-approval.md) | 既定 | [authorization](./authorization/README.md) |
| [変更はデプロイと公開を分け、影響を受ける範囲を段階的に広げ、各ステージで目標の指標を見て進めるか戻すかを決める](./delivery/progressive-exposure.md) | 既定 | [delivery](./delivery/README.md) |
| [使い勝手は利用者の代表に実際の作業をさせて観察し、少人数の観察を開発の周期ごとに繰り返す](./experience/usability-evaluation.md) | 既定 | [experience](./experience/README.md) |
| [容量は測った限界点と需要の見込みから余裕を持って用意し、基盤の上限も容量として同じ一覧で扱う](./performance/capacity-headroom.md) | 既定 | [performance](./performance/README.md) |
| [運用するシステムは、利用者から見た成功、遅延、容量の目標を観測できる比で定め、対策と変更の速さをその目標で決める](./reliability/service-level-objectives.md) | 既定 | [reliability](./reliability/README.md) |
| [利用者の行動を変えるための機能は成果の仮説として扱い、作る前に期待する指標の変化と判定基準を書き、比較できる測り方で判定する](./requirements/outcome-hypotheses.md) | 既定 | [requirements](./requirements/README.md) |
| [外部から形を制御できる入力の処理は、最悪の場合の計算量とメモリ量に上限を置く](./security/bounded-input-cost.md) | 必須 | [security](./security/README.md) |
| [利用者が付けて他の利用者に見せる名前では、見た目で取り違える名前を登録させない](./security/visible-identifier-spoofing.md) | 既定 | [security](./security/README.md) |
| [業務の受入条件は、拒否と境界値を含めて、テストの前に期待結果を決めた実行可能な例に書き、修正では同じ例を更新する](./verification/executable-specification.md) | 既定 | [verification](./verification/README.md) |

## 権限の差

### あり

| 規律 | 強さ | グループ |
|---|---|---|
| [付与した権限は所有者を決めて定期的に見直し、所属が変わったら外す](./authorization/access-review.md) | 既定 | [authorization](./authorization/README.md) |
| [業務の不変条件を、認可のポリシーだけに置かない](./authorization/business-rule-separation.md) | 必須 | [authorization](./authorization/README.md) |
| [認可はエンドポイントごとの宣言として表し、ガードで強制する](./authorization/declarative-access-guards.md) | 既定 | [authorization](./authorization/README.md) |
| [他の主体に代わる操作は、行為者と本人を両方持つ代理として表し、許す操作を絞る](./authorization/delegated-operations.md) | 必須 | [authorization](./authorization/README.md) |
| [認可は保護対象に触れる前に、操作と個々の対象の両方で評価する](./authorization/evaluate-at-entry.md) | 必須 | [authorization](./authorization/README.md) |
| [一覧と検索は、許された行だけを問い合わせの条件で絞る](./authorization/filter-collections.md) | 必須 | [authorization](./authorization/README.md) |
| [本人以外の個人情報を読む経路は、誰がどの本人のどの項目をいつ読んだかを、漏えいの調査に使える形で前もって記録する](./privacy/personal-data-access-records.md) | 既定 | [privacy](./privacy/README.md) |

## UI

### ターミナル

| 規律 | 強さ | グループ |
|---|---|---|
| [すべての操作にキーボードで到達できるようにしてフォーカスを抜けられない場所に閉じ込めず、自前のコンポーネントのキーボード操作は慣習のパターンに合わせ、閉じたときはフォーカスを起点へ戻す](./accessibility/keyboard-operation.md) | 既定 | [accessibility](./accessibility/README.md) |
| [同じ目的の入力、表示、操作の後の遷移は、どの画面でも同じコンポーネントと同じ振る舞いにする](./experience/consistent-components.md) | 既定 | [experience](./experience/README.md) |
| [候補が決まっている値は自由入力でなく選択で受け、連動する選択肢は成り立つ組み合わせだけを出す](./experience/constrained-input.md) | 既定 | [experience](./experience/README.md) |
| [その場の判断に要る材料と操作を同じ場所に置き、画面は判断の境目で分ける](./experience/decision-context-colocation.md) | 既定 | [experience](./experience/README.md) |
| [利用者のデータを消す、上書きする、外へ送る操作には、実行の後の取り消しか、実行の前の確認を備える](./experience/error-prevention-recovery.md) | 必須 | [experience](./experience/README.md) |
| [自由入力の書き方の揺れはシステムの側で正規化し、検証の結果は入力を終えた時点で項目の近くに直し方と一緒に示す](./experience/forgiving-free-input.md) | 既定 | [experience](./experience/README.md) |
| [機能しない操作を機能するように見せず、権限や前提の欠けた操作は非活性にして理由を示す](./experience/honest-capability-display.md) | 既定 | [experience](./experience/README.md) |
| [操作に即時に反応し、システムの現状と結果を示す](./experience/immediate-feedback.md) | 既定 | [experience](./experience/README.md) |
| [項目と機能を並べる体系は、利用者が対象の何を知っているかと、決まった対象を取りに来るか見て回るかで選ぶ](./experience/item-ordering.md) | 既定 | [experience](./experience/README.md) |
| [利用者を利益に反する選択へ誘導する表示を置かず、始めることと同じ手間で止められるようにする](./experience/non-deceptive-design.md) | 必須 | [experience](./experience/README.md) |
| [対話できない呼び出しでは入力を待たず、必要な入力が無ければ副作用を起こす前に理由を返して失敗する](./experience/non-interactive-callers.md) | 既定 | [experience](./experience/README.md) |
| [多くの利用者がそのまま受け入れる値だけを選択済みにし、利用者の不利になる値と予測できない項目は選択済みにしない](./experience/predictable-defaults.md) | 既定 | [experience](./experience/README.md) |
| [今の判断に無関係なものを主な判断と同じ強さで並べず、文言は結論と操作を先に書く](./experience/presentation-priority.md) | 既定 | [experience](./experience/README.md) |
| [推定、予測、生成の出力は確かな値と区別して見せ、不確かさと根拠と確かめる手段を添える](./experience/uncertain-output-display.md) | 既定 | [experience](./experience/README.md) |
| [使い勝手は利用者の代表に実際の作業をさせて観察し、少人数の観察を開発の周期ごとに繰り返す](./experience/usability-evaluation.md) | 既定 | [experience](./experience/README.md) |
| [利用者向けの手順書とヘルプは 1 ステップに一つの操作で番号を振り、注意はリスクの重さで段階を分けて該当するステップの前に置く](./experience/user-procedure-docs.md) | 既定 | [experience](./experience/README.md) |
| [画面の語を利用者の業務の語にし、操作名から結果を予測できるようにする](./experience/user-vocabulary-affordance.md) | 既定 | [experience](./experience/README.md) |
| [同じ操作の意味を状態で変えるモードは減らし、残すなら今のモードを常に見せて抜けた先を一つにそろえ、モーダルは続ける前に答えが要る判断に限る](./experience/visible-modes.md) | 既定 | [experience](./experience/README.md) |
| [日付、時刻、数値、通貨は値のまま保持し、表示の時点で利用者のロケールの規則で書式化し、手で書式を組み立てない](./localization/locale-formatting.md) | 既定 | [localization](./localization/README.md) |
| [表示言語と書式の地域は利用者が明示的に選べるようにし、ブラウザや端末の設定は初期値にだけ使う](./localization/locale-selection.md) | 既定 | [localization](./localization/README.md) |
| [UI の文言はコンポーネントのコードから分けて一つのリソースに集め、文言の変更をコンポーネントの変更とは別に修正して確認できるようにする](./localization/message-resources.md) | 既定 | [localization](./localization/README.md) |
| [人名、読み、住所、電話番号の入力形式は利用者の地域の範囲で選び、別の地域の形式を当てはめない](./localization/personal-name-address-forms.md) | 既定 | [localization](./localization/README.md) |
| [変数を含む文言は連結でなく一文のメッセージの書式で書き、翻訳者に文脈を渡し、擬似翻訳で未抽出とはみ出しを先に見つける](./localization/translatable-messages.md) | 既定 | [localization](./localization/README.md) |

### GUI

| 規律 | 強さ | グループ |
|---|---|---|
| [CJK の文字のコントラストは、大きな文字の値ではなく通常の文字の値を既定で満たす](./accessibility/cjk-text-contrast.md) | 既定 | [accessibility](./accessibility/README.md) |
| [すべての操作にキーボードで到達できるようにしてフォーカスを抜けられない場所に閉じ込めず、自前のコンポーネントのキーボード操作は慣習のパターンに合わせ、閉じたときはフォーカスを起点へ戻す](./accessibility/keyboard-operation.md) | 既定 | [accessibility](./accessibility/README.md) |
| [他者が使う画面は WCAG 2.2 の適合レベル AA を満たし、自動検査に手作業と支援技術での確認を加えて確かめる](./accessibility/wcag-conformance.md) | 既定 | [accessibility](./accessibility/README.md) |
| [同じ目的の入力、表示、操作の後の遷移は、どの画面でも同じコンポーネントと同じ振る舞いにする](./experience/consistent-components.md) | 既定 | [experience](./experience/README.md) |
| [候補が決まっている値は自由入力でなく選択で受け、連動する選択肢は成り立つ組み合わせだけを出す](./experience/constrained-input.md) | 既定 | [experience](./experience/README.md) |
| [その場の判断に要る材料と操作を同じ場所に置き、画面は判断の境目で分ける](./experience/decision-context-colocation.md) | 既定 | [experience](./experience/README.md) |
| [利用者のデータを消す、上書きする、外へ送る操作には、実行の後の取り消しか、実行の前の確認を備える](./experience/error-prevention-recovery.md) | 必須 | [experience](./experience/README.md) |
| [通信販売の最終確認の画面に、法定の表示事項と申込みになることを示し、その画面から申込みの内容を確かめて訂正できるようにする](./experience/final-confirmation-display.md) | 必須 | [experience](./experience/README.md) |
| [表示する文字の字形が対象の端末で出るかを実機で確かめ、出ないときのフォントの供給を言語の宣言とは別に決める](./experience/font-glyph-supply.md) | 既定 | [experience](./experience/README.md) |
| [自由入力の書き方の揺れはシステムの側で正規化し、検証の結果は入力を終えた時点で項目の近くに直し方と一緒に示す](./experience/forgiving-free-input.md) | 既定 | [experience](./experience/README.md) |
| [機能しない操作を機能するように見せず、権限や前提の欠けた操作は非活性にして理由を示す](./experience/honest-capability-display.md) | 既定 | [experience](./experience/README.md) |
| [操作に即時に反応し、システムの現状と結果を示す](./experience/immediate-feedback.md) | 既定 | [experience](./experience/README.md) |
| [項目と機能を並べる体系は、利用者が対象の何を知っているかと、決まった対象を取りに来るか見て回るかで選ぶ](./experience/item-ordering.md) | 既定 | [experience](./experience/README.md) |
| [利用者を利益に反する選択へ誘導する表示を置かず、始めることと同じ手間で止められるようにする](./experience/non-deceptive-design.md) | 必須 | [experience](./experience/README.md) |
| [多くの利用者がそのまま受け入れる値だけを選択済みにし、利用者の不利になる値と予測できない項目は選択済みにしない](./experience/predictable-defaults.md) | 既定 | [experience](./experience/README.md) |
| [今の判断に無関係なものを主な判断と同じ強さで並べず、文言は結論と操作を先に書く](./experience/presentation-priority.md) | 既定 | [experience](./experience/README.md) |
| [完了へ進む操作が定まる画面では、その操作を際立たせる](./experience/primary-action-defaults.md) | 既定 | [experience](./experience/README.md) |
| [数量の図は比べさせたい関係で種類を選び、長さと面積を値に比例させ、色だけに意味を持たせない](./experience/quantitative-charts.md) | 既定 | [experience](./experience/README.md) |
| [見渡せない量の項目には検索と絞り込みを置き、0 件の結果に次の手を示す](./experience/searchable-collections.md) | 既定 | [experience](./experience/README.md) |
| [状態が変わっても、操作と主な領域の位置を動かさない](./experience/stable-layout.md) | 既定 | [experience](./experience/README.md) |
| [推定、予測、生成の出力は確かな値と区別して見せ、不確かさと根拠と確かめる手段を添える](./experience/uncertain-output-display.md) | 既定 | [experience](./experience/README.md) |
| [使い勝手は利用者の代表に実際の作業をさせて観察し、少人数の観察を開発の周期ごとに繰り返す](./experience/usability-evaluation.md) | 既定 | [experience](./experience/README.md) |
| [利用者向けの手順書とヘルプは 1 ステップに一つの操作で番号を振り、注意はリスクの重さで段階を分けて該当するステップの前に置く](./experience/user-procedure-docs.md) | 既定 | [experience](./experience/README.md) |
| [画面の語を利用者の業務の語にし、操作名から結果を予測できるようにする](./experience/user-vocabulary-affordance.md) | 既定 | [experience](./experience/README.md) |
| [同じ操作の意味を状態で変えるモードは減らし、残すなら今のモードを常に見せて抜けた先を一つにそろえ、モーダルは続ける前に答えが要る判断に限る](./experience/visible-modes.md) | 既定 | [experience](./experience/README.md) |
| [画面の構成と遷移を作業の流れに沿わせ、戻っても作業の文脈を失わせない](./experience/workflow-aligned-navigation.md) | 既定 | [experience](./experience/README.md) |
| [利用者や外部のシステムから来た文字列を文言に埋め込むときは、周りの文から書字方向を隔離し、方向は付与された情報か最初の強い文字で決める](./localization/direction-isolation.md) | 既定 | [localization](./localization/README.md) |
| [日付、時刻、数値、通貨は値のまま保持し、表示の時点で利用者のロケールの規則で書式化し、手で書式を組み立てない](./localization/locale-formatting.md) | 既定 | [localization](./localization/README.md) |
| [表示言語と書式の地域は利用者が明示的に選べるようにし、ブラウザや端末の設定は初期値にだけ使う](./localization/locale-selection.md) | 既定 | [localization](./localization/README.md) |
| [UI の文言はコンポーネントのコードから分けて一つのリソースに集め、文言の変更をコンポーネントの変更とは別に修正して確認できるようにする](./localization/message-resources.md) | 既定 | [localization](./localization/README.md) |
| [人名、読み、住所、電話番号の入力形式は利用者の地域の範囲で選び、別の地域の形式を当てはめない](./localization/personal-name-address-forms.md) | 既定 | [localization](./localization/README.md) |
| [変数を含む文言は連結でなく一文のメッセージの書式で書き、翻訳者に文脈を渡し、擬似翻訳で未抽出とはみ出しを先に見つける](./localization/translatable-messages.md) | 既定 | [localization](./localization/README.md) |

## ロケール

### 複数

| 規律 | 強さ | グループ |
|---|---|---|
| [表示言語と書式の地域は利用者が明示的に選べるようにし、ブラウザや端末の設定は初期値にだけ使う](./localization/locale-selection.md) | 既定 | [localization](./localization/README.md) |
| [システム間で渡す自然言語の文字列には言語と基本方向を付与し、受け手は推測より付与された情報を使う](./localization/string-language-direction.md) | 既定 | [localization](./localization/README.md) |
| [変数を含む文言は連結でなく一文のメッセージの書式で書き、翻訳者に文脈を渡し、擬似翻訳で未抽出とはみ出しを先に見つける](./localization/translatable-messages.md) | 既定 | [localization](./localization/README.md) |

## 配布

### する

| 規律 | 強さ | グループ |
|---|---|---|
| [配るシステムは、どの配置でも同じ初期の資格情報で認証できる状態を作らず、最初の管理者を配置ごとに確立する](./authentication/no-shared-initial-credentials.md) | 必須 | [authentication](./authentication/README.md) |
| [取り返せない資産を守る対策は、失ったときの影響に比例させて重ねる](./security/defense-in-depth.md) | 既定 | [security](./security/README.md) |
| [信頼境界の外へ公開するエントリポイントは必要なものだけにする](./security/minimal-attack-surface.md) | 必須 | [security](./security/README.md) |
| [守る資産、想定する攻撃者、信頼境界を脅威モデルに書き、境界を変える変更で更新する](./security/threat-model.md) | 既定 | [security](./security/README.md) |
| [配布するバイナリとイメージには、SBOM と来歴を添える](./supply-chain/distributed-artifact-provenance.md) | 既定 | [supply-chain](./supply-chain/README.md) |
| [配布した成果物には、修正を受け取る側へ届ける経路を用意する](./supply-chain/fix-delivery-for-distributed.md) | 既定 | [supply-chain](./supply-chain/README.md) |
| [配布したバージョンは付け直さず、変えるときは新しいバージョンを出す](./supply-chain/immutable-published-versions.md) | 必須 | [supply-chain](./supply-chain/README.md) |
| [法令が届け出を求める製品は、対象かどうかを役割と除外で判定し、悪用された脆弱性と重大な事故ごとに届け先と期限を前もって手順に定める](./supply-chain/statutory-vulnerability-reporting.md) | 必須 | [supply-chain](./supply-chain/README.md) |
| [配布する成果物は、受け取る側が使う前に出所と改ざんされていないことを検証できる形で渡す](./supply-chain/supply-chain-assurance.md) | 必須 | [supply-chain](./supply-chain/README.md) |
| [外部からの脆弱性の報告を受ける窓口と開示方針を公開する](./supply-chain/vulnerability-intake.md) | 既定 | [supply-chain](./supply-chain/README.md) |

## アクセス元

### 組織内ネットワーク

| 規律 | 強さ | グループ |
|---|---|---|
| [公開の操作が受け付ける要求と返す集合の大きさを、契約に書いた上限と許可する条件に限る](./apis/bounded-operations.md) | 既定 | [apis](./apis/README.md) |
| [信頼境界の外へ返すエラーは内部の詳細を含めず、詳細はサーバー側の記録に残す](./apis/public-error-shape.md) | 必須 | [apis](./apis/README.md) |
| [悪用されると影響の大きい操作の直前に、本人であることを確かめ直す](./authentication/reconfirm-high-impact-operations.md) | 既定 | [authentication](./authentication/README.md) |
| [要求から受け取るリダイレクト先は、同じオリジンの相対パスか許可リストの URL に限る](./authentication/redirect-destinations.md) | 必須 | [authentication](./authentication/README.md) |
| [判定できない要求と、保護の定めのないエンドポイントは拒否する](./authorization/default-deny.md) | 必須 | [authorization](./authorization/README.md) |
| [拒否と認証エンドポイントの応答で、他人の対象とアカウントの存在を区別させない](./authorization/opaque-denial.md) | 必須 | [authorization](./authorization/README.md) |
| [外部から形を制御できる入力の処理は、最悪の場合の計算量とメモリ量に上限を置く](./security/bounded-input-cost.md) | 必須 | [security](./security/README.md) |
| [取り返せない資産を守る対策は、失ったときの影響に比例させて重ねる](./security/defense-in-depth.md) | 既定 | [security](./security/README.md) |
| [信頼境界を越える通信は、相手を認証する暗号化された経路で行う](./security/encrypted-transport.md) | 必須 | [security](./security/README.md) |
| [セキュリティ検査が結論を出せないときは拒否し、途中までの処理を元に戻す](./security/fail-closed-security-checks.md) | 必須 | [security](./security/README.md) |
| [ページで実行するスクリプトの出所を限定し、ブラウザに宣言で強制させる](./security/page-script-sources.md) | 既定 | [security](./security/README.md) |
| [セキュリティイベントは、攻撃者が消せない置き場へすぐ送って保存し、少数の強い兆候にアラートを設定する](./security/security-event-trail.md) | 既定 | [security](./security/README.md) |
| [守る資産、想定する攻撃者、信頼境界を脅威モデルに書き、境界を変える変更で更新する](./security/threat-model.md) | 既定 | [security](./security/README.md) |

### インターネット

| 規律 | 強さ | グループ |
|---|---|---|
| [公開の操作が受け付ける要求と返す集合の大きさを、契約に書いた上限と許可する条件に限る](./apis/bounded-operations.md) | 既定 | [apis](./apis/README.md) |
| [信頼境界の外へ返すエラーは内部の詳細を含めず、詳細はサーバー側の記録に残す](./apis/public-error-shape.md) | 必須 | [apis](./apis/README.md) |
| [悪用されると影響の大きい操作の直前に、本人であることを確かめ直す](./authentication/reconfirm-high-impact-operations.md) | 既定 | [authentication](./authentication/README.md) |
| [要求から受け取るリダイレクト先は、同じオリジンの相対パスか許可リストの URL に限る](./authentication/redirect-destinations.md) | 必須 | [authentication](./authentication/README.md) |
| [判定できない要求と、保護の定めのないエンドポイントは拒否する](./authorization/default-deny.md) | 必須 | [authorization](./authorization/README.md) |
| [拒否と認証エンドポイントの応答で、他人の対象とアカウントの存在を区別させない](./authorization/opaque-denial.md) | 必須 | [authorization](./authorization/README.md) |
| [公開エンドポイントからの自動的な大量取得は、取得できる量と範囲を制限して抑え、意思表示を防御とみなさない](./security/automated-access-defense.md) | 既定 | [security](./security/README.md) |
| [外部から形を制御できる入力の処理は、最悪の場合の計算量とメモリ量に上限を置く](./security/bounded-input-cost.md) | 必須 | [security](./security/README.md) |
| [取り返せない資産を守る対策は、失ったときの影響に比例させて重ねる](./security/defense-in-depth.md) | 既定 | [security](./security/README.md) |
| [稼働中のシステムに対する自動の脆弱性スキャンをデプロイ前の検証に組み込み、手動のペネトレーションテストとは分ける](./security/dynamic-security-testing.md) | 既定 | [security](./security/README.md) |
| [信頼境界を越える通信は、相手を認証する暗号化された経路で行う](./security/encrypted-transport.md) | 必須 | [security](./security/README.md) |
| [セキュリティ検査が結論を出せないときは拒否し、途中までの処理を元に戻す](./security/fail-closed-security-checks.md) | 必須 | [security](./security/README.md) |
| [ページで実行するスクリプトの出所を限定し、ブラウザに宣言で強制させる](./security/page-script-sources.md) | 既定 | [security](./security/README.md) |
| [セキュリティイベントは、攻撃者が消せない置き場へすぐ送って保存し、少数の強い兆候にアラートを設定する](./security/security-event-trail.md) | 既定 | [security](./security/README.md) |
| [守る資産、想定する攻撃者、信頼境界を脅威モデルに書き、境界を変える変更で更新する](./security/threat-model.md) | 既定 | [security](./security/README.md) |
| [法令が届け出を求める製品は、対象かどうかを役割と除外で判定し、悪用された脆弱性と重大な事故ごとに届け先と期限を前もって手順に定める](./supply-chain/statutory-vulnerability-reporting.md) | 必須 | [supply-chain](./supply-chain/README.md) |
| [外部からの脆弱性の報告を受ける窓口と開示方針を公開する](./supply-chain/vulnerability-intake.md) | 既定 | [supply-chain](./supply-chain/README.md) |

## 呼び出し元

### 別プロセスか別マシン

| 規律 | 強さ | グループ |
|---|---|---|
| [サービス間の呼び出しでは、基盤が発行する短命のワークロードの識別子で呼び出し元を特定する](./authentication/workload-identity.md) | 既定 | [authentication](./authentication/README.md) |
| [判定できない要求と、保護の定めのないエンドポイントは拒否する](./authorization/default-deny.md) | 必須 | [authorization](./authorization/README.md) |
| [伝播するコンテキストにシークレットと個人情報を載せず、必要な処理へ引数で渡す](./observability/carrier-contents.md) | 必須 | [observability](./observability/README.md) |
| [セキュリティ検査が結論を出せないときは拒否し、途中までの処理を元に戻す](./security/fail-closed-security-checks.md) | 必須 | [security](./security/README.md) |

## 実行形態

### 常駐

| 規律 | 強さ | グループ |
|---|---|---|
| [起動時に設定と前提の全体を検証し、失敗したら処理を受ける前に止める](./lifecycle/fast-validated-startup.md) | 既定 | [lifecycle](./lifecycle/README.md) |
| [停止のシグナルで受付をやめ、ジョブをコミット済みか再実行できる状態にして終える](./lifecycle/graceful-shutdown.md) | 必須 | [lifecycle](./lifecycle/README.md) |
| [liveness は自身の状態だけで判定し、外部依存は readiness で示す](./lifecycle/liveness-vs-readiness.md) | 既定 | [lifecycle](./lifecycle/README.md) |
| [観測は名前と型の揃ったフィールドを持つイベントとして出し、事後に絞り込めるコンテキストと相関 ID を載せる](./observability/structured-events.md) | 既定 | [observability](./observability/README.md) |
| [システムの停止には、システムの外から主な経路、定時ジョブのシグナル、通知の経路を確かめて気づく](./reliability/outside-in-monitoring.md) | 既定 | [reliability](./reliability/README.md) |
| [セキュリティイベントは、攻撃者が消せない置き場へすぐ送って保存し、少数の強い兆候にアラートを設定する](./security/security-event-trail.md) | 既定 | [security](./security/README.md) |

### 都度起動

| 規律 | 強さ | グループ |
|---|---|---|
| [起動時に設定と前提の全体を検証し、失敗したら処理を受ける前に止める](./lifecycle/fast-validated-startup.md) | 既定 | [lifecycle](./lifecycle/README.md) |

## 永続データ

### 作り直せる

| 規律 | 強さ | グループ |
|---|---|---|
| [一つの業務操作の書き込みと、それに伴う記録を一つのコミットにまとめ、コミットの前の状態を成功として返さない](./consistency/state-event-atomicity.md) | 必須 | [consistency](./consistency/README.md) |
| [データの最適化どうしがぶつかるときは、正本を一つに保つこと、宣言で守ること、読む件数の順に優先する](./facts/data-optimization-order.md) | 既定 | [facts](./facts/README.md) |
| [導出データの再構築は、正本に記録された値だけから、外部への副作用を起こさずに行う](./facts/deterministic-rebuild.md) | 必須 | [facts](./facts/README.md) |
| [スキーマの移行は所有者ごとの forward-only の集合にし、各集合を一つのプロセスが直列に適用する](./migration/migration-applier.md) | 既定 | [migration](./migration/README.md) |
| [バージョンごとに形が違いうる保存のデータはバージョンを記録そのものに書き、読む側はバージョンで読み方を選んで知らないバージョンを拒む](./migration/self-describing-versions.md) | 既定 | [migration](./migration/README.md) |
| [一つの読み取りとコミットにおけるクエリ数を件数によらない上限に収め、関連する値はまとめて読む](./persistence/bounded-query-count.md) | 既定 | [persistence](./persistence/README.md) |
| [外部キーと判定のインデックスは設計の時点で置き、論理設計を崩す物理の最適化は計測した箇所にだけ入れる](./persistence/measured-physical-optimization.md) | 既定 | [persistence](./persistence/README.md) |
| [書き込みの振る舞いはアプリケーションに置き、データストアには宣言だけを置く](./persistence/no-datastore-procedures.md) | 既定 | [persistence](./persistence/README.md) |
| [可変属性は変更、保持、消去の単位ごとにテーブルへ分け、業務事実の行には正本を指す識別子だけを持たせる](./persistence/normalization.md) | 既定 | [persistence](./persistence/README.md) |
| [NULL を許す列は「値が無い」の一つの意味にだけ使い、無い理由を区別するなら理由を値か行の有無で持つ](./persistence/null-meaning.md) | 既定 | [persistence](./persistence/README.md) |
| [正本のデータストアと共有する一時データのストアは役割ごとに一つの製品にし、用途ごとに製品を足さない](./persistence/one-datastore-per-role.md) | 既定 | [persistence](./persistence/README.md) |
| [データの分割は計測で一つの置き場の限界を示してから入れ、分割キーは主なクエリと一つのコミットが一つのパーティションに閉じる値から選ぶ](./persistence/partition-key-choice.md) | 既定 | [persistence](./persistence/README.md) |
| [テーブル間の関係の意図は制約で表し、制約で表せない不変条件だけを書き込みの経路で守る](./persistence/relational-constraints.md) | 既定 | [persistence](./persistence/README.md) |
| [リソースの単位と同一性を業務の言葉で決めてから、生成した後に変えないキーを置く](./persistence/resource-identity.md) | 既定 | [persistence](./persistence/README.md) |

### 作り直せない

| 規律 | 強さ | グループ |
|---|---|---|
| [変更の各ステップは、セーフティネットの検査が通る状態を保ったまま、そのまま戻せる大きさにする](./change/incremental-reversible-change.md) | 既定 | [change](./change/README.md) |
| [移行で戻れなくなるステップの前に、戻る先を用意し、新旧の意味と値を照合してから進む](./change/verify-before-no-return.md) | 必須 | [change](./change/README.md) |
| [実在する利用者が依存する形は、互換を保つか、利用者を移行してから変える](./compatibility/keep-contracts-for-real-consumers.md) | 必須 | [compatibility](./compatibility/README.md) |
| [プライマリを切り替えるレプリケーションでは、確定を返した書き込みを失ってよい幅を約束から決め、二つのプライマリが同時に書き込みを受けないようにする](./consistency/replicated-failover.md) | 必須 | [consistency](./consistency/README.md) |
| [一つの業務操作の書き込みと、それに伴う記録を一つのコミットにまとめ、コミットの前の状態を成功として返さない](./consistency/state-event-atomicity.md) | 必須 | [consistency](./consistency/README.md) |
| [書き込みの判断が読む導出データは、事実と同じコミットで更新し、反映した事実のバージョンを確かめてから使う](./consistency/versioned-state-copy.md) | 必須 | [consistency](./consistency/README.md) |
| [契約と保存の表現は、値の範囲、精度、不在、バリアントを業務の値のまま保ち、黙って狭めない](./contracts/unambiguous-values.md) | 必須 | [contracts](./contracts/README.md) |
| [利用者のデータを消す、上書きする、外へ送る操作には、実行の後の取り消しか、実行の前の確認を備える](./experience/error-prevention-recovery.md) | 必須 | [experience](./experience/README.md) |
| [保持期間中の事実の行に対する更新と削除は、業務の書き込みの経路から、権限か経路の検査で拒否する](./facts/append-only-facts.md) | 必須 | [facts](./facts/README.md) |
| [データの最適化どうしがぶつかるときは、正本を一つに保つこと、宣言で守ること、読む件数の順に優先する](./facts/data-optimization-order.md) | 既定 | [facts](./facts/README.md) |
| [導出データの再構築は、正本に記録された値だけから、外部への副作用を起こさずに行う](./facts/deterministic-rebuild.md) | 必須 | [facts](./facts/README.md) |
| [状態の行き来の履歴が要る対象は、状態の列を更新せず、始まりと終わりの事実の対で表す](./facts/fact-state-time-relations.md) | 既定 | [facts](./facts/README.md) |
| [保存義務がある事実は意味と値を変えず、取り消しと訂正は元の事実を指す事実を足して表す](./facts/retained-facts-unchanged.md) | 必須 | [facts](./facts/README.md) |
| [シグナルのない停止の後も、コミット済みの状態と冪等な再実行で回復できる](./lifecycle/crash-tolerance.md) | 必須 | [lifecycle](./lifecycle/README.md) |
| [別のデータストアへの切り替えは、書き込みを止めた同じ時点で新旧を照合し、通った後に読み書きを一度に移す](./migration/datastore-cutover.md) | 必須 | [migration](./migration/README.md) |
| [保存形式を変える移行は、事実の意味と値を照合で確かめて保ち、記録の無い値は不明として表す](./migration/fact-preserving-migrations.md) | 必須 | [migration](./migration/README.md) |
| [スキーマの移行は所有者ごとの forward-only の集合にし、各集合を一つのプロセスが直列に適用する](./migration/migration-applier.md) | 既定 | [migration](./migration/README.md) |
| [スキーマか置き場を移すときは、照合の基準を移す前に決め、同じ時点の新旧を全件で比べてから戻れなくなるステップへ進む](./migration/migration-reconciliation.md) | 必須 | [migration](./migration/README.md) |
| [古い構造を使う経路が動いている間は互換のない変更を一度で適用せず、止めて切り替えるか互換を保つステップに分ける](./migration/schema-change-cutover.md) | 必須 | [migration](./migration/README.md) |
| [バージョンごとに形が違いうる保存のデータはバージョンを記録そのものに書き、読む側はバージョンで読み方を選んで知らないバージョンを拒む](./migration/self-describing-versions.md) | 既定 | [migration](./migration/README.md) |
| [一つの読み取りとコミットにおけるクエリ数を件数によらない上限に収め、関連する値はまとめて読む](./persistence/bounded-query-count.md) | 既定 | [persistence](./persistence/README.md) |
| [定義は移行だけが変え、業務の書き込みには参照させるだけにする](./persistence/definitions-by-migration.md) | 既定 | [persistence](./persistence/README.md) |
| [外部キーと判定のインデックスは設計の時点で置き、論理設計を崩す物理の最適化は計測した箇所にだけ入れる](./persistence/measured-physical-optimization.md) | 既定 | [persistence](./persistence/README.md) |
| [書き込みの振る舞いはアプリケーションに置き、データストアには宣言だけを置く](./persistence/no-datastore-procedures.md) | 既定 | [persistence](./persistence/README.md) |
| [可変属性は変更、保持、消去の単位ごとにテーブルへ分け、業務事実の行には正本を指す識別子だけを持たせる](./persistence/normalization.md) | 既定 | [persistence](./persistence/README.md) |
| [NULL を許す列は「値が無い」の一つの意味にだけ使い、無い理由を区別するなら理由を値か行の有無で持つ](./persistence/null-meaning.md) | 既定 | [persistence](./persistence/README.md) |
| [正本のデータストアと共有する一時データのストアは役割ごとに一つの製品にし、用途ごとに製品を足さない](./persistence/one-datastore-per-role.md) | 既定 | [persistence](./persistence/README.md) |
| [データの分割は計測で一つの置き場の限界を示してから入れ、分割キーは主なクエリと一つのコミットが一つのパーティションに閉じる値から選ぶ](./persistence/partition-key-choice.md) | 既定 | [persistence](./persistence/README.md) |
| [テーブル間の関係の意図は制約で表し、制約で表せない不変条件だけを書き込みの経路で守る](./persistence/relational-constraints.md) | 既定 | [persistence](./persistence/README.md) |
| [リソースの単位と同一性を業務の言葉で決めてから、生成した後に変えないキーを置く](./persistence/resource-identity.md) | 既定 | [persistence](./persistence/README.md) |
| [消去の義務がある値は、残す行に置かず、それを主キーで指す別のテーブルに置く](./privacy/erasable-values-apart.md) | 既定 | [privacy](./privacy/README.md) |
| [作り直せない正本は、別の故障の範囲と別の権限に置いたバックアップから実際に復元できることを確かめる](./reliability/restorable-backups.md) | 必須 | [reliability](./reliability/README.md) |
| [記録の時刻は一つの時計で、書き込みの経路が値を渡せない形で、行を書く時点の時刻にする](./time/record-time-source.md) | 既定 | [time](./time/README.md) |
| [活動の時刻、記録の時刻、適用の始まりを別の値にし、業務事実には活動の時刻を一つだけ持たせる](./time/time-axes.md) | 既定 | [time](./time/README.md) |

## 正本の所在

### システム内

| 規律 | 強さ | グループ |
|---|---|---|
| [作り直せない正本は、別の故障の範囲と別の権限に置いたバックアップから実際に復元できることを確かめる](./reliability/restorable-backups.md) | 必須 | [reliability](./reliability/README.md) |

### システム外

| 規律 | 強さ | グループ |
|---|---|---|
| [正本がシステムの外の既存の置き場にあるなら、そこを直接読み書きし、システムの中に正本を作らない](./facts/source-stays-in-place.md) | 既定 | [facts](./facts/README.md) |

## 保存義務

### あり

| 規律 | 強さ | グループ |
|---|---|---|
| [保持期間中の事実の行に対する更新と削除は、業務の書き込みの経路から、権限か経路の検査で拒否する](./facts/append-only-facts.md) | 必須 | [facts](./facts/README.md) |
| [締めた期間に属する事実は書き込みを拒み、締めの後に見つかった誤りは、訂正を記す期間の事実として元を指して足す](./facts/closed-period-corrections.md) | 既定 | [facts](./facts/README.md) |
| [状態の行き来の履歴が要る対象は、状態の列を更新せず、始まりと終わりの事実の対で表す](./facts/fact-state-time-relations.md) | 既定 | [facts](./facts/README.md) |
| [保存義務がある事実は意味と値を変えず、取り消しと訂正は元の事実を指す事実を足して表す](./facts/retained-facts-unchanged.md) | 必須 | [facts](./facts/README.md) |
| [保持期限を過ぎた事実は閉じた期間の単位で消し、開いた期間は残す](./facts/retention-deletion.md) | 必須 | [facts](./facts/README.md) |
| [保存形式を変える移行は、事実の意味と値を照合で確かめて保ち、記録の無い値は不明として表す](./migration/fact-preserving-migrations.md) | 必須 | [migration](./migration/README.md) |
| [消去の義務がある値は、残す行に置かず、それを主キーで指す別のテーブルに置く](./privacy/erasable-values-apart.md) | 既定 | [privacy](./privacy/README.md) |
| [活動の時刻、記録の時刻、適用の始まりを別の値にし、業務事実には活動の時刻を一つだけ持たせる](./time/time-axes.md) | 既定 | [time](./time/README.md) |

## 個人情報

### 含む

| 規律 | 強さ | グループ |
|---|---|---|
| [保持期限を過ぎた事実は閉じた期間の単位で消し、開いた期間は残す](./facts/retention-deletion.md) | 必須 | [facts](./facts/README.md) |
| [個人に由来するデータを匿名として外へ出す前に、受け手が使える補助の情報と出した物の組み合わせで本人を識別できないことを判定する](./privacy/anonymity-before-release.md) | 必須 | [privacy](./privacy/README.md) |
| [個人情報の漏えいに備え、報告の要否の判定、当局への報告、本人への通知の期限と担当を前もって決める](./privacy/breach-response.md) | 必須 | [privacy](./privacy/README.md) |
| [本人の識別子から全ての置き場を検索できるようにし、開示、訂正、消去、利用の停止の請求に期限内に応える](./privacy/data-subject-requests.md) | 必須 | [privacy](./privacy/README.md) |
| [利用者の端末から第三者へ送らせる処理は、送信の目的ごとに、表示で足りるか、同意を得るまで止めるかを決め、拒否と撤回で以後の送信を止める](./privacy/device-transmission-choice.md) | 必須 | [privacy](./privacy/README.md) |
| [消去の義務がある値は、残す行に置かず、それを主キーで指す別のテーブルに置く](./privacy/erasable-values-apart.md) | 既定 | [privacy](./privacy/README.md) |
| [個人情報は目的に要る項目だけを持ち、観測には識別子で載せる](./privacy/minimize-personal-data.md) | 必須 | [privacy](./privacy/README.md) |
| [本人以外の個人情報を読む経路は、誰がどの本人のどの項目をいつ読んだかを、漏えいの調査に使える形で前もって記録する](./privacy/personal-data-access-records.md) | 既定 | [privacy](./privacy/README.md) |
| [本人へのリスクが高い処理は、作る前に影響を評価し、リスクと対策を記録する](./privacy/privacy-impact-assessment.md) | 既定 | [privacy](./privacy/README.md) |
| [個人情報の処理ごとに、目的、根拠、項目、渡す先、期限、適用する法令を要求の段階で記録する](./privacy/processing-register.md) | 必須 | [privacy](./privacy/README.md) |
| [個人情報には保持の期限を定め、全てのコピーから消せる形で保存する](./privacy/retention-and-erasure.md) | 必須 | [privacy](./privacy/README.md) |
| [法令が影響評価を求める処理は評価を終えてから始め、対策の後も高いリスクが残るなら当局との事前協議を経て始める](./privacy/statutory-impact-assessment.md) | 必須 | [privacy](./privacy/README.md) |
| [個人情報を外部へ渡す先ごとに、委託か提供か、所在の国、保持と二次利用の条件を確かめてから送る](./privacy/third-party-processing.md) | 必須 | [privacy](./privacy/README.md) |
| [保存データの暗号化は防ぐ脅威に合うレイヤーで行い、鍵は暗号文と別の場所と権限で管理する](./security/encryption-at-rest.md) | 既定 | [security](./security/README.md) |

## 法令や契約の要求

### あり

| 規律 | 強さ | グループ |
|---|---|---|
| [障害のある人からの個別の求めを受ける窓口と、UI で行えない手続きを別の手段で行う手順を、基準への適合とは別に用意する](./accessibility/accommodation-requests.md) | 必須 | [accessibility](./accessibility/README.md) |
| [法令や契約によるアクセシビリティの要求は、市場、対象、立場、適用日から適用される要求とバージョンを先に判定して記録し、その要求を満たしてから提供する](./accessibility/mandated-conformance.md) | 必須 | [accessibility](./accessibility/README.md) |
| [説明責任を負う操作は、消えない証跡として追記する](./audit-trail/append-accountable-operations.md) | 必須 | [audit-trail](./audit-trail/README.md) |
| [システムが従う業務の法令を一覧にし、改正を施行日から逆算して要件と変更の計画に入れる](./business/statutory-change-tracking.md) | 既定 | [business](./business/README.md) |
| [法令が求める時間の記録は客観的な記録から作り、種類ごとに分けて記録し、上限ごとに数える時間と期間を規則として集計する](./business/statutory-time-records.md) | 既定 | [business](./business/README.md) |
| [通信販売の最終確認の画面に、法定の表示事項と申込みになることを示し、その画面から申込みの内容を確かめて訂正できるようにする](./experience/final-confirmation-display.md) | 必須 | [experience](./experience/README.md) |
| [保持期限を過ぎた事実は閉じた期間の単位で消し、開いた期間は残す](./facts/retention-deletion.md) | 必須 | [facts](./facts/README.md) |
| [広告のメールと SMS は事前に同意した相手にだけ送り、同意の記録を残し、送り先の法域が定める表示と停止の手段を載せて、停止の求めの後は送らない](./notifications/promotional-consent.md) | 必須 | [notifications](./notifications/README.md) |
| [利用者の端末から第三者へ送らせる処理は、送信の目的ごとに、表示で足りるか、同意を得るまで止めるかを決め、拒否と撤回で以後の送信を止める](./privacy/device-transmission-choice.md) | 必須 | [privacy](./privacy/README.md) |
| [法令が影響評価を求める処理は評価を終えてから始め、対策の後も高いリスクが残るなら当局との事前協議を経て始める](./privacy/statutory-impact-assessment.md) | 必須 | [privacy](./privacy/README.md) |

## 外部の利用者

### いる

| 規律 | 強さ | グループ |
|---|---|---|
| [外部へ返す失敗は、呼び出し側が次の行動を機械的に選べる分類で返し、入力の誤りは位置を添えてまとめて返す](./apis/actionable-errors.md) | 既定 | [apis](./apis/README.md) |
| [公開の操作が受け付ける要求と返す集合の大きさを、契約に書いた上限と許可する条件に限る](./apis/bounded-operations.md) | 既定 | [apis](./apis/README.md) |
| [信頼境界の外へ返すエラーは内部の詳細を含めず、詳細はサーバー側の記録に残す](./apis/public-error-shape.md) | 必須 | [apis](./apis/README.md) |
| [ページを辿って全体を処理する読み取りは、一意のキーで終わる並び順と、並び順の値で指す続きの位置により、要素を重複も欠落もさせない](./apis/stable-pagination.md) | 必須 | [apis](./apis/README.md) |
| [拒否と認証エンドポイントの応答で、他人の対象とアカウントの存在を区別させない](./authorization/opaque-denial.md) | 必須 | [authorization](./authorization/README.md) |
| [変更の各ステップは、セーフティネットの検査が通る状態を保ったまま、そのまま戻せる大きさにする](./change/incremental-reversible-change.md) | 既定 | [change](./change/README.md) |
| [公開した契約、バージョン、機能を止めるときは、利用者が移行できる期間と経路を先に示し、残っている利用を測ってから止める](./compatibility/announced-retirement.md) | 既定 | [compatibility](./compatibility/README.md) |
| [契約の互換性を壊す変更は、配布する前に機械の照合で見つける](./compatibility/check-contract-changes.md) | 既定 | [compatibility](./compatibility/README.md) |
| [互換性の処理は契約の境界に閉じ込め、正本のモデルは現在の意味だけで保つ](./compatibility/compatibility-isolation.md) | 既定 | [compatibility](./compatibility/README.md) |
| [イベントと永続化したジョブの形は、新旧が並行して届く間もコンシューマーを壊さずに変える](./compatibility/event-contract-versioning.md) | 必須 | [compatibility](./compatibility/README.md) |
| [実在する利用者が依存する形は、互換を保つか、利用者を移行してから変える](./compatibility/keep-contracts-for-real-consumers.md) | 必須 | [compatibility](./compatibility/README.md) |
| [外部の利用者との契約の型は業務モデルの型と別に用意し、境界で変換する](./contracts/contract-model-separation.md) | 既定 | [contracts](./contracts/README.md) |
| [契約と保存の表現は、値の範囲、精度、不在、バリアントを業務の値のまま保ち、黙って狭めない](./contracts/unambiguous-values.md) | 必須 | [contracts](./contracts/README.md) |
| [配布するものの利用者向けの文書は英語を正本にし、訳は同じ変更で合わせる](./documentation/published-docs-in-english.md) | 既定 | [documentation](./documentation/README.md) |
| [システム間で渡す自然言語の文字列には言語と基本方向を付与し、受け手は推測より付与された情報を使う](./localization/string-language-direction.md) | 既定 | [localization](./localization/README.md) |
| [外へ送る Webhook は少なくとも一度の配信と順序を保証しないことを契約に書き、取りこぼしを取り戻す一覧を併せて提供する](./messaging/outbound-webhook-delivery.md) | 既定 | [messaging](./messaging/README.md) |
| [外部の利用者に出る名前は出す前に決め、それ以外の名前は理解が深まるたびに直す](./naming/rename-cost-by-scope.md) | 既定 | [naming](./naming/README.md) |

## 計画停止

前提の最初の文でこの性質を使う規律はない。

## 可用性の合意

### あり

| 規律 | 強さ | グループ |
|---|---|---|
| [利用者と合意した可用性は、合意の定義どおりに測り、合意より厳しい内部目標と停止の扱いで守る](./reliability/availability-agreements.md) | 必須 | [reliability](./reliability/README.md) |

## 同時更新

### あり

| 規律 | 強さ | グループ |
|---|---|---|
| [正しさのための排他は自作の合意で決めず、書き込み先が単調に増える番号で古い保持者の書き込みを拒む](./consistency/fenced-exclusive-writes.md) | 必須 | [consistency](./consistency/README.md) |
| [複数の場所で同じ対象を書かせるなら、衝突を時刻の後勝ちで解かず、値の意味に応じたマージか利用者への提示で解く](./consistency/multi-site-write-conflicts.md) | 既定 | [consistency](./consistency/README.md) |

## テナント

### 複数

| 規律 | 強さ | グループ |
|---|---|---|
| [認可は保護対象に触れる前に、操作と個々の対象の両方で評価する](./authorization/evaluate-at-entry.md) | 必須 | [authorization](./authorization/README.md) |
| [一覧と検索は、許された行だけを問い合わせの条件で絞る](./authorization/filter-collections.md) | 必須 | [authorization](./authorization/README.md) |
| [顧客ごとの工程と機能の差は、用意したコンポーネントの有効・無効と値を顧客の設定として持ち、一つのコードで全ての顧客に対応する](./configuration/per-customer-settings.md) | 既定 | [configuration](./configuration/README.md) |
| [テナントの行を持つテーブルは、テナントを含む一意制約と複合外部キーで、他のテナントの行との衝突と参照を拒む](./persistence/tenant-scoped-rows.md) | 既定 | [persistence](./persistence/README.md) |
| [テナントを分ける単位は、層ごとに分離の要求とコストで選び、選んだ形をテナントごとに記録する](./tenancy/tenancy-model.md) | 既定 | [tenancy](./tenancy/README.md) |
| [テナントは検証した資格情報から決め、全ての読み書きと非同期のジョブに含める](./tenancy/tenant-isolation.md) | 必須 | [tenancy](./tenancy/README.md) |
| [テナントのオンボーディング、停止、オフボーディングは、手作業でなく製品の操作として作る](./tenancy/tenant-lifecycle.md) | 既定 | [tenancy](./tenancy/README.md) |

## 寿命

### 期限つき

| 規律 | 強さ | グループ |
|---|---|---|
| [現在の意味はコメントでなくコードの構造と名前で表し、読めない箇所はコメントを足さずにコードを直す](./code/code-as-documentation.md) | 既定 | [code](./code/README.md) |
| [ドキュメントコメントは、公開 API の宣言と、名前と型から契約が読めない非公開の宣言に、契約を書く](./code/declaration-contracts.md) | 既定 | [code](./code/README.md) |
| [分割は凝集で決め、大きさのしきい値は見直しの契機に使う](./code/split-by-cohesion.md) | 既定 | [code](./code/README.md) |
| [判断の理由は Git のコミットとコードの注釈に置き、今も適用されている既定からの逸脱だけを、システムの性質と同じ一か所に現在の一覧として保つ](./documentation/decision-records.md) | 既定 | [documentation](./documentation/README.md) |
| [継続する読み手の文書と作業の記録を分け、作業の記録は保守の対象にしない](./documentation/separate-document-types.md) | 既定 | [documentation](./documentation/README.md) |

### 継続する

| 規律 | 強さ | グループ |
|---|---|---|
| [稼働中のシステムの置き換えは、旧システムの振る舞いを洗い出して照合の基準にし、忠実さの線を決めてから、機能ごとに経路を切り替えて移す](./change/legacy-replacement.md) | 既定 | [change](./change/README.md) |
| [現在の意味はコメントでなくコードの構造と名前で表し、読めない箇所はコメントを足さずにコードを直す](./code/code-as-documentation.md) | 既定 | [code](./code/README.md) |
| [ドキュメントコメントは、公開 API の宣言と、名前と型から契約が読めない非公開の宣言に、契約を書く](./code/declaration-contracts.md) | 既定 | [code](./code/README.md) |
| [分割は凝集で決め、大きさのしきい値は見直しの契機に使う](./code/split-by-cohesion.md) | 既定 | [code](./code/README.md) |
| [変更はデプロイと公開を分け、影響を受ける範囲を段階的に広げ、各ステージで目標の指標を見て進めるか戻すかを決める](./delivery/progressive-exposure.md) | 既定 | [delivery](./delivery/README.md) |
| [判断の理由は Git のコミットとコードの注釈に置き、今も適用されている既定からの逸脱だけを、システムの性質と同じ一か所に現在の一覧として保つ](./documentation/decision-records.md) | 既定 | [documentation](./documentation/README.md) |
| [継続する読み手の文書と作業の記録を分け、作業の記録は保守の対象にしない](./documentation/separate-document-types.md) | 既定 | [documentation](./documentation/README.md) |
| [UI の文言はコンポーネントのコードから分けて一つのリソースに集め、文言の変更をコンポーネントの変更とは別に修正して確認できるようにする](./localization/message-resources.md) | 既定 | [localization](./localization/README.md) |
| [観測は名前と型の揃ったフィールドを持つイベントとして出し、事後に絞り込めるコンテキストと相関 ID を載せる](./observability/structured-events.md) | 既定 | [observability](./observability/README.md) |
| [容量は測った限界点と需要の見込みから余裕を持って用意し、基盤の上限も容量として同じ一覧で扱う](./performance/capacity-headroom.md) | 既定 | [performance](./performance/README.md) |
| [性能は目標の指標で、本番に近い負荷の形と状態で測り、目標を外れ始める負荷を知る](./performance/performance-measurement.md) | 既定 | [performance](./performance/README.md) |
| [性能の劣化は、変更の無い実行でのばらつきの幅を測ってから閾値を置き、ばらつきの小さい量だけを受入の判定に使う](./performance/performance-regression-detection.md) | 既定 | [performance](./performance/README.md) |
| [運用のアラートは失敗と回復の状態遷移ごとに一件ずつ送り、失敗が続いても増やさず、失敗と回復の記録から状態を示す](./reliability/alert-lifecycle.md) | 既定 | [reliability](./reliability/README.md) |
| [システムへのアクセスに使う公開ドメインは、登録の期限、支払いの経路、更新の担当者を決め、自動更新とは別に期限を監視する](./reliability/domain-registration-continuity.md) | 既定 | [reliability](./reliability/README.md) |
| [システムの停止には、システムの外から主な経路、定時ジョブのシグナル、通知の経路を確かめて気づく](./reliability/outside-in-monitoring.md) | 既定 | [reliability](./reliability/README.md) |
| [デプロイ先を丸ごと失っても別の場所に再構築できるよう、再構築に必要なものとツールを、失うデプロイ先の外に置く](./reliability/rebuild-from-loss.md) | 既定 | [reliability](./reliability/README.md) |
| [運用するシステムは、利用者から見た成功、遅延、容量の目標を観測できる比で定め、対策と変更の速さをその目標で決める](./reliability/service-level-objectives.md) | 既定 | [reliability](./reliability/README.md) |
| [人を呼ぶアラートは利用者に見える症状とエラーバジェットを消費する速さで出し、すぐ動かなくてよい兆候はチケットへ回す](./reliability/symptom-based-alerts.md) | 既定 | [reliability](./reliability/README.md) |
| [利用者の行動を変えるための機能は成果の仮説として扱い、作る前に期待する指標の変化と判定基準を書き、比較できる測り方で判定する](./requirements/outcome-hypotheses.md) | 既定 | [requirements](./requirements/README.md) |
| [配布した成果物には、修正を受け取る側へ届ける経路を用意する](./supply-chain/fix-delivery-for-distributed.md) | 既定 | [supply-chain](./supply-chain/README.md) |
| [エージェントが作った変更は、意図と触れた境界を添え、受け入れる人が意図と影響を説明できるときだけ受け入れる](../process/rules/understood-changes.md) | 既定 | [作業の規律](../process/README.md) |

## AI モデル

### あり

| 規律 | 強さ | グループ |
|---|---|---|
| [AI モデルで作る機能は、受入の基準を数で先に決め、モデルを使わないベースライン実装と比べて採否と方式を決める](./ai/adoption-against-baseline.md) | 既定 | [ai](./ai/README.md) |
| [エージェントの長期記憶は、書き手と読み手、残してよい内容、出所、用途ごとの失効を決め、失効した記憶を後の実行の判断に使わない](./ai/agent-memory.md) | 既定 | [ai](./ai/README.md) |
| [評価セットは本番で受ける入力の分布から取り、調整と学習に使った例と分け、バージョンを固定して結果に結びつける](./ai/eval-data-separation.md) | 既定 | [ai](./ai/README.md) |
| [モデルの出力の評価は、実際の出力の誤り分析で失敗の種類を決め、種類ごとに合否と理由で判定する](./ai/evals-from-error-analysis.md) | 既定 | [ai](./ai/README.md) |
| [誤りうるモデルの出力は、AI の出力であることと根拠を示し、利用者が確かめて直せる形で出す](./ai/fallible-output-presentation.md) | 既定 | [ai](./ai/README.md) |
| [モデルの呼び出しは期限と再試行とコストに上限を置き、トークン数とコストを呼び出しごとに記録する](./ai/model-call-limits.md) | 既定 | [ai](./ai/README.md) |
| [モデルと素材の利用は、利用条件、法令、任意の指針を分けて、立場と用途ごとに該当するものを確かめ、確かめた版と日とともに記録する](./ai/model-terms-and-obligations.md) | 既定 | [ai](./ai/README.md) |
| [本番のモデルの品質は入力と出力の分布と利用者の反応で観測し、本番の失敗を評価セットへ戻す](./ai/production-quality-monitoring.md) | 既定 | [ai](./ai/README.md) |
| [金銭、安全、権利に直結する判断の値は決定的な規則か人が決め、モデルには規則が作った候補を通すか却下するかだけを返させる](./ai/rule-bounded-model-decisions.md) | 既定 | [ai](./ai/README.md) |
| [モデルの出力は構造化して受け取って境界で検証し、業務の用語に変換してから業務の判断に使う](./ai/structured-model-output.md) | 既定 | [ai](./ai/README.md) |
| [信頼できない内容を読んだモデルの出力で起こせる操作を設計で絞り、私的なデータへのアクセスと外部への送信を同じ実行に揃えない](./ai/untrusted-content-capability-limits.md) | 既定 | [ai](./ai/README.md) |
| [モデルとプロンプトと生成設定の組をバージョンとして管理し、替えるときは旧と新を同じ回帰評価で比べて段階的に切り替える](./ai/versioned-model-changes.md) | 既定 | [ai](./ai/README.md) |
| [手順を事前に決められるタスクは固定のワークフローで作り、自律エージェントには反復と権限の上限と、取り消せない操作の前の人の承認を置く](./ai/workflow-before-autonomy.md) | 既定 | [ai](./ai/README.md) |

## 金額

### 扱う

| 規律 | 強さ | グループ |
|---|---|---|
| [業務システムは業務の事実を会計へ渡し、仕訳のルールは会計側に置く](./business/accounting-handoff.md) | 既定 | [business](./business/README.md) |
| [総額を分けるときは、分ける基準と端数の寄せ方を名の付いた規則にし、分けた額の和が総額に等しいことを不変条件にする](./business/allocation-preserves-total.md) | 既定 | [business](./business/README.md) |
| [システムの中でお金の残高の正本を持つなら、動きを合計がゼロになる記入の組として一つの取引で書き、残高は記入から導く](./business/balanced-entries.md) | 既定 | [business](./business/README.md) |
| [外貨の金額は通貨と額を組で持ち、換算のレートを目的と時点で選び、使ったレートを記録して換算の前の額を残す](./business/foreign-currency-amounts.md) | 既定 | [business](./business/README.md) |
| [返品と返金は元の取引を指す逆の取引として記録し、元の単価、税率、配分を引き継ぐ](./business/returns-against-original.md) | 既定 | [business](./business/README.md) |
| [金額の丸めは、法令か契約が定める位置と方式で一度だけ行い、その規則を一箇所に置く](./business/rounding-points.md) | 既定 | [business](./business/README.md) |
