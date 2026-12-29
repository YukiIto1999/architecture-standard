# viewer

## remote の値は非同期の値を返す `createMemo` で読み、ストアへコピーしない

状態の置き場の分類（[means/skeleton/surfaces/viewer](../skeleton/surfaces/viewer/layout.md)）ごとに、remote は非同期計算の `createMemo` と `Loading`、URL はルーターの `params` と検索パラメーター、横断的な状態は `createStore` と Context、一時的な状態は `createSignal` で持つ。派生の値は `createMemo`、書き込める派生は関数形式の `createSignal` で表し、remote の再計算と無効化は `refresh` で行う。

- 実現する: [one-source-per-fact](../../principles/data/one-source-per-fact.md)
- 判定:
  - remote の値を `createEffect` などで横断のストアへコピーしている（再取得した値とコピーがずれる）。
  - 派生の値を、元のシグナルとは別のシグナルに手でコピーしている。

## remote の値を読む `createMemo` の計算関数は同期の関数にし、実行ごとの `AbortController` に結び付ける

remote の値を読む `createMemo` と `createDeferred` の計算関数は `Effect` を実行するエントリポイントの一つで、`Effect` を `withDeadlineEffect` で実行した `AsyncResult` を返す。計算関数は、リアクティブな入力の読み取り、`AbortController` の生成、その `abort()` を呼ぶ `onCleanup` の登録を `withDeadlineEffect` の呼び出しより前に行い、その実行のコントローラーのシグナルだけを親のシグナルにする。オーナーを破棄したときもその実行の `onCleanup` が実行されるので、外のシグナルは要らない。

- 実現する: [cooperative-cancellation](../../concerns/concurrency/cooperative-cancellation.md)、[resource-release](../../concerns/concurrency/resource-release.md)
- 判定:
  - 計算関数が `async` か `await` を持つ関数であるか、リアクティブな入力を `withDeadlineEffect` の呼び出しの後や `AsyncResult` のメソッドに渡す関数の中で読んでいる（アクセサーを型で識別する構造検査で見る）。
  - `withDeadlineEffect` の親のシグナルに、外のシグナルか、外のシグナルと合成したシグナルを渡している（置き換えた実行の通信が止まらない）。
  - props のゲッターかストアのプロパティを読む計算関数に、入力の変更による再実行と、置き換えと破棄による通信の中止を確かめる実ブラウザの実行テストが無い。props のゲッターとストアのプロパティの読み取りは構造検査で識別できない。

### 例

```tsx
const user = createMemo(() => {
  const controller = new AbortController();
  onCleanup(() => controller.abort());
  return withDeadlineEffect(env, loadUser(userId()), deadlinePolicy.createAt(), controller.signal, resumeSource)
    .map((loaded) => ({ loaded, canEdit: permissions().includes("edit") }));
});
```

```tsx
const user = createMemo(() => {
  const currentUserId = userId();
  const canEdit = permissions().includes("edit");
  const controller = new AbortController();
  onCleanup(() => controller.abort());
  return withDeadlineEffect(env, loadUser(currentUserId), deadlinePolicy.createAt(), controller.signal, resumeSource)
    .map((loaded) => ({ loaded, canEdit }));
});
```

前者の `permissions()` は通信が確定した後に読まれ、変えても再計算されない。

## 答えを待つ間も入力と周りの表示を進める remote は、`createMemo` の代わりに `createDeferred` で読む

`createMemo` の計算関数が返した値を待つ間、その計算を再実行させた書き込みは画面に現れず、同じ書き込みから生じる他の表示の変化も一緒に待つ。検索語や絞り込みのように、答えが届く前に入力と周りの表示を進める読みは `createDeferred` で持ち、前の答えを残して、待っていることを `isPending` で示す。計算関数の書き方は `createMemo` と同じである。利用者が求めた読み直しで待っていることを示すなら、`refresh` の前に `affects` を呼ぶ。`createMemo` の remote を操作の後で `refresh` するなら、その前後で `flush()` を呼ぶ。同じ同期の処理の中の書き込みは読み直しに巻き込まれ、「保存しました」のような操作の結果まで読み直しの答えが届いてから現れる。`isPending` は、待っていることを表示する末端の属性か文言で読む。remote の値と一緒に派生の `createMemo` の中で読むと、答えが届いたときに値の変わらない読み手まで再実行され、再実行される計算の中で要素を作る構成では、開いている Dialog や入力項目が作り直される。

- 実現する: [immediate-feedback](../../concerns/interaction/immediate-feedback.md)
- 判定:
  - 通信を遅らせて検索語か絞り込みを変えると、答えが届くまで入力の表示が変わらない。
  - 前の答えを残している間、待っていることが画面のどこにも現れない。
  - 操作の成功の後の読み直しを遅らせると、操作の結果の表示も遅れる。
  - 再計算の答えが届くと、値の変わらない Dialog か入力項目が作り直される。

## シグナルへ書いた後の同期の読み取りを lint で止め、書いた値は引数か変数で渡す

シグナルへの書き込みは、同じ同期の処理の中ではシグナルにも DOM にも現れない（反映される時点は [solidjs](./solidjs.md) の現行の設定）。書いた値を続けて使うなら、その値を引数か戻り値で渡す。二重の送信を防ぐ印のように、同じイベントの中の二度目の呼び出しが読む値は、シグナルではなく変数で持つ。書き込みで現れる要素にフォーカスを移すなら、イベントハンドラーの中で `flush()` を挟んでから移す。非同期の計算が書き込みを保留するなら、`flush()` の後も要素は現れないので、確定した後に実行される `onSettled` の中で移す。

