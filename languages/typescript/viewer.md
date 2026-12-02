# viewer

viewer（[structure/surfaces/viewer](../../structure/surfaces/viewer/layout.md)）の状態、入力の部品、見た目、telemetry を、[solidjs](./solidjs.md)、[kobalte](./kobalte.md)、[tailwind](./tailwind.md)、[opentelemetry-js](./opentelemetry-js.md) で実現する手段を置く。

## remote の値は async の createMemo で読み、store へ写さない

状態の置き場の分類（[structure/surfaces/viewer](../../structure/surfaces/viewer/layout.md)）ごとに、remote は async computation の `createMemo` と `Loading`、URL は router の params と search params、横断は `createStore` と Context、一時は `createSignal` で持つ。派生の値は `createMemo`、書き込める派生は関数形式の `createSignal` で表し、remote の再計算と無効化は `refresh` で行う。

- 実現する: [one-source-per-fact](../../principles/data/one-source-per-fact.md)
- 判定:
  - remote の値を `createEffect` などで横断の store へ写している（再取得した値と複製がずれる）。
  - 派生の値を、元の signal と別の signal に手で書き写している。

## remote の読み口の compute は同期の関数にし、run ごとの AbortController に結ぶ

remote の読み口の `createMemo` の compute は[実行境界](./connection.md)で、Effect を `withDeadlineEffect` で実行した `AsyncResult` を返す。compute は、reactive な入力の読み取り、`AbortController` の生成、その abort を呼ぶ `onCleanup` の登録を `withDeadlineEffect` の呼び出しより前に行い、その run の controller の signal だけを親の signal にする。owner の破棄でも run の `onCleanup` が走るので、外の signal は要らない。

- 実現する: [cooperative-cancellation](../../concerns/concurrency/cooperative-cancellation.md)、[resource-release](../../concerns/concurrency/resource-release.md)
- 判定:
  - compute が `async` か `await` を持つ関数であるか、reactive な入力を `withDeadlineEffect` の呼び出しの後や `AsyncResult` の method に渡す関数の中で読んでいる（accessor を型で識別する構造検査で見る）。
  - `withDeadlineEffect` の親の signal に、外の signal か、外の signal と合成した signal を渡している（置き換えた run の通信が止まらない）。
  - props の getter や store の property の読み取りは構造検査で識別できないのに、入力の変更による再実行と、置き換えと破棄による通信の abort を、実ブラウザの実行テストで確かめていない。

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

前者の `permissions()` は通信が settle した後に読まれ、変えても再計算されない。

## 同じ値の入力は、プロジェクトで一つの入力部品と一つの候補の源で受ける

値の種類（顧客、商品、区分、金額、日付など）ごとに、Kobalte の部品を包んだ入力部品を一つ置き、どの画面もそれを使う。候補は、入力先の操作が公開する集合を ui port から受ける一つの読み口（remote の `createMemo`）から取る。保存や取り消しの後の遷移先は、操作の種類ごとに一つの関数で決める。

- 実現する: [consistent-components](../../concerns/experience/consistent-components.md)
- 判定:
  - 同じ値の入力を、画面ごとに別の部品か、別の fetch や固定の配列の候補で受けている。
  - 同じ操作の後の `navigate` の先が、画面ごとに別の値で書かれている。

## 候補が決まる値は Kobalte の選択と専用の入力で受け、連動する候補は書き込める派生で外す

候補が決まる値は `Select` か `Combobox`、数は `NumberField`、日付は `DateField` か `DatePicker`、真偽は `Checkbox` か `Switch`、ファイルは `FileField` で受ける。前の選択で候補が変わる項目は、候補を前の選択から `createMemo` で導き、選んだ値を関数形式の `createSignal`（前の選択が変わると元へ戻る書き込める派生）で持って、成り立たなくなった値を残さない。

- 実現する: [constrained-input](../../concerns/experience/constrained-input.md)
- 判定:
  - 系が保持する実体か固定の区分を、`TextField` や `<input type="text">` で受けている。
  - 連動する項目の候補を前の選択から導かず、全件から選ばせている。前の選択を変えた後も、後ろの項目に前の値が残る。

## 選択の部品は、予測できる既定値がある項目のほかは未選択で出す

`Select`、`Combobox`、`RadioGroup` には、多くの利用者がそのまま受け入れる値がある項目だけ `defaultValue` を与え、それ以外は `placeholder` で未選択を示し、未選択のままの送信を検証で拒む。

- 実現する: [predictable-defaults](../../concerns/experience/predictable-defaults.md)
- 判定:
  - 利用者ごとに答えが分かれる項目に、`defaultValue` か候補の先頭の値が入った状態で送れる。

## 見た目は @theme の token と markup の class で組み、実行時に style を生成しない

design token は entry の CSS の `@theme` に置き、entry の CSS は `@theme` と `@import` だけにする。layout primitive は container query で組み、振る舞いを持つ部品は Kobalte の headless の部品に見た目の token を与える。

- 実現する: [consistent-components](../../concerns/experience/consistent-components.md)
- 前提: Tailwind CSS を採る viewer。
- 判定:
  - 色、間隔、字形の値が `@theme` の token でなく、部品ごとの任意値（`bg-[#…]` など）で書かれている。
  - runtime CSS-in-JS か、コンポーネント単位の独立した CSS ファイルがある。
  - 振る舞いを持つ部品を、headless の部品を使わずに作り直している。

## viewer の telemetry は ui port の背後で収集し、SDK を host の adapter に閉じる

OpenTelemetry の SDK の登録と exporter の構成は host の adapter に置き、コンポーネントは telemetry の ui port（API の型だけに依存する）を呼ぶ。UI の event は同じ active span の span event として記録して trace と相関させる。

- 実現する: [shell-instrumentation](../../concerns/observability/shell-instrumentation.md)、[non-invasive-observation](../../concerns/observability/non-invasive-observation.md)
- 判定:
  - コンポーネントが SDK か exporter を import している。
  - 収集の失敗が、UI の操作の失敗になる。
