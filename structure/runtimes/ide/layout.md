# ide の構造

ide は、[extension](../../surfaces/extension/layout.md) を IDE で動かす runtime である。形と語は [runtimes](../README.md) による。

## ide は core をプロセス内に組み立てず、ローカルの関心は同梱した埋め込みの surface に任せる

adapters は extension の host port を IDE の API で実装し、remote の通信には生成したクライアントを使う。composition は adapters を extension へ注入し、extension を IDE へ登録して起動し、ローカルの関心を受け持つ[埋め込みの surface](../../surfaces/embedded/layout.md) を同梱して起動する。extension が UI を持つなら、ide は viewer もホストし、webview の bridge で viewer の ui port を実装して注入する。登録の機構は [languages](../../../languages/) の採用ファイルにある。

- 実現する: [purpose-driven-ports](../../../principles/separation/purpose-driven-ports.md)、[effects-at-boundaries](../../../principles/separation/effects-at-boundaries.md)
- 判定:
  - extension のプロセスの中に core が組み立てられている。
  - extension のソースに、IDE の API の型が現れる。
