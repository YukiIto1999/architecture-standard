# axum

## 用途

HTTP の API を公開する server の骨格。

## 採用

axum を既定にする。前提は、Rust で HTTP の server を持つこと。
router は公開契約の binding ごとに生成した登録を合成し、依存は `State` で handler へ渡し、横断処理は [tower](./tower.md) の層で積む。
認証の層の位置と保護を適用する入口は [publication](./publication.md)、契約の HTTP 表現は [translation](./translation.md) が扱う。

## 判断基準

- 依存を組立点から handler へ型で注入できること。
- 横断処理を tower の層として route の定義から分けて積めること。
- 生成した提供側の接続を router へ合成できること。

## 撤回の契機

- 保守の停止。
- tower の `Service` との互換の終了。
