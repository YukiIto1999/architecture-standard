# redis

## 用途

Valkey へ接続する非同期のクライアント。

## 採用

redis（redis-rs）を既定にし、接続は `ConnectionManager` で行う。前提は、セッションや cache などの寿命の短い共有状態を [Valkey](../../tools/platforms/valkey.md) に置くこと。
[tower-sessions](./tower-sessions.md) の `SessionStore` の実装も同じクライアントを使い、別のクライアントを足さない。

## 判断基準

- Tokio の非同期の処理から共有でき、切断の後に再接続できること。
- セッション、cache、一時データの読み書きを一つのクライアントにまとめられること。

## 撤回の契機

- 保守の停止。
- Valkey への対応の終了。
- `ConnectionManager` の再接続の機構の廃止。
- 次の major（2.x）の安定版の到達（2026-12-02 時点の安定版は 1.8.3）。
