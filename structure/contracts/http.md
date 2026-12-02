# http 層

http は、canonical を HTTP の wire へ束ねる binding である。
プロセスをまたぐ HTTP の通信があるときに置き、canonical を参照して媒体への対応だけを持つ。
提供側の公開と handler の接続は [surfaces/server](../surfaces/server/layout.md) が、生成と利用は [generated](./generated.md) が持つ。

## 操作のすべての結果を、status、media type、判別子で一意に識別できる応答へ写す

http は、canonical の操作とすべての結果を、パス、method、status、media type、body の有無と encoding へ写す。
同じ status と media type に複数の結果を写す場合は、明示した判別子などで一意に識別できる対応を定める。
すべての応答を具体の status コードで宣言し、成功を 2xx、失敗を 4xx と 5xx に限る。status を持たない既定の応答は宣言しない。

- 実現する: [unambiguous-values](../../principles/modeling/unambiguous-values.md)
- 判定:
  - 二つの結果が同じ status、media type、body の形に写り、受け手が区別できない。
  - status を持たない既定の応答が宣言されているか、失敗が 2xx で返る。

## method は HTTP の意味論のとおりに選び、名前が示さない効果を持たせない

method は操作の意図で選び、method が定める意味（安全、冪等、cache の扱い）と矛盾させない。
HTTP の仕様（RFC 9110、RFC 9111）の SHOULD の規定には、明確な理由がない限り従う。
提供しない method は 405 で拒む。
パスの階層にリソースの親子関係を深く刻まない。

- 実現する: [code-as-documentation](../../principles/legibility/code-as-documentation.md)
- 判定:
  - GET か HEAD の操作が状態を変える。
  - PUT か DELETE の操作が、同じ要求の繰り返しで別の結果になる。

## 操作の入力は body を既定にし、GET の結果を変える読み取りの条件は query に置く

ヘッダーには、認証や追跡のような横断の関心と、Content-Type のような標準の表現と protocol の metadata を置き、操作の入力を置かない。
GET は body を持たないので、集合を読む GET では、結果を変える読み取りの条件（絞り込み、並び、頁、総数の要否、絞り込み条件の評価に要る文脈など）を query に置く。body で条件を渡す操作（POST の preview など）では、総数の要否と評価の文脈も同じ body に置く。
secret と個人情報は、ログや履歴に残る URL と query に置かない。
query のキーの省略は canonical の未指定に写し、空文字の値や文字列の `null` と同一視しない。

- 実現する: [parse-at-boundary](../../principles/modeling/parse-at-boundary.md)、[sealed-secret-type](../../concerns/secrets/sealed-secret-type.md)、[minimize-personal-data](../../concerns/privacy/minimize-personal-data.md)
- 判定:
  - 集合を読む操作が、URL の長さのような制約も無いのに、読み取りの条件を受けるためだけに GET でなく POST になっている。
  - 空文字の query が、未指定か null として扱われている。
  - URL か query に、token や secret か、本人を特定できる項目が載る。

## 構造化データは JSON、ファイル本体はそのファイル形式の media type で表す

画像、原本の upload と download、既存のファイル形式の export は、media type と本文の形式を binding に宣言する。
ファイル本体を JSON に包むためだけの base64 化はしない。
binary と付随する属性（ファイル名、種別、説明など）を同じ要求で受ける場合は multipart/form-data に束ね、part ごとの形式と canonical の値への対応を binding に定める。属性を、本文が binary であることだけを理由に query や独自のヘッダーへ移さない。
binary を返す操作の付随属性は、標準のヘッダー（Content-Type、Content-Disposition、Content-Length）で返す。

- 実現する: [logical-physical-separation](../../principles/modeling/logical-physical-separation.md)
- 判定:
  - ファイル本体が、base64 の文字列として JSON の中に入っている。
  - binary の付随属性が、独自のヘッダーか query で渡されている。

## エラーは problem+json で返し、内部の詳細を写さない

エラーの表現は RFC 9457 の problem+json に束ね、内部のエラーの型をそのまま直列化しない。

- 実現する: [public-error-shape](../../concerns/effect/public-error-shape.md)
- 判定:
  - 失敗の応答の media type が `application/problem+json` でない。
  - problem の `detail` か拡張の項目に、例外の型名、スタックトレース、SQL が入る。

## JSON の受理は、重複した項目名と不正な文字の符号を拒否する

JSON を受理する入口は、同じ object の同じ項目名（escape を戻した後に同じになるものを含む）、先頭の BOM、不正な UTF-8、孤立した surrogate を、先勝ちや置換で通さずに拒否する。
生成した codec がこれを満たすなら、利用側に追加の作業は要らない。生成器を使わない入口では、採用したパーサーの既定の挙動を確かめて設定する。

- 実現する: [parse-at-boundary](../../principles/modeling/parse-at-boundary.md)
- 判定: JSON の受理が、重複した項目名を先勝ちか後勝ちで通すか、BOM、不正な UTF-8、孤立した surrogate を置換して通している。

## 応答の cache の扱いは HTTP の cache の指示で示し、共有の cache を状態の置き場にしない

cache してよい応答には、RFC 9111 の指示（Cache-Control、ETag など）で許す古さと再検証を示し、利用者ごとの応答は共有の cache に入れない。
CDN と edge の cache は応答の写しの置き場であり、失っても正本から作り直せる値だけを置く。

- 実現する: [bounded-staleness](../../concerns/caching/bounded-staleness.md)
- 前提: 共有の cache（CDN、edge、プロキシ）を経由する応答。
- 判定:
  - 利用者ごとの応答が、`private` も `no-store` も無いまま共有の cache を通る。
  - CDN か edge の cache が消えると、正本から取り戻せない値がある。

## 通信は往復を既定とし、HTTP の server push が要るときは SSE か WebSocket を使う

request と response の往復を既定とし、状態の変化はクライアントの再取得で反映する。
server からクライアントへの配信（HTTP の server push）が要件にある場合（通知、進行の表示、共同編集など）は、片方向は SSE、双方向は WebSocket を既定の手段とする。
配信するメッセージも canonical に定め、binding に配信の経路と encoding を定める。

- 実現する: [simplicity-by-default](../../principles/construction/simplicity-by-default.md)
- 判定:
  - 配信の要件が無いのに、WebSocket か SSE の常時接続がある。
  - 配信するメッセージの形が canonical に無く、送り手のコードにだけある。
