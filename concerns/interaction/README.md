# interaction

interaction が守るのは、利用者が操作の結果を正しく知り、誤った操作で作り直せないデータや取り消せない送信を失わず、利用者の利益に反する選択へ導かれないことである。これが壊れると、利用者は結果を取り違えて操作を繰り返し、一度の誤操作で取り返せない損失を負う。
最適化するのは、利用者が慣習と前の画面で学んだことをそのまま使え、考え込まずに操作を終えられることである。

- 対象: 利用者の操作の受け方と応え方、誤りの防ぎ方と戻し方、使いやすさの評価（画面に何をどこにどの順で見せるかは presentation、障害のある人を含む誰もが使えるための基準は accessibility、文言の言語と地域の書式は localization、利用者へ送る通知は notifications、手順書の書き方は documentation）
- 前提: `UI: ターミナル / GUI`

## 問い


<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 利用者のデータを消す、上書きする、外へ送る操作の誤りを、どう防ぐか戻させるか。 | [利用者のデータを消す、上書きする、外へ送る操作には、実行の後の取り消しか、実行の前の確認を備える](./error-prevention-recovery.md) | 必須 | 常に |
| 通信販売の最終確認の画面に、何を示し、どんな操作を置くか。 | [通信販売の最終確認の画面に、法定の表示事項と申込みになることを示し、その画面から申込みの内容を確かめて訂正できるようにする](./final-confirmation-display.md) | 必須 | `法令や契約の要求: あり`、`UI: GUI` |
| 利用者の利益に反する選択へ誘導する表示と、始めた操作の止め方をどう扱うか。 | [利用者を利益に反する選択へ誘導する表示を置かず、始めることと同じ手間で止められるようにする](./non-deceptive-design.md) | 必須 | 常に |
| 同じ目的の入力、表示、操作の後の遷移を、画面ごとにどう作るか。 | [同じ目的の入力、表示、操作の後の遷移は、どの画面でも同じコンポーネントと同じ振る舞いにする](./consistent-components.md) | 既定 | 常に |
| 候補が決まっている値と、前の選択で候補が変わる値を、画面でどう受けるか。 | [候補が決まっている値は自由入力でなく選択で受け、連動する選択肢は成り立つ組み合わせだけを出す](./constrained-input.md) | 既定 | 常に |
| 自由入力の書き方の揺れと検証の結果を、どう扱いどこで示すか。 | [自由入力の書き方の揺れはシステムの側で正規化し、検証の結果は入力を終えた時点で項目の近くに直し方と一緒に示す](./forgiving-free-input.md) | 既定 | 常に |
| 機能しない操作と、権限や前提の欠けた操作を、どう見せるか。 | [機能しない操作を機能するように見せず、権限や前提の欠けた操作は非活性にして理由を示す](./honest-capability-display.md) | 既定 | 常に |
| 操作への反応と、処理の現状と結果を、いつどう示すか。 | [操作に即時に反応し、システムの現状と結果を示す](./immediate-feedback.md) | 既定 | 常に |
| 対話できない呼び出しで、入力や確認が足りないときにどうするか。 | [対話できない呼び出しでは入力を待たず、必要な入力が無ければ副作用を起こす前に理由を返して失敗する](./non-interactive-callers.md) | 既定 | `UI: ターミナル` |
| 入力の既定値として、どの値を選択済みにするか。 | [多くの利用者がそのまま受け入れる値だけを選択済みにし、利用者の不利になる値と予測できない項目は選択済みにしない](./predictable-defaults.md) | 既定 | 常に |
| 完了へ進む操作と同格の操作を、画面でどう際立たせるか。 | [完了へ進む操作が定まる画面では、その操作を際立たせる](./primary-action-defaults.md) | 既定 | `UI: GUI` |
| 同じ操作の意味を状態で変えるモードとモーダルを、どう扱うか。 | [同じ操作の意味を状態で変えるモードは減らし、残すなら今のモードを常に見せて抜けた先を一つにそろえ、モーダルは続ける前に答えが要る判断に限る](./visible-modes.md) | 既定 | 常に |

### 手段

