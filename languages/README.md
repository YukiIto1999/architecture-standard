# languages

どの実装単位にどの言語を使うかは [実装言語の選択](./selection.md) で決める。言語を選んだ後に、その言語の機構、検査、ecosystem の採用物を読む。
手段には、[structure](../structure/README.md) が定める単位での実現方法を書き、[principles](../principles/README.md) と [concerns](../concerns/README.md) の規範は言い直さず「実現する」の欄からリンクする。
言語に依らない道具、基盤、外部サービスの採用は [tools](../tools/README.md) が持つ。

## 言語ごとの実現方法

[C#](./csharp/README.md)、[TypeScript](./typescript/README.md)、[Rust](./rust/README.md) には、言語ごとの手段と採用物がある。採用物の一覧は、その言語を選ぶ用途を定めるものではない。
Python の版や道具の採用はプロジェクトが決める。言語別の手段がない場合も、前提が成り立つ規範の満たし方と確かめ方を決める。

言語の間では、実装の形や内部構造ではなく、満たす性質とその検証を揃える。同じ目的の機構は、一つの言語の中では一つに揃えるのが既定である。

## 各言語のファイル

| ファイル | 中身 |
|---|---|
| `README.md` | 言語と基盤の版、実現の軸の一覧、採用物の一覧と前提 |
| 実現の軸 | formation（値と型と不変条件）、translation（境界での意味の出し入れ）、connection（効果と依存の受け渡し）、coordination（非同期と並行）、publication（公開面と起動）、inspection（検査の道具の設定）。言語によっては軸を統合したり足したりする（typescript の viewer など） |
| `conventions.md` | 命名、整形、ドキュメントコメントの範囲など、その言語の規約 |
| 採用物 | 用途、採用、判断基準、撤回の契機の四つの見出しを持つ。版に依存する事実は「現行の設定」に確認日を付けて置く |

規律の書式は root の [README](../README.md) が定める。実現の軸の規律は、一つのファイルに複数置いてよい。
