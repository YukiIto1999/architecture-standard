## 業務の処理へは認証の型でなく、操作に要る業務の識別子を渡す

トークン、クレーム、プリンシパル、認証方式の型、認証主体は、認証と認可を担うコンポーネントの内側に置き、業務の処理へ渡さない。業務が主体を必要とする操作（作成者や承認者を事実として記録する操作など）にだけ、認証主体に対応する業務の識別子を、検証済みの入力として渡す。認証のロール（role）を、業務上の役割と同じ型にしない。
こうすると、完成した業務の処理を変えずに、エントリポイントの認証と認可を後から付け替えられる。

- 問い: 業務の処理へ、認証の結果のうち何をどんな型で渡すか。
- 前提: 常に
- 範囲の注: 資格情報を受け取り、業務の処理を認証とは別のコンポーネントに置くシステムに当たる。
- 強さ: 既定
- トレードオフ: 認証主体を業務の識別子にマッピングする処理を書く手間がかかる。
- 判定:
  - 業務の処理の引数や公開 API に、トークン、クレーム、プリンシパル、認証ライブラリの型が現れる。
  - 主体を使わない操作に、主体の型が引数として渡っている。
  - 認証のロールの名前が、業務上の役割や状態遷移の条件として使われている。
- 根拠: [information-hiding](../../principles/modularity/information-hiding.md)

### 例

```text
core.placeOrder(request.principal, request.input)
```

```text
subject = authentication.verify(request.credential)
core.placeOrder(CustomerId.of(subject), parse(request.input))
core.listCatalog(parse(request.input))
```
