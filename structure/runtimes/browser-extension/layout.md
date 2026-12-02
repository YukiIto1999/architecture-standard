# browser-extension の構造

browser-extension は、[extension](../../surfaces/extension/layout.md) をブラウザの拡張として動かす runtime である。UI を持つなら、同じ host が [viewer](../../surfaces/viewer/layout.md) もホストする。形と語は [runtimes](../README.md) による。

## core は remote で使い、実行 context ごとの entry を composition に置く

```
<host>/
├─ adapters/
│  └─ <port>        extension の host port と viewer の ui port の実装
└─ composition/
   └─ <context>     実行 context ごとの entry、port の注入、登録と起動
```

core をプロセス内に組み立てず、埋め込みの surface も同梱しない。remote の通信は [contracts/generated](../../contracts/generated.md) のクライアントを使い、接続設定と transport のインスタンスは host が組み立ててクライアントに渡す。
port は host の API の名や実行 context の種類でなく、surface が要る目的と限定した operation で表す。context の種類、entry の形式、登録の機構は [languages](../../../languages/) の採用ファイルにある。各 context の停止と再生成は host の寿命に従い、一つの常駐プロセスや context のあいだの共有メモリを surface の前提にしない。

- 実現する: [purpose-driven-ports](../../../principles/separation/purpose-driven-ports.md)、[structured-concurrency](../../../concerns/concurrency/structured-concurrency.md)
- 判定:
  - port の名前か型に、host の API の名か実行 context の種類が現れる。
  - surface が、context をまたぐ共有メモリか一つの常駐プロセスを前提にしている。

## 実行 context のあいだのメッセージは、受信側の adapter が送信元と operation と宛先を検証してから限定した operation へ写す

メッセージは host の adapters が所有する wire の transport であり、surface の port に wire の型や host の通信 API を出さない。送信元は host が提供する context の識別で判定し、payload の自己申告で代えない。operation から入力と宛先への写像は adapter が持ち、要求側がその制限を上書きできる形にしない。

- 実現する: [parse-at-boundary](../../../principles/modeling/parse-at-boundary.md)、[minimal-attack-surface](../../../concerns/security/minimal-attack-surface.md)
- 判定:
  - 送信元を、payload の中の自己申告で判定している。
  - 任意の URL、ヘッダー、body を受け取り、資格情報を付けて転送する汎用の proxy がある。

## 資格情報を持つ adapter は host が信頼する実行 context に置き、content script、ページ、extension、viewer へ渡さない

必要な operation だけを公開し、一般の状態の保管と資格情報の保持を同じ汎用の API に束ねない。ブラウザの保管 API があることだけで安全な保管とみなさない。

- 実現する: [sealed-secret-type](../../../concerns/secrets/sealed-secret-type.md)、[secret-storage](../../../concerns/secrets/secret-storage.md)、[least-privilege](../../../concerns/security/least-privilege.md)
- 判定:
  - content script かページの context に、資格情報が届く。
  - 一般の状態と資格情報が、同じ保管の API で読み書きされている。
