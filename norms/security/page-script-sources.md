## ページで動く script の出所を限り、ブラウザに宣言で強制させる

ページで動く script は、系が配る script と、出所と中身を固定した第三者の script に限り、その限定をブラウザに宣言で強制させる（Content Security Policy）。インラインの script と文字列からのコードの評価は許さず、要るインラインの script は nonce か hash で個別に許す。宣言はページを返す全ての応答に要るので、経路ごとでなく、サーバーの入口で一括して付ける。
生の HTML を差し込む API は使う箇所を限り、ブラウザが型で強制できるなら（Trusted Types）強制させる。値の符号化そのものは [structured-interpreter-input](./structured-interpreter-input.md) が持ち、この宣言は符号化の抜けに重ねる層である。
第三者の script（解析、広告、埋め込み、CDN の library）はページの全権限で動き、利用者の入力と資格情報を読める。載せる価値を確かめてから載せ、載せるなら自分の origin から配るか、版を固定して中身の hash（Subresource Integrity）で読み込む。資格情報か個人情報を入力するページには、要らない第三者の script を載せない。

- 強さ: 既定
- 前提: ブラウザで動く画面を `到達範囲: 組織のネットワーク / インターネット` で配る系。
- 引き換え: 宣言の保守と、第三者の script の更新を自分で取り込む手間を払う。宣言が厳しいと、新しい script を足すたびに宣言を直す。
- 判定:
  - script の出所を限る宣言が無いか、`unsafe-inline` か `unsafe-eval` を許している。
  - 第三者の script を、版も hash も固定せずに他の origin から読み込んでいる。
  - 資格情報か個人情報を入力するページに、そのページの機能に要らない第三者の script がある。
