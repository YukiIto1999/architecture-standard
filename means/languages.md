# 実装言語の選択

## 実装単位の役割と接続の要件で言語を選ぶ

次の[実装単位](./skeleton/README.md)は、組み込む core か呼び出し側に言語を合わせる。

- [自己ホストと埋め込みの surface](./skeleton/surfaces/README.md) は、組み込む core の言語で書く。埋め込みの surface をネイティブライブラリとして配る場合も同じである。
- 特定の言語の型や関数として直接使うライブラリは、その言語で書く。
- ネイティブライブラリを呼ぶ adapter は、呼び出す側の言語で書く。

core を含む他の単位は、次の表で最初に当てはまる行から言語を選ぶ。

| 役割と要件 | 既定の言語 |
|---|---|
| desktop と mobile の host（[Tauri](./rust/tauri.md)） | Rust |
| 複数の言語でバイナリを共有するなど、[ネイティブの ABI](./skeleton/contracts/protocol.md) で提供する必要がある独立したライブラリ | Rust |
| viewer、extension、web・IDE・ブラウザ拡張の [host](./skeleton/runtimes/README.md) | TypeScript |
| 機械学習、モデル評価、科学計算などで Python 固有のライブラリや実行環境を必要とする処理 | Python |
| ファイル変換や開発作業の自動化など、一つの作業に閉じた小さなツール | TypeScript |
| アプリケーションの core（サーバー、CLI、worker、常駐サービスなどの本体）、汎用のライブラリ | C# |

小さなツールは、他のツールの操作を組み合わせたり、入力を変換して返したりするところまでを担う。業務の規則や状態を自ら管理するなら、コマンドが一つでもアプリケーションとして選ぶ。
Python を要する処理と、その処理を API 越しに呼ぶ側の言語は別に選ぶ。

- 実現する: [simplicity-by-default](../principles/scope/simplicity-by-default.md)、[consistent-patterns](../principles/code/consistent-patterns.md)
- 判定: 実装単位の言語が、接続先または表から決まる言語と異なる。

### 例

- desktop アプリの viewer は TypeScript、Tauri の host は Rust、業務の core は C# で書く。mobile にもその core を同梱するなら、[C# の埋め込みの入口](./csharp/publication.md)を使う。
- 受注管理の core を組み込む CLI は core と同じ言語で書く。受注データを CSV に変換するだけの独立したツールは TypeScript で書く。
- .NET だけで使うパーサーは C# で書く。C# と C++ の両方から同じ共有ライブラリを呼ぶ必要があるなら Rust で書く。
- モデルの評価に Python のライブラリが要るなら、小さな評価スクリプトでも Python で書く。評価結果を表に整えるだけの独立したツールは TypeScript で書く。

## モデルの学習と推論で言語を分けるなら、モデルと前処理と後処理を一つのバージョン付きパッケージにして受け渡す

