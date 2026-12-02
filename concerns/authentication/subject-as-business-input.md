## 業務の処理へは認証の型でなく、操作に要る業務の識別子を渡す

token、claim、principal、認証方式の型、認証主体は、認証と認可を担う部品の内側に置き、業務の処理へ渡さない。業務が主体を必要とする操作（作成者や承認者を事実として記録する操作など）だけに、認証主体から対応づけた業務の識別子を、検証済みの入力として渡す。認証の役割（role）を、業務の役割と同じ型にしない。
こうすると、完成した業務の処理を変えずに、入口へ認証と認可を後から付け替えられる。

- 強さ: 既定
- 前提: 資格情報を受け取る系で、業務の処理を認証と別の部品に置くもの。
- 引き換え: 認証主体から業務の識別子への対応づけを書く手間を払う。
- 詳細化する: [information-hiding](../../principles/separation/information-hiding.md)
- 判定:
  - 業務の処理の引数や公開面に、token、claim、principal、認証ライブラリの型が現れる。
  - 主体を使わない操作に、主体の型が引数として渡っている。
  - 認証の role の名前が、業務の役割や遷移の条件として使われている。

### 例

```text
core.placeOrder(request.principal, request.input)
```

```text
subject = authentication.verify(request.credential)
core.placeOrder(CustomerId.of(subject), parse(request.input))
core.listCatalog(parse(request.input))
```
