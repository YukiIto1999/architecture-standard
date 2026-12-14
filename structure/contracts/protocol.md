# protocol 層

protocol は、canonical を非 HTTP のローカル通信へ束ねる binding である。
webview と host の IPC、native ライブラリの ABI、ローカルの別プロセスとの通信のように、プロセスか言語の ABI をまたぐ非 HTTP の通信があるときに置く。
canonical を参照して媒体への対応だけを持ち、操作と値の意味を書き直さない。

## 操作のすべての結果を、識別情報で一意に復元できる要求と応答へ写す

protocol は、canonical の操作とすべての結果を、選んだ protocol の要求と応答へ写す。
コマンドや tag などの識別情報、payload の有無と encoding、canonical のエラーを写す失敗の形を binding に定める。
この binding から生成した型と stub を両端で使い、生成した dispatch が契約を検証してから提供側の handler へ渡す。
core の業務操作へつなぐ handler は [adapters](./adapters.md) が実現し、host が所有する技術操作（設定、要求の中継と取り消しなど）は host の公開 Interface へつなぎ、そのための core の操作を足さない。
具体の protocol と encoding はプロジェクトが一つに決め、同じ通信の経路で複数の形式を並べない。

- 実現する: [unambiguous-values](../../norms/contracts/unambiguous-values.md)、[parse-at-boundary](../../norms/types/parse-at-boundary.md)
- 判定:
  - 二つの結果が同じ識別情報と payload の形に写り、受け手が区別できない。
  - 提供側の handler が、生成した dispatch の検証を通らない要求を受ける。
  - 同じ通信の経路に、複数の encoding が並んでいる。

## バイトの流れの上の protocol は、メッセージの境界を枠に持たせ、部分の読み書きを繰り返す

標準入出力、pipe、TCP のようなバイトの流れは、送った単位で届かない。一度の読み取りで一つのメッセージが届くことを前提にしない。
メッセージの境界は、既存の枠付けの形式（LSP の Content-Length の見出し、改行で区切る JSON の一行一件）を選んで持たせ、独自の枠を作らない。
読み書きは一部だけ進みうるので、枠が求める長さに達するまで繰り返し、長さの上限を超える枠は読み切る前に拒む。
繰り返しの読み取りは、流れの終わり（POSIX の `read()` が 0 を返す、書き手がすべて閉じた pipe、相手が閉じた socket）でも止める。枠と枠の間の終わりは相手の正常な切断として扱い、見出しか本文の途中の終わりは不完全な枠として、dispatch へ渡さずに失敗にして接続を閉じる。

- 実現する: [parse-at-boundary](../../norms/types/parse-at-boundary.md)、[simplicity-by-default](../../norms/scope/simplicity-by-default.md)
- 前提: binding がバイトの流れ（標準入出力、pipe、socket）の上に置かれる場合。
- 判定:
  - 受け手が、一度の読み取りの結果を一つのメッセージとして扱っている。
  - 既存の枠付けの形式で足りるのに、独自の枠の形式を作っている。
  - 枠の長さに上限が無い。
  - 読み取りの繰り返しが、残りの長さだけを終了の条件にし、流れの終わりで止まらない。
  - 途中で終わった枠を、そろった枠として dispatch へ渡している。

## native の ABI では、生成した codec の payload を渡し、両端の stub を同じ定義から生成する

同じプロセスで言語をまたぐ native の ABI でも、生成した codec の payload を渡し、業務の DTO や管理された object の配置を ABI の共有構造にしない。
呼び出し規約、初期化・準備・停止、非同期の要求の識別・完了・取り消しを binding に定め、両端の stub を同じ定義から生成する。

- 実現する: [logical-physical-separation](../../norms/contracts/logical-physical-separation.md)
- 前提: native ライブラリの ABI を binding にする場合。
- 判定: 両端の言語の構造体の配置に依存した受け渡しがある。

## native の ABI では、buffer と handle を確保する側、所有する側、解放する側を binding に定める

言語をまたいで渡す buffer と handle は、どちらの側が確保し、渡した後にどちらが所有し、いつどちらの解放関数で解放するかを binding に定め、両端の stub がその取り決めのとおりに解放する。
取り消しと失敗の経路でも、所有する側が解放する。

- 実現する: [resource-release](../../norms/concurrency/resource-release.md)
- 前提: native ライブラリの ABI を binding にする場合。
- 判定:
  - buffer か handle の所有と解放の責任が binding に書かれていない。
  - 一方の言語のアロケーターで確保した buffer を、他方の言語の解放関数で解放している。
  - 失敗か取り消しの経路で、渡した buffer か handle が誰にも解放されない。