- 実現する: [machine-enforced-constraints](../../principles/verification/machine-enforced-constraints.md)
- 判定:
  - シグナルへ書いた後に、同じ関数の中で `flush()` も `await` も挟まずにそのシグナルかそこから導いた値を読むコードを、lint が拒まない。
  - 送信の操作を一つのイベントの中で二度呼ぶと、二度送られる。

## 入力途中の値を伝えない項目は `value` 属性で結ばず、確定した値が変わったときだけ書き込む

確定した値だけを `value` 属性で結んだ項目は、同じテンプレートの名前や誤りの印が変わるたびに確定した値へ書き戻され、入力途中の文字を失う。一文字ごとにシグナルへ書く項目は `value` 属性で結ぶ。日付や読めない数のように途中の状態を伝えない項目は、確定した値の `createMemo` を読む `createEffect` から書き込む。

- 実現する: [forgiving-free-input](../../concerns/interaction/forgiving-free-input.md)
- 判定:
  - 入力途中の項目の名前、誤りの印、説明の参照を変えると、入力途中の文字が消える。
  - 開発ビルドで実行したテストの出力に、入力項目の `value` に対する `UNCOMMITTED_INPUT_OVERWRITTEN` の診断がある。

## 同じ種類の値の入力は、プロジェクトで一つの入力コンポーネントと一つの候補のソースで受ける

値の種類（顧客、商品、区分、金額、日付など）ごとに、Kobalte のコンポーネントをラップした入力コンポーネントを一つ置き、どの画面もそれを使う。候補は、入力先の操作が公開する集合を ui port から受けて読む一つの remote の `createMemo` から取る。保存や取り消しの後の遷移先は、操作の種類ごとに一つの関数で決める。

- 実現する: [consistent-components](../../concerns/interaction/consistent-components.md)
- 判定:
  - 同じ種類の値の入力を、画面ごとに別のコンポーネントで受けているか、別の `fetch` や固定の配列から候補を取っている。
  - 同じ操作の後の `navigate` の先が、画面ごとに別の値で書かれている。

## 候補が決まる値は Kobalte の選択と専用の入力で受け、連動する候補は書き込める派生で外す

候補が決まる値は `Select` か `Combobox`、数は `NumberField`、日付は `DateField` か `DatePicker`、真偽は `Checkbox` か `Switch`、ファイルは `FileField` で受ける。前の選択で候補が変わる項目は、候補を前の選択から `createMemo` で導き、選んだ値を関数形式の `createSignal`（前の選択が変わると元へ戻る書き込める派生）で持って、成り立たなくなった値を残さない。

- 実現する: [constrained-input](../../concerns/interaction/constrained-input.md)
- 判定:
  - システムが保持する実体か固定の区分を、`TextField` や `<input type="text">` で受けている。
  - 連動する項目の候補を前の選択から導かず、全件から選ばせている。前の選択を変えた後も、後ろの項目に前の値が残る。

## 選択のコンポーネントは、予測できる既定値がある項目を除き、未選択の状態で表示する

`Select`、`Combobox`、`RadioGroup` には、多くの利用者がそのまま受け入れる値がある項目だけ `defaultValue` を与え、それ以外は `placeholder` で未選択を示し、未選択のままの送信を検証で拒む。

- 実現する: [predictable-defaults](../../concerns/interaction/predictable-defaults.md)
- 判定:
  - 利用者ごとに答えが分かれる項目に、`defaultValue` か候補の先頭の値が入った状態で送れる。

## 見た目は `@theme` のトークンとマークアップのクラスで組み立て、実行時にスタイルを生成しない

デザイントークンはエントリの CSS の `@theme` に置き、エントリの CSS には `@theme` と `@import` だけを書く。レイアウトプリミティブはコンテナクエリで組み立て、振る舞いを持つコンポーネントは Kobalte のヘッドレスのコンポーネントに見た目のトークンを与えて作る。

- 実現する: [consistent-components](../../concerns/interaction/consistent-components.md)
- 前提: Tailwind CSS を採る viewer。
- 判定:
  - 色、間隔、タイポグラフィの値が `@theme` のトークンでなく、コンポーネントごとの任意値（`bg-[#…]` など）で書かれている。
  - 実行時にスタイルを生成する CSS-in-JS か、コンポーネント単位の独立した CSS ファイルがある。
  - 振る舞いを持つコンポーネントを、ヘッドレスのコンポーネントを使わずに作り直している。

## viewer のテレメトリは ui port の背後で収集し、SDK を host の adapter に閉じる

OpenTelemetry の SDK の登録とエクスポーターの構成は host の adapter に置き、コンポーネントはテレメトリの ui port（API の型だけに依存する）を呼ぶ。UI のイベントは同じアクティブなスパンのスパンイベントとして記録してトレースと相関させる。

- 実現する: [effects-at-boundaries](../../principles/effects/effects-at-boundaries.md)、[non-invasive-observation](../../concerns/observability/non-invasive-observation.md)
- 判定:
  - コンポーネントが SDK かエクスポーターをインポートしている。
  - テレメトリの port の adapter が SDK かエクスポーターの例外を捕まえず、コンポーネントの操作へ伝えている。
