# http 層

http は、canonical を HTTP の wire へ束ねる binding である。
プロセスをまたぐ HTTP の通信があるときに置き、canonical を参照して媒体への対応だけを持つ。
提供側の公開と handler の接続は [surfaces/server](../surfaces/server/layout.md) が、生成と利用は [generated](./generated.md) が持つ。

## 操作のすべての結果を、status、media type、判別子で一意に識別できる応答へ写す

http は、canonical の操作とすべての結果を、パス、method、status、media type、body の有無と encoding へ写す。
同じ status と media type に複数の結果を写す場合は、明示した判別子などで一意に識別できる対応を定める。
すべての応答を具体の status コードで宣言し、成功を 2xx、失敗を 4xx と 5xx に限る。status を持たない既定の応答は宣言しない。

- 実現する: [unambiguous-values](../../norms/contracts/unambiguous-values.md)
- 判定:
  - 二つの結果が同じ status、media type、body の形に写り、受け手が区別できない。
  - status を持たない既定の応答が宣言されているか、失敗が 2xx で返る。

## 操作は資源のパスと標準の method で表し、method の安全と冪等の意味を効果と一致させる

操作は、名詞で名付けた資源のパスと、効果に合う標準の method で表す。読み取りは GET、全体の置き換えは PUT、削除は DELETE、部分の更新は PATCH、資源の作成と上の型に当たらない操作は POST にする。送信、承認、取消は、対象の資源の下の操作か、操作を表す資源への POST にする。
本文で条件を渡す読み取りは、採用した生成器と経路上の仲介が扱えるなら QUERY にし、扱えずに POST にするなら、繰り返してよいことの記述を canonical のその操作に置く。
提供しない method は 405 で拒み、Allow ヘッダーで提供する method を返す。
パスの階層にリソースの親子関係を深く刻まない。

- 実現する: [declared-operation-semantics](../../norms/apis/declared-operation-semantics.md)、[names-reveal-effects](../../norms/naming/names-reveal-effects.md)
- 判定:
  - GET か HEAD の操作が状態を変える。
  - PUT か DELETE の操作が、同じ要求の繰り返しで効果を重ねる（例: 同じ PUT の再送で履歴の行か通知が二度できる）。応答だけが違うこと（一度目の DELETE が 204、二度目が 404）は、効果が一度なら当たらない。
  - パスが動詞で操作を表し、資源と method で表せる操作まで POST に寄せている。
  - 405 の応答に Allow ヘッダーが無い。

## 操作の入力は body を既定にし、GET の結果を変える読み取りの条件は query に置く

ヘッダーには、認証や追跡のような横断の関心と、Content-Type のような標準の表現と protocol の metadata を置き、操作の入力を置かない。
GET は body を持たないので、集合を読む GET では、結果を変える読み取りの条件（絞り込み、並び、頁、総数の要否、絞り込み条件の評価に要る文脈など）を query に置く。body で条件を渡す操作（POST の preview など）では、総数の要否と評価の文脈も同じ body に置く。
secret と個人情報は、ログや履歴に残る URL と query に置かない。
query のキーの省略は canonical の未指定に写し、空文字の値や文字列の `null` と同一視しない。

- 実現する: [parse-at-boundary](../../norms/types/parse-at-boundary.md)、[sealed-secret-type](../../norms/secrets/sealed-secret-type.md)、[minimize-personal-data](../../norms/privacy/minimize-personal-data.md)
- 判定:
  - 集合を読む操作が、URL の長さのような制約も無いのに、読み取りの条件を受けるためだけに GET でなく POST になっている。
  - 空文字の query が、未指定か null として扱われている。
  - URL か query に、token や secret か、本人を特定できる項目が載る。

## 構造化データは JSON、ファイル本体はそのファイル形式の media type で表す