モデルの学習が Python のエコシステムを必要としても、推論まで Python で書くとは限らない。推論に Python のエコシステムが必要なら、推論を Python の実装単位にして API の先に置き、呼び出し側の言語は別に選ぶ（前の節）。学習フレームワークに依存しない交換形式（ONNX など）のランタイムで推論が足りるなら、学習だけを Python で書き、製品は自分の言語のランタイムでモデルを読み込む。
後者では、学習側と製品側の受け渡しを一つのパッケージにする。パッケージには、モデルの重みに加えて、入力の前処理（正規化、サイズの調整、語彙とエンコード）、出力の後処理（ラベルの表、閾値、デコード）、入力と出力の形状と型を含める。パッケージの形式にはバージョンを付けて両側の契約にする（[single-contract-source](../concerns/contracts/single-contract-source.md)）。前処理をモデルの計算グラフに組み込めるならそうし、組み込めない部分はパッケージに書いた値から両側が同じ処理を導く。
同じ入力を学習側の推論と製品側の推論に通し、出力が決めた許容範囲に収まることを、パッケージを作るたびに確かめる。前処理を二つの言語で書き分けると、片方だけが変わってもモデルの評価は通り、製品の出力だけが気づかれないまま悪くなる。
パッケージのバージョンはモデルのバージョンと組にして記録し、替えるときは [versioned-model-changes](../concerns/ai/versioned-model-changes.md) の比較と切り替えに従う。
学習を製品と同じリポジトリで行う場合、学習の工程の置き場と、製品との参照の向きは [skeleton](./skeleton/README.md#製品が読むモデルを同じリポジトリで学習するなら学習の工程をルートの-training-に置き製品との境界をバージョンの付いたパッケージだけにする) が定める。

- 実現する: [single-contract-source](../concerns/contracts/single-contract-source.md)、[versioned-model-changes](../concerns/ai/versioned-model-changes.md)
- 前提: 学習したモデルを製品に組み込み、学習と推論を別の言語で書くシステム。
- 判定:
  - 学習側と製品側が、前処理か後処理の値（語彙、正規化の定数、ラベルの表、閾値）をそれぞれ手で書いて保持している。
  - 受け渡すパッケージの形式にバージョンが無いか、製品が読み込むときにパッケージのバージョンを確かめていない。
  - 同じ入力を両側の推論に通して出力を比べる検証が無い。

### 例

テキスト行の認識モデルを Python で学習し、C# の core が交換形式のランタイムで推論する。パッケージはモデルの重み、文字の表、入力画像の高さと正規化の定数、デコード規則の名前を含み、`line-recognizer/1` のバージョンを名乗る。学習の工程は、パッケージを書き出すときに固定の画像セットで推論した結果をパッケージに添える。C# のテストは同じ画像セットを自分の前処理とランタイムに通し、添えられた結果と一致することを確かめる。

## 言語の違う単位は既定で別のプロセスと protocol でつなぎ、同じプロセスのネイティブの ABI は別のプロセスを置けない host か計測の根拠があるときに限る

言語の違う実装単位を同じマシンの上でつなぐときは、[埋め込みの surface](./skeleton/surfaces/embedded/layout.md) を別のプロセスとして同梱し、[protocol](./skeleton/contracts/protocol.md) のバイトストリームの binding でつなぐ。remote の core で足りるなら remote にする（[runtimes](./skeleton/runtimes/README.md)）。
別のプロセスなら、片方の欠陥、異常終了、メモリ破壊がもう片方へ及ばない。二つの言語の実行環境（GC、スレッドプール、非同期ランタイム）が一つのプロセスで競合せず、両端が言語のメモリ安全性の中にとどまる。コストは、シリアライズと往復の遅延、そして起動から終了までのプロセス管理である。
同じプロセスでネイティブの ABI を通して読み込むのは、host が別のプロセスの同梱を前提にしない場合（[mobile](./skeleton/runtimes/mobile/layout.md)）と、別のプロセスとの往復の遅延が要件を満たさないと計測で示した場合に限る。その境界は [memory-safety-boundary](../principles/modularity/memory-safety-boundary.md) に従う。ブラウザの中で core を動かすかは [runtimes](./skeleton/runtimes/README.md) の web の節が決める。動かすと決め、core の言語が TypeScript でないときは、core を WebAssembly へビルドし、viewer の TypeScript との境界を、別のプロセスの場合と同じく [protocol](./skeleton/contracts/protocol.md) のバイト列の binding にする。WebAssembly の関数が直接受け渡せるのは数値と線形メモリだけなので、業務の型を境界の両側で手作業で変換しない。生成した codec でシリアライズしたバイト列を渡し、受け取った側が [parse-at-boundary](../principles/types/parse-at-boundary.md) で検証する。core が必要とする入出力（通信、保存、時刻）は、viewer の adapters が WebAssembly のインポートとして実装して注入し、core の中でブラウザの API を直接呼ばない。採用の条件は二つある。core の言語で、ブラウザを対象とする WebAssembly へのビルドが保守されていること（C# は .NET の `browser-wasm`、Rust は `wasm32-unknown-unknown` と wasm-bindgen）と、成果物のサイズと初回の読み込み時間が viewer の目標に収まると計測で示せることである。満たさないなら、core を remote に置くか、ブラウザの中で必要な部分だけを TypeScript で書く。
埋め込みの surface をネイティブライブラリとして配っても、表の「ネイティブの ABI で提供する必要がある独立したライブラリ」の行には当たらず、core の言語で書く。

- 実現する: [memory-safety-boundary](../principles/modularity/memory-safety-boundary.md)、[optimize-after-measurement](../principles/scope/optimize-after-measurement.md)
- 前提: 言語の違う実装単位を、同じマシンの上でつなぐシステム。
- 判定:
  - 別のプロセスを同梱できる host が、計測の根拠なく、言語の違う core を同じプロセスでネイティブの ABI を通して読み込んでいる。
  - 埋め込みの surface をネイティブライブラリとして配ることを理由に、core と別の言語で書いている。
  - ブラウザの中で動かす TypeScript 以外の core が、生成した codec のバイト列でなく手作業で変換した値で viewer とやり取りしているか、core の中からブラウザの API を直接呼んでいる。
