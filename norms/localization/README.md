# localization

localization は、利用者面の文言の言語と、日付、数、通貨、名前、住所の書式の地域をどう持ち、どう選ぶかを決める規範の群である。
文言を部品のコードから分けて持ち、変数を含む文言は一文の書式で書き、値は表示の時点で利用者の地域の規則で書式にする。言語と地域を複数持つのは、`利用者の言語と地域: 複数` の要求が現れてからにする。
利用者の入力を文言に埋めるときの書字の方向の隔離は、利用者の言語が一つの系にも効く。

文言に使う語の選び方は [user-vocabulary-affordance](../experience/user-vocabulary-affordance.md)、系の間で渡す値の表現は [unambiguous-values](../contracts/unambiguous-values.md)、暦の日付と時刻の持ち方は [time](../time/README.md)、利用者の入力の書き方の揺れの正規化は [forgiving-free-input](../experience/forgiving-free-input.md) が持つ。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [利用者や外の系から来た文字列を文言に埋めるときは、周りの文から書字の方向で隔離し、方向は付いた情報か最初の強い文字で決める](./direction-isolation.md) | 既定 | `利用者面: 画面` で、利用者か外の系から来た文字列を文言の中に埋めて表示する。 |
| [日付、時刻、数、通貨は値のまま持ち、表示の時点で利用者の地域の規則で書式にし、手で書式を組まない](./locale-formatting.md) | 既定 | `利用者面: console / 画面` で、日付、時刻、数、通貨を利用者に見せる。 |
| [表示の言語と書式の地域は利用者が明示的に選べるようにし、ブラウザや端末の設定は初期値にだけ使う](./locale-selection.md) | 既定 | `利用者の言語と地域: 複数`、`利用者面: console / 画面`。 |
| [利用者面の文言は部品のコードから分けて一つの資源に集め、文言の変更を部品の変更と別に直して確かめられるようにする](./message-resources.md) | 既定 | `利用者面: console / 画面` で、`寿命: 継続する`。 |
| [人名、読み、住所、電話番号の入力の形は利用者の地域の範囲で選び、別の地域の形を当てはめない](./personal-name-address-forms.md) | 既定 | `利用者面: console / 画面` で、人名か住所か電話番号を利用者に入力させる。 |
| [系の間で渡す自然言語の文字列には言語と基本方向を持たせ、受け手は推測より付いた情報を使う](./string-language-direction.md) | 既定 | `利用者の言語と地域: 複数` で、利用者の書いた文か訳した文言を、`外の利用側: いる` の契約か系の間の連携で渡す。 |
| [変数を含む文言は連結でなく一文のメッセージの書式で書き、翻訳者に文脈を渡し、擬似翻訳で未抽出とはみ出しを先に見つける](./translatable-messages.md) | 既定 | `利用者の言語と地域: 複数`、`利用者面: console / 画面`。 |

### 手段

- [message-resources](./message-resources.md)
  - [文言は単一の locale で作り、多言語化は要求が現れたときに足す](../../structure/surfaces/viewer/layout.md#文言は単一の-locale-で作り多言語化は要求が現れたときに足す)（structure/surfaces/viewer/layout.md）

<!-- generated:end -->