画像、原本の upload と download、既存のファイル形式の export は、media type と本文の形式を binding に宣言する。
ファイル本体を JSON に包むためだけの base64 化はしない。
binary と付随する属性（ファイル名、種別、説明など）を同じ要求で受ける場合は multipart/form-data に束ね、part ごとの形式と canonical の値への対応を binding に定める。属性を、本文が binary であることだけを理由に query や独自のヘッダーへ移さない。
binary を返す操作の付随属性は、標準のヘッダー（Content-Type、Content-Disposition、Content-Length）で返す。
構造化データの media type は、`application/json` か、登録済みの型（失敗の `application/problem+json` など）を使う。独自の media type（`application/vnd.<組織>.<名前>+json`）は、同じ URI で複数の表現を出し分け、利用側が media type を見て解釈を分岐させるときに限って足す。資源ごとの名付けや版の区別のためには足さない。版はパスで分ける。

- 実現する: [logical-physical-separation](../../norms/contracts/logical-physical-separation.md)、[simplicity-by-default](../../norms/scope/simplicity-by-default.md)
- 判定:
  - ファイル本体が、base64 の文字列として JSON の中に入っている。
  - binary の付随属性が、独自のヘッダーか query で渡されている。
  - 独自の media type があり、同じ URI でほかの表現を出し分けておらず、利用側がその型で解釈を分岐しない（資源の名前か版の言い換えになっている）。

## エラーは problem+json で返し、内部の詳細を写さない

エラーの表現は RFC 9457 の problem+json に束ね、内部のエラーの型をそのまま直列化しない。
canonical の失敗の分類ごとに一つの `type` の URI を割り当て、`title` は分類ごとに固定する。発生に固有の値は、分類ごとに定めた拡張の項目で返す。
status は利用側の次の行動に合わせる。本文の media type を扱えなければ 415、本文を宣言した media type として解析できない（JSON の構文の誤り、壊れた multipart の区切り）なら 400、解析できたが canonical の値への変換で拒む（項目の欠落と型の違い、範囲外の値、項目の間の条件の破れ）なら 422 とする。query とヘッダーの値の誤りは、本文が無ければ 400 にする。一つの公開面の中で、この二段を同じ status に混ぜない。
本文が契約の上限を超えれば 413、状態との衝突は 409、版の食い違いは 412、条件の欠落は 428、要求の多すぎは 429、一時的に受けられないときは 503 とし、429 と 503 で待つ時間が分かれば Retry-After で返す。
入力の誤りは、拡張の項目 `errors` に、要求の中の位置（本文は JSON Pointer、query とヘッダーはその名前）と誤りの種類の組を、検証できたすべてについて並べる。
想定しない失敗は 500 と一つの汎用の `type` で返し、サーバー側の記録を引く相関の識別子だけを拡張の項目に載せる。

- 実現する: [public-error-shape](../../norms/apis/public-error-shape.md)、[actionable-errors](../../norms/apis/actionable-errors.md)
- 判定:
  - 失敗の応答の media type が `application/problem+json` でない。
  - problem の `detail` か拡張の項目に、例外の型名、スタックトレース、SQL が入る。
  - 違う分類の失敗が同じ `type` で返るか、同じ分類の `title` が発生ごとに変わる。
  - 入力の誤りの応答に、誤りの位置が無いか、最初の一つしか無い。
  - 解析できない本文が 422 で返るか、構文の誤りと値の検証の失敗が、同じ公開面の操作ごとに 400 と 422 へばらばらに写っている。

## 認証の失敗は 401、許されない操作は 403、読めない対象は 404 で返す

資格情報が無いか検証に失敗した要求は 401 で返し、`WWW-Authenticate` で認証の方式を示す。認証した主体に操作が許されない要求は 403 で返す。
主体が読むことを許されていない対象への要求は、操作によらず、存在しない対象と同じ 404 と同じ problem の `type` で返す。403 は、主体が対象を読めるがその操作を許されない場合に限る。
認証の入口（login、登録、再設定の開始）は、識別子が登録済みかどうかによらず、同じ status と本文を返す。

- 実現する: [opaque-denial](../../norms/authorization/opaque-denial.md)
- 判定:
  - 読めない対象への要求が 403 で返り、存在しない対象の 404 と区別できる。
  - 認証の失敗が 403 で返るか、認可の拒否が 401 で返る。
  - 認証の入口の応答の status か本文が、識別子が登録済みかどうかで異なる。

## ヘッダーは標準のものを先に使い、独自のヘッダーは接頭辞なしの構造化した値にする

