# tower-sessions

## 用途

BFF の server 側のセッションと、それを指す cookie。

## 採用

tower-sessions を既定にする。前提は、Rust の BFF が server 側のセッションを持つこと。
store は [redis](./redis.md) で Valkey に保持する `SessionStore` を、BFF のセッションの adapter として実装する。
token の交換と更新は [openidconnect](./openidconnect.md)、logout token の検証は [jsonwebtoken](./jsonwebtoken.md) が受け持つ。
cookie の属性、ID の再生成、期限、失効の機構は [publication](./publication.md) が扱い、保証の正本は [browser-session](../../concerns/authentication/browser-session.md) にある。

## 判断基準

- token と期限を server 側に保持し、cookie にはセッションの ID だけを載せられること。
- cookie の属性を明示の設定で強制できること。
- 公開の store の実装に頼らず、`SessionStore` を自前の adapter として実装できること。

## 撤回の契機

- 保守の停止。
- ライセンスの変更。
- `SessionStore` の trait の大きな変更。
