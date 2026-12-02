# tower-lsp-server

## 用途

editor の extension が接続する core の process が、LSP の言語機能と小さな JSON-RPC の契約を公開する骨格。

## 採用

tower-lsp-server を既定にする。前提は、editor の extension が Rust の core の process に接続すること。
標準の言語機能は `LanguageServer` の実装で、extension 固有の契約は custom method で同じ transport に載せる。
LSP の framing と protocol を再実装せず、別の JSON-RPC の framing を重ねない。

## 判断基準

- protocol と transport を枠組みが担い、自前で書くのが振る舞いだけになること。

## 撤回の契機

- 保守の停止。
- custom method の提供の終了。
