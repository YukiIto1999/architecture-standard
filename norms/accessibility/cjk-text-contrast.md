## CJK の文字の対比は、大きな文字の値でなく通常の文字の値を既定で満たす

日本語などの CJK の文字は、大きな文字に許される 3:1 ではなく、通常の文字の 4.5:1 の対比を既定で満たす。
WCAG 2.2 は大きな文字を Roman の文字の 18pt、または 14pt の太字で定め、CJK には「同等の大きさ」とだけ書いて値を定めていない（[Understanding 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)）。Roman の値をそのまま当てると、CJK の文字の対比の不足を見逃す。
その言語で大きな文字に当たる大きさをプロジェクトが根拠をもって決めた場合は、その大きさ以上の文字に 3:1 を使ってよい。

- 強さ: 既定
- 前提: CJK の文字を表示する visual UI で、[wcag-conformance](./wcag-conformance.md) が効く系。
- 引き換え: 大きな見出しでも、使える色の組が狭まる。
- 詳細化する: [wcag-conformance](./wcag-conformance.md)
- 判定:
  - 18pt 以上の CJK の文字が、大きな文字として 4.5:1 未満の対比で表示されている。
