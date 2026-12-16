# JSON

## モデルの出力は JSON Schema で形を指定して受け取り、受け取った側で同じスキーマから導いた型へパースする

モデルの出力を値として使うときは、出力の形を JSON Schema で書き、モデルの呼び出しに出力の形の制約として渡す。制約の機能が無いモデルでは、スキーマを指示に含める。
受け取った出力は、呼び出しに渡したものと同じ JSON Schema から導いた型へパースする。
列挙で選ばせる値は JSON Schema の `enum` にし、自由文の項目から値を読み取らない。

- 実現する: [structured-model-output](../concerns/ai/structured-model-output.md)
- 判定:
  - モデルの出力を自由文のまま、正規表現や部分文字列の検索で値に変換している。
  - 呼び出しに渡す JSON Schema と、受け取った側でパースする型が、別々に書かれている。

## 別々にデプロイする相手から受ける JSON の本文は additionalProperties を false にせず、未知のメンバーの名前を記録する

別々にデプロイする相手から受ける JSON の本文を JSON Schema で検証するときは、受信側のスキーマに `additionalProperties: false` と `unevaluatedProperties: false` を付けない。パースした後に、スキーマに無いメンバーの名前を JSON Pointer で記録し、値は記録しない。
未知のメンバーを拒むと契約に書いたエンドポイントだけは、そのスキーマに `additionalProperties: false` を付け、拒否の応答で未知のメンバーの JSON Pointer を返す。
受け取った本文を書き戻すか先へ渡す受け手は、スキーマに無いメンバーをパースした型の外に JSON の値のまま保持し、書き戻す本文へ戻す。

- 実現する: [unknown-fields-ignored-and-recorded](../concerns/contracts/unknown-fields-ignored-and-recorded.md)
- 判定:
  - 受信側のスキーマに、契約に例外として書いていないのに `additionalProperties: false` か `unevaluatedProperties: false` がある。
  - 未知のメンバーを、名前を記録せずに捨てている。未知のメンバーの値が記録に残る。
  - 読んで修正して書き戻す受け手が、スキーマの型へパースした値だけから本文を作り直し、未知のメンバーを落とす。

## JSON の受理は、重複した項目名、先頭の BOM、孤立したサロゲートのエスケープを拒否する

JSON を受理するパーサーは、同じオブジェクト内の同じ項目名（エスケープを戻した後に同じになるものを含む）、先頭の BOM、孤立したサロゲートを表す `\u` のエスケープを、先勝ち、後勝ち、置換で通さずに拒否する。
RFC 8259 は重複した項目名の扱いを実装に任せるので、同じ本文をパーサーごとに違う値として読む。生成した codec を使わない受理では、採用したパーサーの既定の挙動を確かめて設定する。

- 実現する: [parse-at-boundary](../principles/types/parse-at-boundary.md)
- 判定: JSON の受理が、重複した項目名を先勝ちか後勝ちで通すか、BOM か孤立したサロゲートを置換するか値の一部として通している。