- [error-prevention-recovery](./error-prevention-recovery.md)
  - [TTY の判定は標準入出力ごとに行い、非対話の判定には入力の TTY と明示の指定を使う](../../means/cli.md#tty-の判定は標準入出力ごとに行い非対話の判定には入力の-tty-と明示の指定を使う)（means/cli.md）
  - [非対話の承認は対象を特定したフラグで受け、プレビューは実行と同じ入力の解決と計画を使う](../../means/cli.md#非対話の承認は対象を特定したフラグで受けプレビューは実行と同じ入力の解決と計画を使う)（means/cli.md）
- [consistent-components](./consistent-components.md)
  - [選択肢は入力先の操作が公開する集合から ui port で受け、区分は識別子で送る](../../means/skeleton/surfaces/viewer/layout.md#選択肢は入力先の操作が公開する集合から-ui-port-で受け区分は識別子で送る)（means/skeleton/surfaces/viewer/layout.md）
  - [見た目の値はデザイントークンに集め、振る舞いはヘッドレスのコンポーネントに置く](../../means/skeleton/surfaces/viewer/layout.md#見た目の値はデザイントークンに集め振る舞いはヘッドレスのコンポーネントに置く)（means/skeleton/surfaces/viewer/layout.md）
  - [同じ種類の値の入力は、プロジェクトで一つの入力コンポーネントと一つの候補のソースで受ける](../../means/typescript/viewer.md#同じ種類の値の入力はプロジェクトで一つの入力コンポーネントと一つの候補のソースで受ける)（means/typescript/viewer.md）
  - [見た目は `@theme` のトークンとマークアップのクラスで組み立て、実行時にスタイルを生成しない](../../means/typescript/viewer.md#見た目は-theme-のトークンとマークアップのクラスで組み立て実行時にスタイルを生成しない)（means/typescript/viewer.md）
- [constrained-input](./constrained-input.md)
  - [選択肢は入力先の操作が公開する集合から ui port で受け、区分は識別子で送る](../../means/skeleton/surfaces/viewer/layout.md#選択肢は入力先の操作が公開する集合から-ui-port-で受け区分は識別子で送る)（means/skeleton/surfaces/viewer/layout.md）
  - [候補が決まる値は Kobalte の選択と専用の入力で受け、連動する候補は書き込める派生で外す](../../means/typescript/viewer.md#候補が決まる値は-kobalte-の選択と専用の入力で受け連動する候補は書き込める派生で外す)（means/typescript/viewer.md）
- [forgiving-free-input](./forgiving-free-input.md)
  - [入力途中の値を伝えない項目は `value` 属性で結ばず、確定した値が変わったときだけ書き込む](../../means/typescript/viewer.md#入力途中の値を伝えない項目は-value-属性で結ばず確定した値が変わったときだけ書き込む)（means/typescript/viewer.md）
- [immediate-feedback](./immediate-feedback.md)
  - [再実行とキャンセルの結果は、業務の確定の前か後かを区別して表示する](../../means/cli.md#再実行とキャンセルの結果は業務の確定の前か後かを区別して表示する)（means/cli.md）
  - [重い同期の計算は Web Worker へ移す](../../means/typescript/coordination.md#重い同期の計算は-web-worker-へ移す)（means/typescript/coordination.md）
  - [表示までの時間は、ブラウザで入力と表示の時刻を測る結合テストで判定する](../../means/typescript/inspection.md#表示までの時間はブラウザで入力と表示の時刻を測る結合テストで判定する)（means/typescript/inspection.md）
  - [答えを待つ間も入力と周りの表示を進める remote は、`createMemo` の代わりに `createDeferred` で読む](../../means/typescript/viewer.md#答えを待つ間も入力と周りの表示を進める-remote-はcreatememo-の代わりに-createdeferred-で読む)（means/typescript/viewer.md）
- [non-interactive-callers](./non-interactive-callers.md)
  - [TTY の判定は標準入出力ごとに行い、非対話の判定には入力の TTY と明示の指定を使う](../../means/cli.md#tty-の判定は標準入出力ごとに行い非対話の判定には入力の-tty-と明示の指定を使う)（means/cli.md）
- [predictable-defaults](./predictable-defaults.md)
  - [選択のコンポーネントは、予測できる既定値がある項目を除き、未選択の状態で表示する](../../means/typescript/viewer.md#選択のコンポーネントは予測できる既定値がある項目を除き未選択の状態で表示する)（means/typescript/viewer.md）

<!-- generated:end -->
