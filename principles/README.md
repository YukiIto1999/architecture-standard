# principles

principles は、特定の関心に閉じない規範を置く。
concerns の規範はこれを特定の関心で詳細化し、structure、tools、languages の手段はこれを実現する。
ここに書かない判断は、原則と目的に照らしてプロジェクトが決める。

## 目的

規範は root [README](../README.md) の目的（守るものと最適化するもの）の手段である。
規範を形式的に当てはめた結果、守るものが壊れるか、最適化するものが悪くなるなら、その当てはめは誤りである。

## 群

| 群 | 扱う判断 |
|---|---|
| [separation](./separation/README.md) | 何を同じモジュールやコンテキストに入れて何を分け、結合の強さと依存の向きをどう選ぶか |
| [modeling](./modeling/README.md) | 業務の意味と不変条件を、どこまで型と構築に持たせるか |
| [construction](./construction/README.md) | 要求されたものを、どの形と重さで作るか |
| [data](./data/README.md) | 何を一つの正本とし、どの事実を保持し、どの不変条件を同時に守り、何を導出値の控えにするか。データの原則どうしの優先 |
| [requirements](./requirements/README.md) | 何を作るかをどう決めるか |
| [verification](./verification/README.md) | 何をどの手段で検証して固定するか |
| [evolution](./evolution/README.md) | 既にあるものをどの単位で変え、互換をいつ作り、決定をいつ下すか |
| [legibility](./legibility/README.md) | コードで意図をどう読ませるか |
| [naming](./naming/README.md) | 名前に何を表すか |
| [comment](./comment/README.md) | コメントに何を残すか |
| [documentation](./documentation/README.md) | どの情報をどこに置き、文書と Git のコミットの件名に何を残すか |

規範の一覧と強さは、各群の README が持つ。
情報の種類ごとの正本の置き場は [information-owners](./documentation/information-owners.md) が持つ。
型名の接尾辞、Git のコミットの件名、文末の書き方は、内容より揃っていることに価値がある約束で、[consistent-patterns](./construction/consistent-patterns.md) を実現する既定のやり方として置く。

## 衝突の扱い

既定の規範どうしの既知の対立は「対立する」の欄に、既定の優先は「引き換え」に書く。必須の規範は既定の規範に勝つ。
そこに書いていない衝突は、次の順で判断する。

1. 守るものと最適化するものがぶつかれば、守るものを先にする。
   守るものどうしの衝突は設計の原則では解かず、要件として決める（[requirements](./requirements/README.md)）。
2. 最適化するものどうしは、変更の容易さを既定で優先する。
   ただし、仕組みの重さは [proportional-mechanisms](./construction/proportional-mechanisms.md) が対象の大きさと寿命で決め、性能が変更の容易さに勝つのは [optimize-after-measurement](./construction/optimize-after-measurement.md) の計測が根拠を示した箇所に限る。
3. データの最適化どうしの衝突は、[precedence](./data/precedence.md) の順で判断する。

この順でも決まらなければ、どちらかに読み替えずに報告する。

既定の優先から外れる選択をしたときは、その理由と見直しの契機を決定の記録に残す。
