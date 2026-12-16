# reqwest

## 用途

外部の HTTP API を呼ぶ非同期のクライアント。

## 採用

reqwest を既定にし、TLS は rustls にする。前提は、Rust から外部の HTTP API を呼ぶこと。
生成した契約の HTTP のトランスポートも同じ reqwest を使う。
TLS のフィーチャーは通信を組み立てるクレートで有効にし、型と codec だけのクレートに reqwest を要求しない。
reqwest のタイムアウトを自身の処理時間の上限を守る手段にしないことは [coordination](./coordination.md) が扱う。

## 判断基準

- Tokio の上で動き、`Future` のドロップで要求を中断できること。
- TLS を rustls で担えること。

## 撤回の契機

- 保守の停止。
- rustls の対応の終了。
