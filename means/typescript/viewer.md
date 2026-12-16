# viewer

viewer（[means/skeleton/surfaces/viewer](../skeleton/surfaces/viewer/layout.md)）の状態、入力のコンポーネント、見た目、テレメトリを、[solidjs](./solidjs.md)、[kobalte](./kobalte.md)、[tailwind](./tailwind.md)、[opentelemetry-js](./opentelemetry-js.md) で実現する手段を置く。

## remote の値は `async` の `createMemo` で読み、ストアへコピーしない

状態の置き場の分類（[means/skeleton/surfaces/viewer](../skeleton/surfaces/viewer/layout.md)）ごとに、remote は非同期計算の `createMemo` と `Loading`、URL はルーターの `params` と検索パラメーター、横断的な状態は `createStore` と Context、一時的な状態は `createSignal` で持つ。派生の値は `createMemo`、書き込める派生は関数形式の `createSignal` で表し、remote の再計算と無効化は `refresh` で行う。

- 実現する: [one-source-per-fact](../../principles/data/one-source-per-fact.md)
- 判定:
  - remote の値を `createEffect` などで横断のストアへコピーしている（再取得した値とコピーがずれる）。
  - 派生の値を、元のシグナルとは別のシグナルに手でコピーしている。

## remote の値を読む `createMemo` の計算関数は同期の関数にし、実行ごとの `AbortController` に結び付ける

remote の値を読む `createMemo` の計算関数は[エントリポイント](./connection.md)で、`Effect` を `withDeadlineEffect` で実行した `AsyncResult` を返す。計算関数は、リアクティブな入力の読み取り、`AbortController` の生成、その `abort()` を呼ぶ `onCleanup` の登録を `withDeadlineEffect` の呼び出しより前に行い、その実行のコントローラーのシグナルだけを親のシグナルにする。オーナーを破棄したときもその実行の `onCleanup` が実行されるので、外のシグナルは要らない。

- 実現する: [cooperative-cancellation](../../concerns/concurrency/cooperative-cancellation.md)、[resource-release](../../concerns/concurrency/resource-release.md)
- 判定:
  - 計算関数が `async` か `await` を持つ関数であるか、リアクティブな入力を `withDeadlineEffect` の呼び出しの後や `AsyncResult` のメソッドに渡す関数の中で読んでいる（アクセサーを型で識別する構造検査で見る）。
  - `withDeadlineEffect` の親のシグナルに、外のシグナルか、外のシグナルと合成したシグナルを渡している（置き換えた実行の通信が止まらない）。
  - props のゲッターやストアのプロパティの読み取りは構造検査で識別できないのに、入力の変更による再実行と、置き換えと破棄による通信の中止を、実ブラウザの実行テストで確かめていない。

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
  - 収集の失敗が、UI の操作の失敗になる。
