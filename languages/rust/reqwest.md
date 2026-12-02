# reqwest

## 用途

外部の HTTP API を呼ぶ非同期のクライアント。

## 採用

reqwest を既定にし、TLS は rustls にする。前提は、Rust から外部の HTTP API を呼ぶこと。
生成した契約の HTTP の transport も同じ reqwest を使う。
TLS の feature は通信を組み立てる crate で有効にし、型と codec だけの crate に reqwest を要求しない。
reqwest の timeout を自身の時間上限の手段にしないことは [coordination](./coordination.md) が扱う。

## 判断基準

- Tokio の上で動き、future の drop で要求を中断できること。
- TLS を rustls で担えること。

## 撤回の契機

- 保守の停止。
- rustls の対応の終了。
