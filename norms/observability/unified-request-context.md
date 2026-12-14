## 実行のメタデータだけを入口で一度作り、由来と寿命を保って伝える

実行のメタデータ（trace、相関の識別子、期限、取り消しの合図）は、実行の入口で一度だけ不変の carrier として作り、下流へ伝える。処理は carrier そのものか、取り出した個別の値を受け取ってよいが、取り出した値も由来を保ち、相関の識別子は同じ値を引き継ぐ。要求の寿命を越えて続く処理は、新しい実行の入口で carrier を作り、終わった要求の期限と取り消しを持ち越さない。認証主体、資格情報の許可範囲、業務の入力は carrier に載せず、それぞれの契約で必要な処理へだけ渡す（主体の保持は [authentication](../authentication/README.md)、secret と個人情報を伝播させないことは [carrier-contents](./carrier-contents.md)）。純粋な核の関数は carrier を受け取らない。言語や基盤が持つ期限と取り消しの標準の形は、一つの独自の context の型へ置き換えない。

- 強さ: 既定
- 前提: 実行が層、プロセス、ネットワークの hop を越える場合。
- 引き換え: 呼び出しの連なりへ値を通す配線が要る。
- 実現する: [cooperative-cancellation](../concurrency/cooperative-cancellation.md)
- 判定:
  - 相関の識別子が、層の境目や外部の呼び出しで途切れている。
  - 要求の後も続く処理が、終わった要求の期限や取り消しを持ち続けている。
  - carrier に認証主体や業務の入力を載せ、業務の処理がそれを文脈から取り出している。

### 例

```text
decide(context{ trace, deadline, cancel, subject, customerId }, order)
```

前者はすべての層が主体と業務の入力を受け取り、純粋な計算まで文脈に依存する。後者は効果を実行する処理へ期限と取り消しだけを渡し、業務の入力は引数で渡す。

```text
reserveStock(carrier.deadline, carrier.cancel, order)
decide(order, customerId)
```
