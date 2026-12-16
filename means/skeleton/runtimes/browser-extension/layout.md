# browser-extension の構造

browser-extension は、[extension](../../surfaces/extension/layout.md) をブラウザの拡張として動かす runtime である。UI を持つなら、同じ host が [viewer](../../surfaces/viewer/layout.md) もホストする。形と語は [runtimes](../README.md) による。

## core は remote で使い、実行コンテキストごとのエントリポイントを composition に置く

```
<host>/
├─ adapters/
│  └─ <port>        extension の host port と viewer の ui port の実装
└─ composition/
   └─ <context>     実行 context ごとの entry、port の注入、登録と起動
```

core をプロセス内に組み立てず、埋め込みの surface も同梱しない。remote との通信には [contracts/generated](../../contracts/generated.md) のクライアントを使う。接続設定とトランスポートのインスタンスは host が組み立ててクライアントに渡す。
port は、host の API の名前や実行コンテキストの種類ではなく、surface が必要とする目的と限定した操作で表す。コンテキストの種類、エントリポイントの形式、登録の仕組みは [means](../../../README.md) の採用ファイルにある。各コンテキストの停止と再生成は host のライフサイクルに従うため、surface は一つの常駐プロセスやコンテキスト間の共有メモリを前提にしない。

- 実現する: [purpose-driven-ports](../../../../principles/modularity/purpose-driven-ports.md)、[structured-concurrency](../../../../concerns/concurrency/structured-concurrency.md)
- 判定:
  - port の名前か型に、host の API の名前か実行コンテキストの種類が現れる。
  - surface が、コンテキストをまたぐ共有メモリか一つの常駐プロセスを前提にしている。

## 実行コンテキスト間のメッセージは、受信側の adapter が送信元と操作と宛先を検証してから、限定した操作へマッピングする

メッセージは host の adapters が所有する wire のトランスポートである。surface の port に wire の型や host の通信 API を出さない。送信元は host が提供するコンテキストの識別情報で判定し、ペイロード内の自己申告で代えない。操作から入力と宛先へのマッピングは adapter が管理し、要求側がその制限を上書きできる形にしない。

- 実現する: [parse-at-boundary](../../../../principles/types/parse-at-boundary.md)、[minimal-attack-surface](../../../../concerns/threats/minimal-attack-surface.md)
- 判定:
  - 送信元を、ペイロードの中の自己申告で判定している。
  - 任意の URL、ヘッダー、ボディを受け取り、資格情報を付けて転送する汎用のプロキシがある。

## 資格情報を保持する adapter は host が信頼する実行コンテキストに置き、コンテンツスクリプト、ページ、extension、viewer へ渡さない

必要な操作だけを公開し、一般の状態の保存と資格情報の保持を同じ汎用の API にまとめない。ブラウザに保存用の API があるというだけで、安全な保管とみなさない。

- 実現する: [sealed-secret-type](../../../../concerns/secrets/sealed-secret-type.md)、[secret-storage](../../../../concerns/secrets/secret-storage.md)、[least-privilege](../../../../concerns/authorization/least-privilege.md)
- 判定:
  - コンテンツスクリプトかページのコンテキストに、資格情報が届く。
  - 一般の状態と資格情報が、同じ保存用の API で読み書きされている。
