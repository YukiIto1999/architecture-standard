# 実装言語の選択

## 実装単位の役割と接続の要件で言語を選ぶ

次の[実装単位](./skeleton/README.md)は、組み込む core か呼び出し側に言語を合わせる。

- [自己ホストと埋め込みの surface](./skeleton/surfaces/README.md) は、組み込む core の言語で書く。埋め込みの surface をネイティブライブラリとして配る場合も同じである。
- 特定の言語の型や関数として直接使うライブラリは、その言語で書く。
- 特定の言語のコンパイラか SDK を直接操作する道具は、その言語が下の表にあるなら、その言語で書く。無い言語の道具を操作するなら、下の表から選ぶ。
- ネイティブライブラリを呼ぶ adapter は、呼び出す側の言語で書く。

core を含む他の単位は、次の表で最初に当てはまる行から言語を選ぶ。

| 役割と要件 | 選ぶ言語 |
|---|---|
| desktop と mobile の host（[Tauri](./rust/tauri.md)） | Rust |
| 複数の言語でバイナリを共有するなど、[ネイティブの ABI](./skeleton/contracts/protocol.md) で提供する必要がある独立したライブラリ | Rust |
| viewer、extension、web・IDE・ブラウザ拡張の [host](./skeleton/runtimes/README.md) | TypeScript |
| 機械学習、モデル評価、科学計算などで Python 固有のライブラリや実行環境を必要とする処理 | Python |
| リポジトリの中だけで動かす手順（生成、ファイルの変換、検証や開発作業の自動化）で、業務の規則と状態を持たないもの | TypeScript |
| リポジトリの外で単独で動かす道具（OS の資源とイベントを扱う CLI、常駐、トレイの小さなアプリなど）で、業務の規則と状態を持たないもの | Rust |
| アプリケーションの core（サーバー、CLI、worker、常駐サービスなどの本体）、汎用のライブラリ | C# |

手順と道具は、規模では分けない。リポジトリを取り出した開発環境の中でしか動かさないなら手順、その外で動かすなら、配らずに都度動かすだけでも道具である。
どちらも、他のツールの操作を組み合わせたり、入力を変換して返したり、OS の資源を操作したりするところまでを担う。業務の規則や状態を自ら管理するなら、コマンドが一つでもアプリケーションとして選ぶ。
モバイルの OS に固有の機能は、[Tauri](./rust/tauri.md) の公式のプラグインで足りるなら言語を足さない。足りない機能だけを、Android は Kotlin、iOS は Swift で、Tauri のプラグインの中に書く。
Python を要する処理と、その処理を API 越しに呼ぶ側の言語は別に選ぶ。

- 実現する: [simplicity-by-default](../principles/scope/simplicity-by-default.md)、[consistent-patterns](../principles/code/consistent-patterns.md)
- 判定: 実装単位の言語が、接続先または表から決まる言語と異なる。

### 例

- desktop アプリの viewer は TypeScript、Tauri の host は Rust、業務の core は C# で書く。mobile にもその core を同梱するなら、[C# の埋め込みの入口](./csharp/publication.md)を使う。
- 受注管理の core を組み込む CLI は core と同じ言語で書く。リポジトリのスキーマから文書の表を書き出すスクリプトは TypeScript で書く。
- 音声の出力先をトレイから切り替える常駐の道具は Rust で書く。フォルダの変更を検知して帳票を取り込み、訂正と承認を記録するなら、同じ監視の機能があっても C# で書く。
- C# のコードを Roslyn で解析する道具は、配る場合でも C# で書く。
- .NET だけで使うパーサーは C# で書く。C# と C++ の両方から同じ共有ライブラリを呼ぶ必要があるなら Rust で書く。
- モデルの評価に Python のライブラリが要るなら、小さな評価スクリプトでも Python で書く。評価結果を文書の表に整えるだけの手順は TypeScript で書く。

## モデルの学習に Python が要っても、交換形式のランタイムで推論が足りるなら、推論は製品の言語で行う

