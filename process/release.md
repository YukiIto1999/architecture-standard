# 公開と反映

リリース、デプロイ先への反映、成果物の配布と公開に当たる。配布形態ごとに何を備えるかと、反映と戻しのやり方は [deploy](../means/skeleton/deploy/layout.md) の手段にある。
公開した成果物と利用者へ届いた振る舞いは、手元の取り消しでは戻らない。戻す先と、戻すかを決める観測を、反映の前に用意する。

## 実践

### 送る候補の受入の判定を再利用し、成果物でしか壊れない義務だけを成果物で確かめる

リリースする Git コミットの受入の判定を照合し（[checks](./checks.md#受入は一つの候補に一回作業者か-ci-のどちらか一つが判定する)）、成立した判定を再利用する。リリースの直前に全量の検証を実行し直すことや、分析の完了を待つことを条件にしない。
成果物は Git コミットとは別の候補なので、成果物でしか壊れない義務（同梱した公開のコマンドや資産、組み込んだ設定、実行時の依存）は、作った成果物で確かめる。Git コミットで成立した判定は重ねて確かめない。

### 成果物をバージョンとして固定し、署名と出所を同じビルドで作って受け取る側で検証する

成果物をバージョンとして固定し（[immutable-published-versions](../concerns/distribution/immutable-published-versions.md)）、依存の一覧から既知の脆弱性を検査する（[known-vulnerabilities](../principles/dependencies/known-vulnerabilities.md)）。
前提が成り立つシステムでは、成果物と同じビルドで署名（[supply-chain-assurance](../concerns/distribution/supply-chain-assurance.md)）と SBOM と来歴（[distributed-artifact-provenance](../concerns/distribution/distributed-artifact-provenance.md)）を作り、デプロイか更新の前に受け取る側で検証する。配布する成果物は、修正を届ける経路に載せる（[fix-delivery-for-distributed](../concerns/distribution/fix-delivery-for-distributed.md)）。

### 反映の前に、戻す先の成果物とデプロイの宣言を取得できることを確かめる

デプロイ先へ反映するシステムでは、戻す先のバージョン（ふつうはいま動いているバージョン）の成果物とデプロイの宣言が、戻せる間は消えずに取得できることを、反映の前に確かめる（[incremental-reversible-change](../principles/change/incremental-reversible-change.md)）。
戻す先は、脆弱性を直したバージョンを出した後に記録した最小のバージョンか、それより新しいバージョンから選ぶ（[known-vulnerabilities](../principles/dependencies/known-vulnerabilities.md#誤りやすい点)）。それより古いバージョンへ戻すと、直した脆弱性が戻る。

### 計画停止はメンテナンスウィンドウと事前の告知を揃えてから行う

スキーマの移行か反映が利用者に見える計画停止を伴うなら、停止を伴う最初の操作（受付の停止、経路の停止、移行の適用）の前に、`計画停止: 許す` のシステムであること、メンテナンスウィンドウ、利用者への事前の告知を揃える。合意した可用性があるシステムは、合意が定める告知の期限と経路で告知し、残りの余裕を見てウィンドウを決める（[availability-agreements](../concerns/service-levels/availability-agreements.md)）。告知の期限に間に合わなければ、ウィンドウを後へずらす。
停止を伴う切り替えの移行では、切り替えの方式を選ぶ時点で揃える（[data-and-contracts](./data-and-contracts.md)）。スキーマの移行は、そこで決めた方式と順序で、反映の手順の一部として適用する。

### 振り分けの前に、readiness とデプロイ先でしか壊れない義務をデプロイ先で示す

反映した新しいバージョンの readiness のエンドポイントが処理できることと、デプロイ先でしか壊れない義務（デプロイ先の設定、接続先、権限）が成り立つことをデプロイ先で示してから、要求の振り分けか、止めていた受付の再開を行う（[liveness-vs-readiness](../concerns/lifecycle/liveness-vs-readiness.md)）。

### 新しい振る舞いは段階ごとに広げ、段階ごとに決めた条件で進めるか戻すかを決める

新しい振る舞いを、影響の範囲を段階ごとに広げて公開し、各段階で決めた条件で進めるか戻すかを決める（[progressive-exposure](../principles/change/progressive-exposure.md)）。実行中に配る設定とデータの変更も同じ段階に載せる（[runtime-config-rollout](../principles/change/runtime-config-rollout.md)）。
反映の後に不具合を確かめたら、ロールバックかロールフォワードかを [incremental-reversible-change](../principles/change/incremental-reversible-change.md) の基準で決める。

### 利用者に見える振る舞いを変える公開は、指標、利用者への知らせ、窓口の準備を揃えてから行う

利用者に見える振る舞いを変えるリリースは、受入に加えて、変更の効果と悪影響を見る指標を観測できること（[service-level-objectives](../concerns/service-levels/service-level-objectives.md)）と、変更を利用者と問い合わせ窓口へ知らせる準備を揃えてから出す。
問い合わせ窓口があるシステムでは、窓口へ知らせることとは別に、窓口が変更後の問い合わせに答えられること（変わる操作と結果、既知の制約、戻した場合の案内、答えられない問い合わせを開発へ渡す経路）を確かめる。知らせただけでは、窓口は困った利用者に変更後の答えを返せない。
公開した後の観察の時間には、指標を見て戻す判断ができる人を置く。

## 止める条件

- 受入の判定を、リリースする内容と照合できない: デプロイしない。
- 戻す先のバージョンの成果物かデプロイの宣言を取得できない: 戻せる段階の反映を始めない。
- 署名と出所の検証ができないか、[known-vulnerabilities](../principles/dependencies/known-vulnerabilities.md) の判定に当たる脆弱性が見つかった: その成果物をデプロイも配布もしない。
- 計画停止を伴うのに、`計画停止: 許す` のシステムでないか、メンテナンスウィンドウか事前の告知が揃っていない: 停止を伴う最初の操作へ進まない。
- readiness のエンドポイントが期限内に処理できると示せないか、段階の戻す条件に当たった: 公開を広げず、ロールバックかロールフォワードかを決める。
- 段階の観察の時間が終わっても、進める条件の観測数か新旧両方の観測に届かない: 公開を広げず、段階を延ばすか、担当者が判断する。
- 窓口が変更後の問い合わせに答える準備を確かめていないか、観察の時間に戻す判断ができる人がいない: 利用者に見える振る舞いを変える公開を始めない。
- 反映の後に利用者に見える影響が出た: [incident](./incident.md) の実践に移る。
