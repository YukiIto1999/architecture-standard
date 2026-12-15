# redis

## 用途

Valkey へ接続する非同期のクライアント。

## 採用

redis（redis-rs）を既定にし、接続は `ConnectionManager` で行う。前提は、セッションやキャッシュなどの寿命の短い共有状態を [Valkey](../../tools/platforms/valkey.md) に置くこと。
[tower-sessions](./tower-sessions.md) の `SessionStore` の実装も同じクライアントを使い、別のクライアントを足さない。

現行の設定（2026-12-02 確認、redis 1.8.3）:

- 安定版の系列は 1.x で、2.x の安定版はまだ無い。

## 判断基準

- Tokio の非同期の処理から共有でき、切断の後に再接続できること。
- セッション、キャッシュ、一時データの読み書きを一つのクライアントにまとめられること。

## 撤回の契機

- 保守の停止。
- Valkey への対応の終了。
- `ConnectionManager` の再接続の機構の廃止。
- 次のメジャーバージョン（2.x）の安定版のリリース。
