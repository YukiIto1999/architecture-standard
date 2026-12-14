## 変更の履歴、作業のメモ、コメントアウトしたコードをソースに残さない

履歴と差分は版管理が、未完了の作業はプロジェクトが決めた追跡先（課題の追跡など）が持つ。
ソースに写すと、現在のコードと過去の説明が並び、どちらが正しいかを読み手に判断させる。
過去の経緯が今も実装を縛るなら、経緯でなく現在の制約として [rejected-alternatives](./rejected-alternatives.md) の形で書く。

- 強さ: 既定
- 前提: 版管理と作業の追跡先を持つプロジェクトのソースに効く。
- 引き換え: 経緯を知るには版管理の履歴を引く手間がかかる。
- 詳細化する: [information-owners](../documentation/information-owners.md)
- 判定:
  - 変更日、変更者、旧仕様との差分を述べるコメントがある。
  - コメントアウトしたコードがある。
  - 追跡先に移していない作業注記（TODO など）がある。

### 例

履歴、作業注記、古いコードを残すと、現在の実装と過去の写しが同居する。

```ts
// 2026-06-01 に while から for へ変更
// TODO: 入力検証の追加
// const legacyResult = reserveLegacy(order);
const result = reserve(order);
```

ソースには現在のコードだけを残す。

```ts
const result = reserve(order);
```
