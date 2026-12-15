# リリースの順序

リリースは、受入を確かめた成果物を、戻せる状態を保ってデプロイ先へ反映するか、配布する。
配布形態ごとに何を備えるかと、反映と戻しのやり方は [deploy](../structure/deploy/layout.md) の手段で定める。

## 順序

### 受入の判定を照合する

リリースする Git コミットの受入の判定を、[verification](./verification.md) の条件で照合する。成立した判定を再利用し、リリースの直前に全量の検証を実行し直すことや、ミューテーションの分析の完了を待つことを条件にしない。
利用者に見える振る舞いを変えるリリースは、受入に加えて、変更の効果と悪影響を見る指標を観測できること（[service-level-objectives](../norms/reliability/service-level-objectives.md)）と、変更を利用者と問い合わせ窓口へ知らせる準備を揃えてから出す。
問い合わせ窓口があるシステムでは、窓口へ知らせることとは別に、窓口が変更後の問い合わせに答えられること（変わる操作と結果、既知の制約、戻した場合の案内、答えられない問い合わせを開発へ渡す経路）を確かめる。知らせただけでは、窓口は困った利用者に変更後の答えを返せない。

### 成果物をバージョンとして固定する

成果物をバージョンとして固定する（[supply-chain](../norms/supply-chain/README.md)、[immutable-published-versions](../norms/supply-chain/immutable-published-versions.md)）。依存の一覧から既知の脆弱性を検査する（[known-vulnerabilities](../norms/supply-chain/known-vulnerabilities.md)）。
成果物は Git コミットとは別の候補なので、成果物でしか壊れない義務（同梱した公開のコマンドや資産、組み込んだ設定、実行時の依存）は、作った成果物で確かめる。Git コミットで成立した判定は重ねて確かめない。
デプロイ先へ反映するシステムでは、戻す先のバージョン（[ロールバックかロールフォワードかを決める](#ロールバックかロールフォワードかを決める) で選べるバージョン。ふつうはいま動いているバージョン）の成果物とデプロイの宣言が、戻せる間は消えずに取得できることを、反映の前に確かめる（[incremental-reversible-change](../norms/change/incremental-reversible-change.md)）。

### 署名と出所を作って検証する

前提が成り立つシステムでは、成果物と同じビルドで署名（[supply-chain-assurance](../norms/supply-chain/supply-chain-assurance.md)）と SBOM と来歴（[distributed-artifact-provenance](../norms/supply-chain/distributed-artifact-provenance.md)）を作り、デプロイか更新の前に受け取る側で検証する。

### 計画停止のメンテナンスウィンドウと告知を揃える

スキーマの移行か反映が利用者に見える計画停止を伴うなら、停止を伴う最初の操作（受付の停止、経路の停止、移行の適用）の前に、次を揃える。`計画停止: 許す` のシステムであること、メンテナンスウィンドウ、利用者への事前告知を済ませたこと。合意した可用性があるシステムは、合意の定める告知の期限と経路で告知し、残りの余裕を見てウィンドウを決める（[availability-agreements](../norms/reliability/availability-agreements.md)）。告知の期限に間に合わなければ、ウィンドウを後へずらす。
停止を伴う切り替えの移行では、[migration](./migration.md) で切り替えの方式を選ぶ時点でこのステップを行い、告知の期限に間に合わせる。

### スキーマの移行を適用する

スキーマの移行があれば、[migration](./migration.md) で決めた方式とステップの順で、反映の手順の一部として適用する。

### デプロイ先へ反映する

計画停止を伴う反映は、[計画停止のメンテナンスウィンドウと告知を揃える](#計画停止のメンテナンスウィンドウと告知を揃える) で決めたウィンドウの中で行う。
デプロイ先へ反映し、新しいバージョンの readiness のエンドポイントが処理できることと、デプロイ先でしか壊れない義務（デプロイ先の設定、接続先、権限）が成り立つことをデプロイ先で示してから、要求の振り分けか、止めていた受付の再開を行う（[lifecycle](../norms/lifecycle/README.md)、[liveness-vs-readiness](../norms/lifecycle/liveness-vs-readiness.md)）。配布する成果物は、修正を届ける経路に載せる（[fix-delivery-for-distributed](../norms/supply-chain/fix-delivery-for-distributed.md)）。

### 段階的に公開する

新しい振る舞いを、影響の範囲を段階ごとに広げて公開し、各段階で決めた条件で進めるか戻すかを決める（[delivery](../norms/delivery/README.md)）。実行中に配る設定とデータの変更も同じ段階に載せる（[runtime-config-rollout](../norms/delivery/runtime-config-rollout.md)）。

### ロールバックかロールフォワードかを決める

デプロイの後に不具合を確かめたら、ロールバックかロールフォワードかを [incremental-reversible-change](../norms/change/incremental-reversible-change.md) の基準で決める。
戻す先は、脆弱性を直したバージョンを出した後に記録した最小のバージョンか、それより新しいバージョンから選ぶ（[known-vulnerabilities](../norms/supply-chain/known-vulnerabilities.md#誤りやすい点)）。

## 止める条件

- 受入の証拠が照合できない: デプロイしない。
- 計画停止を伴うのに、`計画停止: 許す` のシステムでないか、メンテナンスウィンドウか事前告知が揃っていない: 停止を伴う最初の操作へ進まない。
- 戻す先のバージョンの成果物かデプロイの宣言を取得できない: 戻せる段階の反映を始めない。
- 問い合わせ窓口があるシステムで、窓口が変更後の問い合わせに答える準備を確かめていない: 利用者に見える振る舞いを変える公開を始めない。
- [署名と出所を作って検証する](#署名と出所を作って検証する) の検証ができない: その成果物をデプロイも配布もしない。
- [known-vulnerabilities](../norms/supply-chain/known-vulnerabilities.md) の判定に当たる脆弱性が見つかった: 先へ進めない。
- readiness のエンドポイントが期限内に処理できると示せない: 振り分けを始めず、[ロールバックかロールフォワードかを決める](#ロールバックかロールフォワードかを決める) へ進む。
- 段階の戻す条件に当たった: 公開を広げず、[ロールバックかロールフォワードかを決める](#ロールバックかロールフォワードかを決める) へ進む。
- 段階の観察時間が終わっても、進める条件の観測数か新旧両方の観測に届かない: 公開を広げず、段階を延ばすか、担当者が判断する（[progressive-exposure](../norms/delivery/progressive-exposure.md)）。
- 公開後の観察時間に、指標を見て戻す判断ができる人がいない: 反映か公開を始めない。
- 依頼かホストの方針が許していない破壊的な操作、公開、不可逆な変更が次のステップに要る: [confirm-irreversible-operations](./rules/confirm-irreversible-operations.md) で止めて確かめる。

## 戻り先

- 受入の証拠の不足: [verification](./verification.md)。
- 成果物の欠陥: [implementation](./implementation.md)。
- 稼働中のデータを移すデプロイ: [migration](./migration.md)。
- デプロイの後に利用者に見える影響が出た: [incident](./incident.md)。

## 範囲外

- 配布するか、どのチャネルで配るかの選択（[deploy](../structure/deploy/layout.md)）。
