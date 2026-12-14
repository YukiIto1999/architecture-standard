# 実装言語の選択

## 実装単位の役割と接続の要件で言語を選ぶ

次の[実装単位](../structure/README.md)は、組み込む core か利用側に言語を合わせる。

- [自己ホストと埋め込みの surface](../structure/surfaces/README.md) は、組み込む core の言語で書く。埋め込みの surface を native ライブラリとして配る場合も同じである。
- 特定の言語の型や関数として直接使うライブラリは、その言語で書く。
- native ライブラリを呼ぶ adapter は、呼び出す側の言語で書く。

core を含む他の単位は、次の表で最初に当てはまる行から言語を選ぶ。

| 役割と要件 | 既定の言語 |
|---|---|
| desktop と mobile の host（[Tauri](./rust/tauri.md)） | Rust |
| 複数の言語でバイナリを共有するなど、[native の ABI](../structure/contracts/protocol.md) で提供する必要がある独立したライブラリ | Rust |
| viewer、extension、web・IDE・ブラウザ拡張の [host](../structure/runtimes/README.md) | TypeScript |
| 機械学習、モデル評価、科学計算などで Python 固有のライブラリや実行環境を必要とする処理 | Python |
| ファイル変換や開発作業の自動化など、一つの作業に閉じた小さな道具 | TypeScript |
| アプリケーションの core（server、CLI、worker、常駐サービスなどの本体）、汎用のライブラリ | C# |

小さな道具は、他の道具の操作を組み合わせたり、入力を変換して返したりするところまでを担う。業務の規則や状態を自ら管理するなら、コマンドが一つでもアプリケーションとして選ぶ。
Python を要する処理と、その処理を API 越しに呼ぶ側の言語は別に選ぶ。

- 実現する: [simplicity-by-default](../norms/scope/simplicity-by-default.md)、[consistent-patterns](../norms/code/consistent-patterns.md)
- 判定: 実装単位の言語が、接続先または表から決まる言語と異なる。

### 例

- desktop アプリの viewer は TypeScript、Tauri の host は Rust、業務の core は C# で書く。mobile にもその core を同梱するなら、[C# の埋め込みの入口](./csharp/publication.md)を使う。
- 受注管理の core を組み込む CLI は core と同じ言語で書く。受注データを CSV に変換するだけの独立した道具は TypeScript で書く。
- .NET だけで使うパーサーは C# で書く。C# と C++ の両方から同じ共有ライブラリを呼ぶ必要があるなら Rust で書く。
- モデルの評価に Python のライブラリが要るなら、小さな評価スクリプトでも Python で書く。評価結果を表に整えるだけの独立した道具は TypeScript で書く。

## model の学習と推論で言語を分けるなら、model と前処理と後処理を一つの版の包みにして受け渡す