モデルの学習が Python のエコシステムを必要としても、推論まで Python で書くとは限らない。学習フレームワークに依存しない交換形式（ONNX など）のランタイムで推論が足りるなら、学習だけを Python で書き、製品は自分の言語のランタイムでモデルを読み込む。推論に Python のエコシステムが必要なときだけ、推論を Python の実装単位にして API の先に置き、呼び出し側の言語は別に選ぶ（前の節）。

- 実現する: [simplicity-by-default](../principles/scope/simplicity-by-default.md)、[training-serving-parity](../concerns/ai/training-serving-parity.md)
- 前提: 学習したモデルを製品に組み込むシステム。
- 判定: 交換形式のランタイムで推論が足りるのに、推論のためだけに Python の実装単位を置いている。

### 例

テキスト行の認識モデルを Python で学習し、ONNX の形式で書き出す。C# の core は ONNX Runtime でモデルを読み込んで推論し、推論のための Python のプロセスを置かない。

## 言語の違う単位は別のプロセスと protocol でつなぎ、同じプロセスのネイティブの ABI は別のプロセスを置けない host か計測の根拠があるときに限る

言語の違う実装単位を同じマシンの上でつなぐときは、[埋め込みの surface](./skeleton/surfaces/embedded/layout.md) を別のプロセスとして同梱し、[protocol](./skeleton/contracts/protocol.md) のバイトストリームの binding でつなぐ。remote の core で足りるなら remote にする（[runtimes](./skeleton/runtimes/README.md)）。
別のプロセスなら、片方の欠陥、異常終了、メモリ破壊がもう片方へ及ばない。二つの言語の実行環境（GC、スレッドプール、非同期ランタイム）が一つのプロセスで競合せず、両端が言語のメモリ安全性の中にとどまる。コストは、シリアライズと往復の遅延、そして起動から終了までのプロセス管理である。
同じプロセスでネイティブの ABI を通して読み込むのは、host が別のプロセスの同梱を前提にしない場合（[mobile](./skeleton/runtimes/mobile/layout.md)）と、別のプロセスとの往復の遅延が要件を満たさないと計測で示した場合に限る。ブラウザの中で core を動かし（[runtimes](./skeleton/runtimes/README.md)）、core の言語が TypeScript でないときは、core を WebAssembly へビルドし、viewer の TypeScript との境界を、別のプロセスの場合と同じく [protocol](./skeleton/contracts/protocol.md) のバイト列の binding にする。WebAssembly の関数が直接受け渡せるのは数値と線形メモリだけなので、業務の型を境界の両側で手作業で変換しない。生成した codec でシリアライズしたバイト列を渡し、受け取った側が [parse-at-boundary](../principles/types/parse-at-boundary.md) で検証する。core が必要とする入出力（通信、保存、時刻）は、viewer の adapters が WebAssembly のインポートとして実装して注入し、core の中でブラウザの API を直接呼ばない。採用の条件は二つある。core の言語で、ブラウザを対象とする WebAssembly へのビルドが保守されていること（C# は .NET の `browser-wasm`、Rust は `wasm32-unknown-unknown` と wasm-bindgen）と、成果物のサイズと初回の読み込み時間が viewer の目標に収まると計測で示せることである。満たさないなら、core を remote に置くか、ブラウザの中で必要な部分だけを TypeScript で書く。
埋め込みの surface をネイティブライブラリとして配っても、表の「ネイティブの ABI で提供する必要がある独立したライブラリ」の行には当たらず、core の言語で書く。

- 実現する: [memory-safety-boundary](../principles/modularity/memory-safety-boundary.md)、[optimize-after-measurement](../principles/scope/optimize-after-measurement.md)
- 前提: 言語の違う実装単位を、同じマシンの上でつなぐシステム。
- 判定:
  - 別のプロセスを同梱できる host が、計測の根拠なく、言語の違う core を同じプロセスでネイティブの ABI を通して読み込んでいる。
  - 埋め込みの surface をネイティブライブラリとして配ることを理由に、core と別の言語で書いている。
  - ブラウザの中で動かす TypeScript 以外の core が、生成した codec のバイト列でなく手作業で変換した値で viewer とやり取りしているか、core の中からブラウザの API を直接呼んでいる。
