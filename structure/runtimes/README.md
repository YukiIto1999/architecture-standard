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
| [web](./web/layout.md) | viewer | remote | layout |
| [desktop](./desktop/layout.md) | viewer | remote、プロセス内、埋め込みの surface の同梱 | layout |
| [mobile](./mobile/layout.md) | viewer | remote、プロセス内 | layout |
| [ide](./ide/layout.md) | extension。UI を持つなら viewer も | remote、埋め込みの surface の同梱 | layout |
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

- 実現する: [purpose-driven-ports](../../principles/separation/purpose-driven-ports.md)、[composition-root](../../principles/separation/composition-root.md)、[consistent-patterns](../../principles/construction/consistent-patterns.md)
- 判定:
  - viewer か extension のソースに、host の API の型か host の分岐がある。
  - runtime が別の runtime の adapters か composition を import している。

## host が core を使う形は、remote、プロセス内、埋め込みの surface の同梱の三つから選ぶ

- remote: [contracts/generated](../contracts/generated.md) の通信クライアントを port の実装として渡す。
- プロセス内: host が core の公開面を直接呼べるなら、composition が core を組み立て（[core/composition](../core/composition.md)）、[contracts/adapters](../contracts/adapters.md) の保護された公開入口を port の実装へつなぐ。HTTP を持たない構成に、server の routes や HTTP クライアントを置かない。
- 埋め込みの surface の同梱: 別のプロセスか別の言語のために直接呼べないなら、[埋め込みの surface](../surfaces/embedded/layout.md) を同梱し、protocol でつなぐ。

どの形でも、runtime は canonical や binding のスキーマを実行時に import せず、core の内部の型を port へ露出しない。

- 実現する: [information-hiding](../../principles/separation/information-hiding.md)、[proportional-mechanisms](../../principles/construction/proportional-mechanisms.md)
- 判定:
  - プロセス内で core を使う host に、HTTP の server か routes がある。
  - port の型に、core のコンテキストの内部の型が現れる。

## 同梱した埋め込みの surface は composition が起動から回収までを持ち、準備ができる前と停止の後は要求を渡さない

composition は、同梱したプロセスの起動、準備の確認、停止、異常終了の後の回収を持つ。起動の成功を準備の完了とみなさず、起動の失敗と通信の断を成功として扱わない。同梱したプロセスを host の終了の後に残さない。
配る host は、対象の OS ごとに開発環境の無い端末で、同梱した成果物の起動、準備、停止を確かめる。

- 実現する: [structured-concurrency](../../concerns/concurrency/structured-concurrency.md)、[graceful-shutdown](../../concerns/lifecycle/graceful-shutdown.md)、[behavioral-safety-net](../../principles/verification/behavioral-safety-net.md)
- 前提: 埋め込みの surface を別のプロセスとして同梱する host。
- 判定:
  - host が終了した後に、同梱したプロセスが残る。
  - 起動を待っただけで、準備の確認をせずに要求を渡している。
  - 同梱した成果物の起動を、開発環境のある端末でだけ確かめている。