model の学習が Python の生態系を要しても、推論まで Python で書くとは限らない。推論に Python の生態系が要るなら、推論を Python の実装単位にして API の先に置き、呼ぶ側の言語は別に選ぶ（前の節）。推論が学習の枠組みに依らない交換形式（ONNX など）の実行器で足りるなら、学習だけを Python で書き、製品は自分の言語の実行器で model を読む。
後者では、学習の側と製品の側の受け渡しを、model の重みに加えて、入力の前処理（正規化、大きさの揃え、語彙と符号化）、出力の後処理（ラベルの表、閾値、復号）、入力と出力の形と型を含む一つの包みにし、包みの形に版を付けて両側の契約にする（[single-contract-source](../norms/contracts/single-contract-source.md)）。前処理を model の計算の中へ入れられるならそうし、入れられない部分は包みに書いた値から両側が同じ処理を導く。
同じ入力を学習の側の推論と製品の側の推論に通し、出力が決めた許容の幅に収まることを、包みを作るたびに確かめる。前処理を二つの言語で書き分けると、片方だけが変わっても model の評価は通り、製品の出力だけが黙って悪くなる。
包みの版は model の版と組にして記録し、替えるときは [versioned-model-changes](../norms/ai/versioned-model-changes.md) の比較と切り替えに従う。
学習を製品と同じリポジトリで行うときの学習の工程の置き場と、製品との参照の向きは [skeleton](../structure/skeleton.md#製品が読む-model-を同じリポジトリで学習するなら学習の工程を-root-の-training-に置き製品との境界を版の付いた包みだけにする) が持つ。

- 実現する: [single-contract-source](../norms/contracts/single-contract-source.md)、[versioned-model-changes](../norms/ai/versioned-model-changes.md)
- 前提: 学習した model を製品に入れ、学習と推論を別の言語で書く系。
- 判定:
  - 学習の側と製品の側が、前処理か後処理の値（語彙、正規化の定数、ラベルの表、閾値）をそれぞれ手で持っている。
  - 受け渡す包みの形に版が無いか、製品が読み込むときに包みの版を確かめていない。
  - 同じ入力を両側の推論に通して出力を比べる確かめが無い。

### 例

文字の行の認識器を Python で学習し、C# の core が交換形式の実行器で推論する。包みは model の重み、文字の表、入力の画像の高さと正規化の定数、復号の規則の名を持ち、`line-recognizer/1` の版を名乗る。学習の工程は包みを書き出すときに固定の画像の組で推論した結果を包みに添え、C# の試験は同じ画像の組を自分の前処理と実行器に通して、添えられた結果と一致することを確かめる。

## 言語の違う単位は既定で別のプロセスと protocol でつなぎ、同じプロセスの native の ABI は別のプロセスを置けない host か計測の根拠があるときに限る

言語の違う実装単位を同じ計算機の上でつなぐときは、[埋め込みの surface](../structure/surfaces/embedded/layout.md) を別のプロセスとして同梱し、[protocol](../structure/contracts/protocol.md) のバイトの流れの binding でつなぐ。remote の core で足りるなら remote にする（[runtimes](../structure/runtimes/README.md)）。
別のプロセスなら、片方の欠陥、異常終了、メモリの破壊がもう片方へ及ばず、二つの言語の実行環境（GC、スレッドの組、非同期の runtime）が一つのプロセスで競わず、両端が言語のメモリ安全の中にとどまる。費用は、直列化と往復の遅れと、起動から回収までの管理である。
同じプロセスの native の ABI で読み込むのは、host が別のプロセスの同梱を前提にしない場合（[mobile](../structure/runtimes/mobile/layout.md)）と、別のプロセスの往復の遅れが要件を満たさないと計測で示した場合に限る。その境界は [memory-safety-boundary](../norms/security/memory-safety-boundary.md) に従う。ブラウザの中で core を動かすかは [runtimes](../structure/runtimes/README.md) の web の節が決める。動かすと決め、core の言語が TypeScript でないときは、core を WebAssembly へ build し、viewer の TypeScript との境界を別のプロセスと同じく [protocol](../structure/contracts/protocol.md) のバイト列の binding にする。WebAssembly の関数が直接受け渡せるのは数値と線形メモリだけなので、業務の型を境界の両側で手で写さず、生成した codec で直列化したバイト列を渡し、受け取った側が [parse-at-boundary](../norms/types/parse-at-boundary.md) で検証する。core が要る入出力（通信、保存、時刻）は WebAssembly の import として viewer の adapters が実装して注入し、core の中でブラウザの API を直接呼ばない。採る条件は、core の言語の WebAssembly への build がブラウザを対象として保守されていること（C# は .NET の `browser-wasm`、Rust は `wasm32-unknown-unknown` と wasm-bindgen）と、成果物の大きさと初回の読み込みの時間が viewer の目標に収まると計測で示せることである。満たさないなら、core を remote に置くか、ブラウザの中で要る部分だけを TypeScript で書く。
埋め込みの surface を native ライブラリとして配っても、表の「native の ABI で提供する必要がある独立したライブラリ」の行には当たらず、core の言語で書く。

- 実現する: [memory-safety-boundary](../norms/security/memory-safety-boundary.md)、[optimize-after-measurement](../norms/scope/optimize-after-measurement.md)
- 前提: 言語の違う実装単位を、同じ計算機の上でつなぐ系。
- 判定:
  - 別のプロセスを同梱できる host が、計測の根拠なく、言語の違う core を同じプロセスの native の ABI で読み込んでいる。
  - 埋め込みの surface を native ライブラリとして配ることを理由に、core と別の言語で書いている。
  - ブラウザの中で動かす TypeScript でない core が、生成した codec のバイト列でなく手で写した値で viewer と受け渡すか、core の中からブラウザの API を直接呼んでいる。
