# untrusted-input

untrusted-input が守るのは、信頼境界の外から来る入力と要求が、システムに意図しない動作（命令としての実行、内部の宛先への要求、計算リソースの使い尽くし、別の主体や別の名前との取り違え）をさせないことである。入力の形、宛先、量、見た目は送り手が選べるので、受け手が信じてよいのは、自分で決めた範囲に限って確かめた部分だけである。これが壊れると、一つの入力から、データの改ざんや漏えい、他の利用者の権限での操作、サービスの停止が起きる。
最適化するのは、確かめる場所を境界とインタープリターの手前に集め、正当な利用者の手間と、確かめる処理の保守を増やさないことである。

- 対象: 信頼境界の外から来る入力と要求の受け方と扱い方（入力を検証済みの型へ変換することは types、主体の確認は authentication、許可の判定と既定の拒否は authorization、共有する容量の主体ごとの配分は resilience、守る資産と想定する攻撃者と公開するエントリポイントは threats）
- 前提: 常に

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 外部から形を制御できる入力を処理するとき、最悪の場合の計算量とメモリ量をどう抑えるか。 | [外部から形を制御できる入力の処理は、最悪の場合の計算量とメモリ量に上限を置く](./bounded-input-cost.md) | 必須 | 常に |
| ブラウザ上の別のオリジンのページに、どのオリジンまで応答の読み取りを許可するか。 | [他のオリジンに応答の読み取りを許可するのは、列挙したオリジンだけにする](./cross-origin-sharing.md) | 必須 | 常に |
| 認可以外のセキュリティ検査が合否を出せないとき、要求とそれまでの変更をどう扱うか。 | [セキュリティ検査が結論を出せないときは拒否し、途中までの処理を元に戻す](./fail-closed-security-checks.md) | 必須 | `アクセス元: 組織内ネットワーク / インターネット` か `呼び出し元: 別プロセスか別マシン` |
| 外部の入力が宛先を決める外向きの要求を、どの宛先まで送るか。 | [外部の入力が宛先を決める外向きの要求は、名前解決後の宛先で内部と予約済みの範囲を拒否する](./outbound-request-destinations.md) | 必須 | 常に |
| 要求から受け取ったリダイレクト先を、どこまで受け付けるか。 | [要求から受け取るリダイレクト先は、同じオリジンの相対パスか許可リストの URL に限る](./redirect-destinations.md) | 必須 | `アクセス元: 組織内ネットワーク / インターネット` |
| 信頼境界の外から来た値を、インタープリターへどんな形で渡すか。 | [外部由来の値は命令と分けてインタープリターへ渡す](./structured-interpreter-input.md) | 必須 | 常に |
| 信頼境界の外から受け取るファイルを、どう判定し、どこにどんな名前で保存し、どこから配信するか。 | [外から受け取るファイルは、中身で種類を判定し、システムが決めた名前で保存し、システムの UI と別のオリジンから配信する](./untrusted-file-intake.md) | 必須 | 常に |
| 公開のサイトや API からの自動的な大量取得を、何で抑えるか。 | [公開エンドポイントからの自動的な大量取得は、取得できる量と範囲を制限して抑え、意思表示を防御とみなさない](./automated-access-defense.md) | 既定 | `アクセス元: インターネット` |
| ページで実行するスクリプトを、どの出所のものに限り、その限定を何で強制するか。 | [ページで実行するスクリプトの出所を限定し、ブラウザに宣言で強制させる](./page-script-sources.md) | 既定 | `アクセス元: 組織内ネットワーク / インターネット` |
| 利用者が付けて他の利用者に見せる名前の一意性を、何の一致で判定し、どんな文字を許すか。 | [利用者が付けて他の利用者に見せる名前では、見た目で取り違える名前を登録させない](./visible-identifier-spoofing.md) | 既定 | `利用者: 不特定多数` |

### 手段

- [cross-origin-sharing](./cross-origin-sharing.md)
  - [他のオリジンへの読み取りの許可は、列挙したオリジンと照合した値だけを Access-Control-Allow-Origin で返す](../../means/http.md#他のオリジンへの読み取りの許可は列挙したオリジンと照合した値だけを-access-control-allow-origin-で返す)（means/http.md）
- [structured-interpreter-input](./structured-interpreter-input.md)
  - [SQL の値を Dapper のパラメーターで渡す](../../means/csharp/connection.md#sql-の値を-dapper-のパラメーターで渡す)（means/csharp/connection.md）
  - [SQL の値を SQLx のバインドのパラメーターで渡す](../../means/rust/connection.md#sql-の値を-sqlx-のバインドのパラメーターで渡す)（means/rust/connection.md）
- [untrusted-file-intake](./untrusted-file-intake.md)
  - [受け取ったファイルは、受け付けた種類の Content-Type と nosniff で配信し、同じオリジンではダウンロードにする](../../means/http.md#受け取ったファイルは受け付けた種類の-content-type-と-nosniff-で配信し同じオリジンではダウンロードにする)（means/http.md）
- [page-script-sources](./page-script-sources.md)
  - [他のオリジンから読み込む第三者のスクリプトは、バージョンを固定した URL と integrity 属性で読み込む](../../means/html.md#他のオリジンから読み込む第三者のスクリプトはバージョンを固定した-url-と-integrity-属性で読み込む)（means/html.md）
  - [スクリプトの出所は Content-Security-Policy で宣言し、生の HTML の差し込みは Trusted Types で強制する](../../means/http.md#スクリプトの出所は-content-security-policy-で宣言し生の-html-の差し込みは-trusted-types-で強制する)（means/http.md）
- [visible-identifier-spoofing](./visible-identifier-spoofing.md)
  - [他の利用者に見せる名前の一意は、正規化した結果と UTS #39 の skeleton の一致で判定する](../../means/unicode.md#他の利用者に見せる名前の一意は正規化した結果と-uts-39-の-skeleton-の一致で判定する)（means/unicode.md）

<!-- generated:end -->