標準のヘッダーで表せる情報は標準のヘッダーで返し、独自のヘッダーを足さない。
独自のヘッダーが要るときは、`X-` の接頭辞を付けずに名付け、値を RFC 9651 の構造化した値で定める。
status とヘッダーで伝わる情報（成否、status、media type）を、全応答に共通の封筒の本文に重ねない。応答の本文は canonical の結果の値だけにする。

- 実現する: [consistent-patterns](../../norms/code/consistent-patterns.md)、[simplicity-by-default](../../norms/scope/simplicity-by-default.md)
- 判定:
  - 新しく足した独自のヘッダーの名前が `X-` で始まるか、値の文法が定められていない。
  - 応答の本文が、成否や status を重ねて持つ共通の封筒で包まれている。

## 同時の更新の衝突は、ETag と条件付きの要求で見分ける

版の比較で衝突を検出する操作は、取得の応答で資源の版を強い ETag（`W/` の付かないもの）で返し、更新と削除で If-Match に読んだ版を受けて、強い比較で照らす。版が違えば 412 で拒む。
If-Match は強い比較で評価するので、弱い ETag は同じ文字列でも一致しない（RFC 9110 §13.1.1）。cache の再検証のために弱い ETag を返す資源でも、版の比較に使う ETag は強いものにする。
`If-Match: *` は現在の表現があることだけを確かめ、版を比べない。版の比較を求める操作では、`*` を版の代わりに受けない。
条件を必須にする操作は、If-Match の無い要求を 428 で拒む。版を本文の独自の項目で受けない。比較と書き込みを一つの条件付きの更新にすることは、実現する規範が持つ。

- 実現する: [single-write-path](../../norms/consistency/single-write-path.md)
- 前提: 版の比較で同時の更新を検出する操作。
- 判定:
  - 版の比較を、標準の条件付きの要求でなく、本文の独自の項目で行っている。
  - 条件を必須にした操作が、If-Match の無い要求を受け入れる。
  - 版の比較に使う ETag が弱い（`W/` が付く）か、If-Match を弱い比較で照らしている。
  - 版の比較を求める操作が、`If-Match: *` の要求を版の一致として通す。

## 破壊的な版はパスの先頭の大きな版で分け、止める経路は廃止のヘッダーで知らせる

