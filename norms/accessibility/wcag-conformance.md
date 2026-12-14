## 他者が使う視覚的な UI は、WCAG 2.2 の適合レベル AA を満たす

視覚的な UI は、[WCAG 2.2](https://www.w3.org/TR/WCAG22/) の適合レベル AA の達成基準を満たす。
対比、色だけに頼らない表現、pointer の target の大きさなどのしきい値と例外は、WCAG とその Understanding の文書を正本とし、標準やプロジェクトの文書へ写さない。

- 強さ: 既定
- 前提: `利用者: 限られた組織の人 / 不特定` の visual UI（viewer、拡張の UI）。console は非適用（[keyboard-operation](./keyboard-operation.md) が扱う）。
- 引き換え: 色、大きさ、部品の選び方が制約され、自前の部品には keyboard と支援技術への対応が要る。標準の要素（button、input、dialog など）を使うと費用が下がる。
- 判定:
  - accessibility の自動検査が、AA の違反を報告する。
  - 状態や誤りを色だけで示している。
  - 達成基準を満たさない箇所を例外として扱い、どの達成基準のどの例外に当たるかを示せない。
