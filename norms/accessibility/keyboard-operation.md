## すべての操作に keyboard で届かせてフォーカスを抜けられない場所に閉じ込めず、自前の部品の keyboard の操作は慣習の型に合わせ、閉じたフォーカスは起点へ戻す

console（TUI を含む）と画面のすべての操作を keyboard だけで行えるようにし、フォーカスや入力を、通常の keyboard の操作で抜けられない場所に閉じ込めない。画面の keyboard の到達と閉じ込めの基準は [wcag-conformance](./wcag-conformance.md) が持ち、この規範は基準が定めない操作の型を決める。
標準の要素に無い自前の部品（独自のメニュー、tab、tree、grid、ドラッグでの並べ替え）は、keyboard の操作を慣習の型（WAI-ARIA Authoring Practices の pattern）に合わせ、部品ごとに独自の割り当てを作らない。
modal の dialog は、開いている間フォーカスを dialog の中に保ち、Escape と閉じる操作の両方で閉じ、閉じた後は開いた起点か次の操作先へフォーカスを戻す。
console は WCAG の判定の外にあるので、閉じ込めないことをここで判定する。複数の欄や選択肢を順に問う対話では、どの欄からも対話を取りやめる keyboard の操作（Ctrl-C、Escape）を効かせ、正しい値を入れるまで抜けられない欄を作らない。全画面の TUI では、それに加えて、どの画面からも抜ける keyboard の操作（`q`、Escape、Ctrl-C）を一つ以上効かせる。
手書きや自由な描画のように、pointer の軌跡そのものが入力である操作は除く。

- 強さ: 既定
- 前提: `利用者: 限られた組織の人 / 不特定`、`利用者面: console / 画面`。
- 引き換え: 自前の部品には、keyboard の経路を作る費用がかかる。標準の要素を使うと費用が下がる。
- 判定:
  - keyboard だけで主な流れを辿ると、届かない操作がある。
  - 自前の部品の矢印の key、Home と End、Enter と Space の振る舞いが、同じ種類の慣習の型と違う。
  - modal の dialog を閉じた後、フォーカスが文書の先頭へ戻る。
  - console の対話に、正しい値を入れるまで keyboard で抜けられない欄があるか、対話を取りやめる操作が無い。
  - 全画面の TUI に、抜ける keyboard の操作が無い画面がある。

### 依る事実

- WAI-ARIA Authoring Practices Guide は、menu、tabs、tree view、grid などの部品の種類ごとに、keyboard の操作の割り当てと、要る role と state を示す（[ARIA Authoring Practices Guide, Patterns](https://www.w3.org/WAI/ARIA/apg/patterns/)、2026-12-15 確認）
