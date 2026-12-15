# localization

localization は、UI の文言の言語と、日付、数、通貨、名前、住所の書式の地域をどう持ち、どう選ぶかを決める規範のグループである。
文言をコンポーネントのコードから分けて持ち、変数を含む文言は一文の書式で書き、値は表示の時点で利用者の地域の規則に従って書式化する。言語と地域を複数持つのは、`ロケール: 複数` の要求が現れてからにする。
利用者の入力を文言に埋め込むときの書字方向の隔離は、利用者の言語が一つのシステムにも当てはまる。

文言に使う語の選び方は [user-vocabulary-affordance](../experience/user-vocabulary-affordance.md)、システム間で渡す値の表現は [unambiguous-values](../contracts/unambiguous-values.md)、暦の日付と時刻の持ち方は [time](../time/README.md)、利用者の入力の表記揺れの正規化は [forgiving-free-input](../experience/forgiving-free-input.md) が扱う。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [利用者や外部のシステムから来た文字列を文言に埋め込むときは、周りの文から書字方向を隔離し、方向は付与された情報か最初の強い文字で決める](./direction-isolation.md) | 既定 | `UI: GUI` で、利用者か外部のシステムから来た文字列を文言の中に埋め込んで表示する。 |
| [日付、時刻、数値、通貨は値のまま保持し、表示の時点で利用者のロケールの規則で書式化し、手で書式を組み立てない](./locale-formatting.md) | 既定 | `UI: ターミナル / GUI` で、日付、時刻、数値、通貨を利用者に見せる。 |
| [表示言語と書式の地域は利用者が明示的に選べるようにし、ブラウザや端末の設定は初期値にだけ使う](./locale-selection.md) | 既定 | `ロケール: 複数`、`UI: ターミナル / GUI`。 |
| [UI の文言はコンポーネントのコードから分けて一つのリソースに集め、文言の変更をコンポーネントの変更とは別に修正して確認できるようにする](./message-resources.md) | 既定 | `UI: ターミナル / GUI` で、`寿命: 継続する`。 |
| [人名、読み、住所、電話番号の入力形式は利用者の地域の範囲で選び、別の地域の形式を当てはめない](./personal-name-address-forms.md) | 既定 | `UI: ターミナル / GUI` で、人名か住所か電話番号を利用者に入力させる。 |
| [システム間で渡す自然言語の文字列には言語と基本方向を付与し、受け手は推測より付与された情報を使う](./string-language-direction.md) | 既定 | `ロケール: 複数` で、利用者が書いた文か翻訳した文言を、`外部の利用者: いる` の契約かシステム間の連携で渡す。 |
| [変数を含む文言は連結でなく一文のメッセージの書式で書き、翻訳者に文脈を渡し、擬似翻訳で未抽出とはみ出しを先に見つける](./translatable-messages.md) | 既定 | `ロケール: 複数`、`UI: ターミナル / GUI`。 |

### 手段

- [message-resources](./message-resources.md)
  - [文言は単一のロケールで作り、多言語化は要求が現れたときに足す](../../structure/surfaces/viewer/layout.md#文言は単一のロケールで作り多言語化は要求が現れたときに足す)（structure/surfaces/viewer/layout.md）

<!-- generated:end -->
