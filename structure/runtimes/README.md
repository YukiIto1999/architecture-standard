# runtimes

runtime は、被ホストの surface（viewer、extension）を動かす具体の host である。対象プロジェクトの `runtimes/` 直下は具体の host の名で命名し、本書の各 layout の名は host の種類を表す。

この部では、次の語を次の意味で使う。

| 語 | 意味 |
|---|---|
| adapters | surface が定義する port を、host の API で実装する単位 |
| composition | host の組立点。adapters を組み立てて surface へ注入し、surface を起動する。core を埋め込む host では core の組み立ても持つ |

## 構成

| host | ホストする surface | core の使い方の既定 | 文書 |
|---|---|---|---|
| [web](#web-は-core-を-remote-で使いブラウザの中で動かす要件があるときだけプロセス内の形を使う) | viewer | remote | この README の節 |
| [desktop](./desktop/layout.md) | viewer | remote、プロセス内、埋め込みの surface の同梱 | layout |
| [mobile](./mobile/layout.md) | viewer | remote、プロセス内 | layout |
| [ide](#ide-は-core-をプロセス内に組み立てずローカルの関心は同梱した埋め込みの-surface-に任せる) | extension。UI を持つなら viewer も | remote、埋め込みの surface の同梱 | この README の節 |
| [browser-extension](./browser-extension/layout.md) | extension。UI を持つなら viewer も | remote | layout |

## 各 host は adapters と composition の二つの単位を持ち、host 固有の処理をそこに閉じる

```
<host>/
├─ adapters/
│  └─ <port>      surface の port を host の API で実装する
└─ composition    port の注入と、surface の登録と起動
```

adapters は一つの port を一つのファイルで実装し、composition を参照しない。surface の内部へ踏み込まず、surface の中に host の分岐を置かない。
composition は組み立ての所有単位であり、単一の常駐プロセスや共有のインスタンスを求めない。複数の実行 context を持つ host は、context ごとの entry、登録と起動、資源の寿命を composition に置く。
runtime どうしは参照しない。同じ surface をホストする runtime は、それぞれがその surface に依存する。使う libs の機構へは直接依存する。
host の外との依存は [skeleton](../skeleton.md) の表による。具体の機構は [languages](../../languages/) の採用ファイルにある。

- 実現する: [purpose-driven-ports](../../norms/modularity/purpose-driven-ports.md)、[composition-root](../../norms/modularity/composition-root.md)、[consistent-patterns](../../norms/code/consistent-patterns.md)
- 判定:
  - viewer か extension のソースに、host の API の型か host の分岐がある。
  - runtime が別の runtime の adapters か composition を import している。

## host が core を使う形は、remote、プロセス内、埋め込みの surface の同梱の三つから選ぶ

- remote: [contracts/generated](../contracts/generated.md) の通信クライアントを port の実装として渡す。
- プロセス内: host が同じ言語で core の公開面を直接呼べるなら、composition が core を組み立て（[core/composition](../core/composition.md)）、contracts を置く構成では [contracts/adapters](../contracts/adapters.md) の保護された公開入口を、置かない構成では core の公開 application の入口を、認可を通した形で port の実装へつなぐ。HTTP を持たない構成に、server の routes や HTTP クライアントを置かない。
- 埋め込みの surface の同梱: 別のプロセスか、別の言語から native ライブラリ（ABI）として読み込むために直接呼べないなら、[埋め込みの surface](../surfaces/embedded/layout.md) を同梱し、protocol でつなぐ。

remote だけで足りる host（ローカルの関心を持たない拡張など）は、埋め込みの surface を同梱しない。

どの形でも、runtime は canonical や binding のスキーマを実行時に import せず、core の内部の型を port へ露出しない。

- 実現する: [information-hiding](../../norms/modularity/information-hiding.md)、[proportional-mechanisms](../../norms/scope/proportional-mechanisms.md)
- 判定:
  - プロセス内で core を使う host に、HTTP の server か routes がある。
  - remote だけで足りる host が、埋め込みの surface を同梱している。
  - port の型に、core のコンテキストの内部の型が現れる。

## 同梱した埋め込みの surface は composition が起動から回収までを持ち、準備ができる前と停止の後は要求を渡さない

composition は、同梱したプロセスの起動、準備の確認、停止、異常終了の後の回収を持つ。起動の成功を準備の完了とみなさず、起動の失敗と通信の断を成功として扱わない。同梱したプロセスを host の終了の後に残さない。
配る host は、対象の OS ごとに開発環境の無い端末で、同梱した成果物の起動、準備、停止を確かめる。

- 実現する: [structured-concurrency](../../norms/concurrency/structured-concurrency.md)、[graceful-shutdown](../../norms/lifecycle/graceful-shutdown.md)、[test-scope-by-failure-causes](../../norms/verification/test-scope-by-failure-causes.md)
- 前提: 埋め込みの surface を別のプロセスとして同梱する host。
- 判定:
  - host が終了した後に、同梱したプロセスが残る。
  - 起動を待っただけで、準備の確認をせずに要求を渡している。
  - 同梱した成果物の起動を、開発環境のある端末でだけ確かめている。

## web は core を remote で使い、ブラウザの中で動かす要件があるときだけプロセス内の形を使う

web は、[viewer](../surfaces/viewer/layout.md) をブラウザで動かす runtime である。
adapters は viewer の ui port をブラウザの API で実装し、remote の core を生成した通信クライアントで呼ぶ。composition は adapters を viewer へ注入し、viewer を DOM に mount して起動する。entry と bundler の機構は [languages](../../languages/) の採用ファイルにある。
offline の要件などで core をブラウザの中で動かすなら、プロセス内の形を使う。

- 実現する: [proportional-mechanisms](../../norms/scope/proportional-mechanisms.md)、[purpose-driven-ports](../../norms/modularity/purpose-driven-ports.md)
- 判定: ブラウザの中で動く要件の無い core が、bundle に含まれている。

## ide は core をプロセス内に組み立てず、ローカルの関心は同梱した埋め込みの surface に任せる

ide は、[extension](../surfaces/extension/layout.md) を IDE で動かす runtime である。
adapters は extension の host port を IDE の API で実装し、remote の通信には生成したクライアントを使う。composition は adapters を extension へ注入し、extension を IDE へ登録して起動する。ローカルの関心（ファイルの解析、ローカルの道具の実行など）があるときだけ、それを受け持つ[埋め込みの surface](../surfaces/embedded/layout.md) を同梱して起動し、remote だけで足りるなら同梱しない。extension が UI を持つなら、ide は viewer もホストし、webview の bridge で viewer の ui port を実装して注入する。登録の機構は [languages](../../languages/) の採用ファイルにある。

- 実現する: [purpose-driven-ports](../../norms/modularity/purpose-driven-ports.md)、[effects-at-boundaries](../../norms/effects/effects-at-boundaries.md)
- 判定:
  - extension のプロセスの中に core が組み立てられている。
  - extension のソースに、IDE の API の型が現れる。
