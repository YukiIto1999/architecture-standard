# Tauri

## 用途

利用者の端末で viewer を内蔵の webview に載せる desktop と mobile の host。

## 採用

Tauri を既定にする。前提は、利用者の端末で動く desktop か mobile の viewer を持つこと。
core の言語は問わない。core を host に組み込む、別の process（sidecar）として同梱する、native ライブラリとして link する、remote の core へ接続する、のどれを選ぶかは [desktop](../../structure/runtimes/desktop/layout.md) と [mobile](../../structure/runtimes/mobile/layout.md) が決める。
IPC のコマンドの認証境界と自動更新は [publication](./publication.md)、native ライブラリとの接続は [connection](./connection.md) の FFI の規律が扱う。
webview の runtime は wry の runtime crate を組立点で一つだけ選ぶ。
IPC の入出力は [structure/contracts/protocol](../../structure/contracts/protocol.md) に従い、両端で同じ正本から生成した型と codec を使う。

## 判断基準

- 対象のすべての OS と mobile で、同じ viewer を内蔵の webview に載せられること。
- core の組込、別の process の同梱、remote への接続を、生成した契約で使い分けられること。
- 対象の OS で、host、runtime、使う plugin が成り立つ一組に固定できること。

## 撤回の契機

- 保守の停止。
- 対象の OS か mobile の webview の対応の終了。
- 次の major（3.x）の安定版の到達。
