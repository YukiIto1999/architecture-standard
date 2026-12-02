# comment

comment は、コメントが運ぶものを二つに限る原則を置く。
ドキュメントコメントは宣言の契約を、実装コメントは自然に見える実装を採らない理由を運ぶ。
現在の処理の説明はコード（[legibility](../legibility/README.md)）に、変更の履歴は版管理に置く。
記法、タグ、検査が存在を求める範囲は、言語ごとに [languages](../../languages/) の conventions が定める。

## 規律

- [ドキュメントコメントは、公開面の宣言と、名前と型から契約が読めない非公開の宣言に、契約を書く](./declaration-contracts.md) — 既定
- [実装コメントには、自然に見える実装を採らない理由だけを書く](./rejected-alternatives.md) — 既定
- [変更の履歴、作業のメモ、コメントアウトしたコードをソースに残さない](./no-history-in-source.md) — 既定
