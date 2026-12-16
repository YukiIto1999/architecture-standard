# HTML

## 画面の文書の内容の言語は `lang` で宣言し、テンプレートの既定の値のまま残さない

ルートの要素の `lang` に内容の言語を書き、内容の一部が別の言語なら、その部分を包む要素にも `lang` を付ける。テンプレートの既定（`en`）を、内容が違う言語のまま残さない。

- 実現する: [screen-accessibility](../concerns/accessibility/screen-accessibility.md)
- 判定:
  - ルートの要素に `lang` が無いか、内容と違う言語の値になっている。

## 埋め込む文字列は `dir` を付けた要素か `bdi` で包み、方向の情報が無ければ `auto` にする

利用者か外部のシステムから来た文字列を埋め込む箇所は、包む要素に `dir` を付けるか、包む要素が無ければ `bdi` で包む。`dir` の値は、値に方向の情報が付いていればその方向（`ltr` か `rtl`）、無ければ `auto` にする。

- 実現する: [direction-isolation](../concerns/localization/direction-isolation.md)
- 判定:
  - 埋め込む箇所が、`dir` を付けた要素でも `bdi` でも包まれていない。
  - 値に方向の情報が付いているのに、`dir="auto"` にしている。

### 根拠となる事実

- HTML の `bdi` 要素は、囲んだ文字列を双方向テキストの整形について周りから隔離し、`dir` の既定は `auto` である。方向の分からないユーザー生成コンテンツを埋め込むときに特に役立つとしている（[HTML Living Standard, the bdi element](https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-bdi-element)、2026-12-15 確認）

## 自前のコンポーネントのキーボード操作は WAI-ARIA Authoring Practices のパターンに合わせる

標準の要素（`button`、`input`、`dialog`、`select` など）で足りる操作は標準の要素で作る。標準の要素に無い自前のコンポーネント（独自のメニュー、タブ、ツリー、グリッド）は、WAI-ARIA Authoring Practices Guide の該当するパターンのキーボード操作の割り当てと、ロールと状態に合わせる。

- 実現する: [keyboard-operation](../concerns/accessibility/keyboard-operation.md)
- 判定:
  - 自前のコンポーネントのキーボード操作が、該当するパターンの割り当てと違う。
  - 標準の要素で足りる操作を、ロールを付けた汎用の要素で作っている。

## 他のオリジンから読み込む第三者のスクリプトは、バージョンを固定した URL と integrity 属性で読み込む

第三者のスクリプトを他のオリジンから読み込む `script` 要素は、バージョンを固定した URL を指し、`integrity` 属性に中身のハッシュ（Subresource Integrity）を書き、`crossorigin="anonymous"` を付ける。

- 実現する: [page-script-sources](../concerns/untrusted-input/page-script-sources.md)
- 判定:
  - 他のオリジンから読み込む `script` 要素に `integrity` 属性が無いか、バージョンを固定しない URL を指している。
