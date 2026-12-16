# tower-sessions

## 用途

BFF のサーバー側セッションと、それを指す Cookie。

## 採用

tower-sessions を既定にする。前提は、Rust の BFF がサーバー側でセッションを保持すること。
ストアには、[redis](./redis.md) で Valkey に保持する `SessionStore` を、BFF のセッションの adapter として実装する。

## 判断基準

- トークンと期限をサーバー側に保持し、Cookie にはセッション ID だけを載せられること。
- Cookie の属性を明示的な設定で強制できること。
- 公開されているストアの実装に頼らず、`SessionStore` を自前の adapter として実装できること。

## 撤回の契機

- 保守の停止。
- ライセンスの変更。
- `SessionStore` トレイトの大きな変更。
