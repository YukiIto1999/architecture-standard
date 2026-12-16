## 業務の不変条件を、認可のポリシーだけに置かない

業務の事実と状態遷移が成り立つ条件は、主体の識別子を参照する規則であっても、業務の処理の不変条件に置く。誰にその操作を試みさせるかの方針は、認可のポリシーに置く。見分ける問いは規則が変わる理由で、事実と遷移の定義が変わるなら不変条件、誰に許すかの方針が変わるなら認可である。
ポリシーは方針として緩められることがあり、管理の操作にも許可されるので、不変条件をポリシーだけに置くと、不正な事実が記録される。同じ規則を両方に置かない。
当事者の関係（申請者と承認者は別人など）を業務の規則にするかは、要件で決める（[purpose-driven-requirements](../../principles/requirements/purpose-driven-requirements.md)）。下の例を、要件にない規則として足さない。

- 強さ: 必須
- 前提: `権限の差: あり` のシステムで、主体の識別子を参照する業務の規則（自己承認の禁止、担当者だけが完了できる遷移など）を要件に持つもの。
- 守るもの: 正しさ。ポリシーの緩和か管理の操作で、業務の仕様が禁じる事実が記録される。
- 判定:
  - ポリシーを緩めるか管理の操作を使うと、業務の仕様が禁じる事実（申請者による自己承認など）が記録できる。

### 例

自己承認の禁止が承認の事実の成立条件なら、ポリシーでなく業務の処理が承認者の識別子を受け取って判断する。

```text
policy approveRequest: deny if subject.id == request.requesterId
approve(request, approverId) -> Approval
```

```text
approve(request, approverId) -> Result<Approval, SelfApproval>
  if request.requesterId == approverId: return Err(SelfApproval)
```
