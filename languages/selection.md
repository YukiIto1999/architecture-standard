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

- 実現する: [simplicity-by-default](../principles/construction/simplicity-by-default.md)、[consistent-patterns](../principles/construction/consistent-patterns.md)
- 判定: 実装単位の言語が、接続先または表から決まる言語と異なる。

### 例

- desktop アプリの viewer は TypeScript、Tauri の host は Rust、業務の core は C# で書く。mobile にもその core を同梱するなら、[C# の埋め込みの入口](./csharp/publication.md)を使う。
- 受注管理の core を組み込む CLI は core と同じ言語で書く。受注データを CSV に変換するだけの独立した道具は TypeScript で書く。
- .NET だけで使うパーサーは C# で書く。C# と C++ の両方から同じ共有ライブラリを呼ぶ必要があるなら Rust で書く。
- モデルの評価に Python のライブラリが要るなら、小さな評価スクリプトでも Python で書く。評価結果を表に整えるだけの独立した道具は TypeScript で書く。