破壊的な変化で分けた版は、パスの先頭に大きな版の番号だけを置いて表す。常に最新の版を指す別名の経路を作らない。利用側が知らずに次の版へ移される。
旧い版の経路は、撤去の条件を決めた期限つきのものとして置く（[canonical](./canonical.md#版は期限つきで扱いurl-のパスに刻む恒久的な互換層を作らない)）。
止める予定の版か経路の応答には、Deprecation と Sunset のヘッダーと、移行の説明への link を付ける。

- 実現する: [compatibility-only-for-real-consumers](../../norms/compatibility/compatibility-only-for-real-consumers.md)、[announced-retirement](../../norms/compatibility/announced-retirement.md)
- 前提: `外の利用側: いる` 契約の版を分けるか、経路を止める。
- 判定:
  - 常に最新の版を指す別名の経路がある。
  - 止める日を告げた経路の応答に、Deprecation か Sunset のヘッダーが無い。

## JSON の受理は、重複した項目名と不正な文字の符号を拒否する

JSON を受理する入口は、同じ object の同じ項目名（escape を戻した後に同じになるものを含む）、先頭の BOM、不正な UTF-8、孤立した surrogate を、先勝ちや置換で通さずに拒否する。
生成した codec がこれを満たすなら、利用側に追加の作業は要らない。生成器を使わない入口では、採用したパーサーの既定の挙動を確かめて設定する。

- 実現する: [parse-at-boundary](../../norms/types/parse-at-boundary.md)
- 判定: JSON の受理が、重複した項目名を先勝ちか後勝ちで通すか、BOM、不正な UTF-8、孤立した surrogate を置換して通している。

## 応答の cache の扱いは HTTP の cache の指示で示し、共有の cache を状態の置き場にしない

cache してよい応答には、RFC 9111 の指示（Cache-Control、ETag など）で許す古さと再検証を示し、利用者ごとの応答は共有の cache が保存できない形（引数の無い `private` か `no-store`）にする。
共有の cache が応答を保存できるかは、RFC 9111 §3 の条件のうち応答で決まるもので判断する。`no-store` が無く、`private` が無いか対象のヘッダーを挙げた形で（`private="Set-Cookie"` は挙げたヘッダーだけを保存させず、応答の残りは保存させる）、`Authorization` を付けた要求への応答なら `public`、`s-maxage`、`must-revalidate` のどれかを持ち、さらに `public`、`Expires`、`max-age`、`s-maxage`、保存を許す拡張の指示、推定で cache してよい状態コード（RFC 9110 §15.1 の 200、203、204、206、300、301、308、404、405、410、414、501）のどれかを持つ応答は、保存できる。
cache の鍵は既定で method と URI だけである。同じ URI の応答を要求のヘッダー（Accept-Language、Accept など）で選び分けるなら、選択に使ったヘッダーを Vary に挙げるか、その応答を共有の cache が保存できない形にする。Vary に挙げたヘッダーが元の要求と一致しない限り、cache は保存した応答を再検証なしに使わない（RFC 9111 §4.1）。
鮮度の指示（max-age か Expires）の無い応答でも、推定で cache してよい状態コードか `public` を持てば、cache は Last-Modified などから鮮度を推定して再利用してよい（RFC 9111 §4.2.2）。鮮度を書かないことを cache させない指定として扱わず、再利用させない応答には `no-store` か `no-cache` を明示する。
CDN と edge の cache は応答の写しの置き場であり、失っても正本から作り直せる値だけを置く。

- 実現する: [bounded-staleness](../../norms/caching/bounded-staleness.md)
- 前提: 共有の cache（CDN、edge、プロキシ）を経由する応答。
- 判定:
  - 利用者ごとの応答が、共有の cache が保存できる形（対象のヘッダーを挙げた `private` だけを持つものを含む）のまま共有の cache を通る。
  - 要求のヘッダーで表現を選び分ける応答が、共有の cache が保存できる形なのに、選択に使ったヘッダーを Vary に持たない。
  - 古い値を返してはならない応答が、推定で cache してよい状態コードか `public` を持つのに、鮮度の指示も `no-store` も `no-cache` も持たない。
  - CDN か edge の cache が消えると、正本から取り戻せない値がある。

## 通信は往復を既定とし、HTTP の server push が要るときは SSE か WebSocket を使う

request と response の往復を既定とし、状態の変化はクライアントの再取得で反映する。
定期の再取得の間隔は、利用者が許せる反映の遅れから決める。その遅れが短く、間隔を縮めると要求の数が変化の数より大きく増える（取得の多くが空振りになる）なら、次の配信を考える。
server からクライアントへの配信（HTTP の server push）が要件にある場合（通知、進行の表示、共同編集など）は、片方向は SSE、双方向は WebSocket を既定の手段とする。
経路の上の仲介（proxy、gateway）が応答を最後まで溜めてから渡すか、接続を保つ時間を短く切る構成で SSE が届かないなら、変化があるか待ちの上限まで応答を保留する長い待ちの取得（long polling）を使う。待ちの上限は経路が接続を切る時間より短くし、応答を受けたら次の要求を出す。保留する要求の数だけ接続と要求の資源を持つことを容量に含める。
配信するメッセージも canonical に定め、binding に配信の経路と encoding を定める。
接続が切れた後に取りこぼしを送り直す配信では、SSE のイベントに id を付け、再接続の Last-Event-ID から続きを送る。送り直せる範囲と、範囲を超えたときに利用側が全体を取り直す合図を binding に定める。

- 実現する: [simplicity-by-default](../../norms/scope/simplicity-by-default.md)
- 判定:
  - 配信の要件が無いのに、WebSocket か SSE の常時接続がある。
  - 定期の再取得の間隔が許せる遅れから決まっておらず、取得の大半が空振りの短い間隔で回っている。
  - 長い待ちの取得の待ちの上限が、経路の仲介が接続を切る時間より長い。
  - 配信するメッセージの形が canonical に無く、送り手のコードにだけある。
