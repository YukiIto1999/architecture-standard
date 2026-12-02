# languages

languages は、採用した言語ごとに、上位の保証と原則をどの言語機構で満たし、どの検査で確かめ、どこで誤りやすいかと、その言語の ecosystem の採用物を定める。
上位の規律（[principles](../principles/README.md)、[concerns](../concerns/README.md)、[structure](../structure/README.md)）を言い直さず、各規律の最初の文で実現する上位の規律にリンクし、言語固有の差分だけを書く。
言語に依らない道具、基盤、外部サービスの採用は [tools](../tools/README.md) が持つ。

## 言語

| 言語 | 既定の役割 |
|---|---|
| [rust](./rust/README.md) | server、console、worker、core、desktop と mobile の host（[tauri](./rust/tauri.md)）、埋め込みの surface |
| [csharp](./csharp/README.md) | server、console、worker、core、埋め込みの surface |
| [typescript](./typescript/README.md) | viewer、extension、web、IDE とブラウザ extension の host |

役割は既定であり、プロジェクトは用途に合う言語を選ぶ。core を持つプロジェクトでは、自己ホストの surface と埋め込みの surface は core の言語で書くのが既定である。
desktop や mobile を足すために、既存の core と server の言語を変えない。

言語の間で揃えるのは保証（満たす性質とその検証）であり、実装の形や内部構造の双子性ではない。同じ目的の機構は、一つの言語の中では一つに揃えるのが既定である。

## 各言語のファイル

| ファイル | 中身 |
|---|---|
| `README.md` | 言語と基盤の版、実現の軸の一覧、採用物の一覧と前提 |
| 実現の軸 | formation（値と型と不変条件）、translation（境界での意味の出し入れ）、connection（効果と依存の受け渡し）、coordination（非同期と並行）、publication（公開面と起動）、inspection（検査の道具の設定）。言語によっては軸を統合したり足したりする（typescript の viewer など） |
| `conventions.md` | 命名、整形、ドキュメントコメントの範囲など、その言語の規約 |
| 採用物 | 用途、採用、判断基準、撤回の契機の四つの見出しを持つ。版に依存する事実は「現行の設定」に確認日を付けて置く |

規律の書式は root の [README](../README.md) が定める。実現の軸の規律は、一つのファイルに複数置いてよい。
