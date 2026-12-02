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

- 実現する: [unambiguous-values](../../principles/modeling/unambiguous-values.md)、[parse-at-boundary](../../principles/modeling/parse-at-boundary.md)
- 判定:
  - 二つの結果が同じ識別情報と payload の形に写り、受け手が区別できない。
  - 提供側の handler が、生成した dispatch の検証を通らない要求を受ける。
  - 同じ通信の経路に、複数の encoding が並んでいる。

## native の ABI では、生成した codec の payload を渡し、両端の stub を同じ定義から生成する

同じプロセスで言語をまたぐ native の ABI でも、生成した codec の payload を渡し、業務の DTO や管理された object の配置を ABI の共有構造にしない。
呼び出し規約、初期化・準備・停止、非同期の要求の識別・完了・取り消しを binding に定め、両端の stub を同じ定義から生成する。

- 実現する: [logical-physical-separation](../../principles/modeling/logical-physical-separation.md)
- 前提: native ライブラリの ABI を binding にする場合。
- 判定: 両端の言語の構造体の配置に依存した受け渡しがある。

## native の ABI では、buffer と handle を確保する側、所有する側、解放する側を binding に定める

言語をまたいで渡す buffer と handle は、どちらの側が確保し、渡した後にどちらが所有し、いつどちらの解放関数で解放するかを binding に定め、両端の stub がその取り決めのとおりに解放する。
取り消しと失敗の経路でも、所有する側が解放する。

- 実現する: [resource-release](../../concerns/concurrency/resource-release.md)
- 前提: native ライブラリの ABI を binding にする場合。
- 判定:
  - buffer か handle の所有と解放の責任が binding に書かれていない。
  - 一方の言語のアロケーターで確保した buffer を、他方の言語の解放関数で解放している。
  - 失敗か取り消しの経路で、渡した buffer か handle が誰にも解放されない。
