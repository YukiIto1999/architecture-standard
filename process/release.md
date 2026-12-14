# リリースの順序

リリースは、受入を確かめた成果物を、戻せる状態を保って配備先へ反映するか、主体の外へ配る。
配布形態ごとに何を備えるかと、反映と戻しのやり方は [deploy](../structure/deploy/layout.md) の手段が持つ。

## 順序

### 受入の判定を照合する

リリースする Git のコミットの受入の判定を、[verification](./verification.md) の条件で照合する。成立した判定を再利用し、リリースの直前に全量の検証を走らせ直すことや、mutation の分析の完了を待つことを条件にしない。
利用者に見える振る舞いを変えるリリースは、受入に加えて、変更の効果と害を見る指標が観測に出ること（[service-level-objectives](../norms/reliability/service-level-objectives.md)）と、変わることを利用者と問い合わせの窓口へ知らせる準備を揃えてから出す。
問い合わせの窓口を持つ系では、窓口へ知らせることと別に、窓口が変更の後の問い合わせに答えられること（変わる操作と結果、既知の制約、戻した場合の案内、答えられない問い合わせを開発へ渡す経路）を確かめる。知らせただけの窓口は、困った利用者に変更の後の答えを返せない。

### 成果物を版として固定する

成果物を版として固定する（[supply-chain](../norms/supply-chain/README.md)、[immutable-published-versions](../norms/supply-chain/immutable-published-versions.md)）。依存の一覧から既知の脆弱性を検査する（[known-vulnerabilities](../norms/supply-chain/known-vulnerabilities.md)）。
成果物は Git のコミットと別の候補なので、成果物でしか壊れない義務（同梱した公開のコマンドや資産、組み込んだ設定、実行時の依存）は、作った成果物で確かめる。Git のコミットで成立した判定は重ねない。
配備先へ反映する系では、戻す先の版（[戻すか前進の修正かを決める](#戻すか前進の修正かを決める) で選べる版。ふつうはいま動いている版）の成果物と配備の宣言が、戻せる間は消えずに取得できることを、反映の前に確かめる（[incremental-reversible-change](../norms/change/incremental-reversible-change.md)）。

### 署名と出所を作って検証する

前提が成り立つ系では、成果物と同じビルドで署名（[supply-chain-assurance](../norms/supply-chain/supply-chain-assurance.md)）と SBOM と provenance（[distributed-artifact-provenance](../norms/supply-chain/distributed-artifact-provenance.md)）を作り、配備か更新の前に受け取る側で検証する。

### 計画した停止の窓と告知を揃える

スキーマの移行か反映が利用者に見える計画した停止を伴うなら、停止を伴う最初の操作（受付の停止、経路の停止、移行の適用）の前に、次を揃える。`停止: 計画した停止を許す` 系であること、停止の窓、利用者への前もった告知を済ませたこと。合意した可用性がある系は、合意の定める告知の期限と経路で告知し、残りの幅を見て窓を決める（[availability-agreements](../norms/reliability/availability-agreements.md)）。告知の期限に間に合わなければ、窓を後へずらす。
停止切替の移行では、[migration](./migration.md) の切り替えの方式を選ぶ時点でこの段を行い、告知の期限に間に合わせる。

### スキーマの移行を適用する

スキーマの移行があれば、[migration](./migration.md) で決めた方式と段の順で、反映の手順の一部として適用する。

### 配備先へ反映する

計画した停止を伴う反映は、[計画した停止の窓と告知を揃える](#計画した停止の窓と告知を揃える) で決めた窓の中で行う。
配備先へ反映し、新しい版の準備の面が処理できることと、配備先でしか壊れない義務（配備先の設定、接続先、権限）が成り立つことを配備先で示してから、要求の振り分けか、止めていた受付の再開を行う（[lifecycle](../norms/lifecycle/README.md)、[liveness-vs-readiness](../norms/lifecycle/liveness-vs-readiness.md)）。主体の外へ配る成果物は、修正を届ける経路に載せる（[fix-delivery-for-distributed](../norms/supply-chain/fix-delivery-for-distributed.md)）。

### 段階的に公開する

新しい振る舞いを、影響の範囲を段ごとに広げて公開し、各段で決めた条件で進めるか戻すかを決める（[delivery](../norms/delivery/README.md)）。実行中に配る設定とデータの変更も同じ段に載せる（[runtime-config-rollout](../norms/delivery/runtime-config-rollout.md)）。

### 戻すか前進の修正かを決める

配備の後に不具合を確かめたら、戻すか前進の修正かを [incremental-reversible-change](../norms/change/incremental-reversible-change.md) の基準で決める。
戻す先は、脆弱性を直した版を出した後に記録した最小の版か、それより新しい版から選ぶ（[known-vulnerabilities](../norms/supply-chain/known-vulnerabilities.md#誤りやすい点)）。

## 止める条件

- 受入の証拠が照合できない: 配備しない。
- 計画した停止を伴うのに、`停止: 計画した停止を許す` 系でないか、窓か前もった告知が揃っていない: 停止を伴う最初の操作へ進まない。
- 戻す先の版の成果物か配備の宣言を取得できない: 戻せる段の反映を始めない。
- 問い合わせの窓口を持つ系で、窓口が変更の後の問い合わせに答える準備を確かめていない: 利用者に見える振る舞いを変える公開を始めない。
- [署名と出所を作って検証する](#署名と出所を作って検証する) の検証ができない: その成果物を配備も配布もしない。
- [known-vulnerabilities](../norms/supply-chain/known-vulnerabilities.md) の判定に当たる脆弱性が見つかった: 先へ進めない。
- 準備の面が期限内に処理できると示さない: 振り分けを始めず、[戻すか前進の修正かを決める](#戻すか前進の修正かを決める) へ進む。
- 段の戻す条件に当たった: 公開を広げず、[戻すか前進の修正かを決める](#戻すか前進の修正かを決める) へ進む。
- 段の観察の時間が終わっても、進める条件の観測の数か新旧の両方の観測に届かない: 公開を広げず、段を延ばすか担当者が判断する（[progressive-exposure](../norms/delivery/progressive-exposure.md)）。
- 公開の後の観察の時間に、指標を見て戻す判断ができる人がいない: 反映か公開を始めない。
- 依頼か host の方針が許していない破壊的な操作、公開、不可逆な変更が次の段に要る: [confirm-irreversible-operations](./rules/confirm-irreversible-operations.md) で止めて確かめる。

## 戻り先

- 受入の証拠の不足: [verification](./verification.md)。
- 成果物の欠陥: [implementation](./implementation.md)。
- 稼働中のデータを移す配備: [migration](./migration.md)。
- 配備の後に利用者に見える影響が出た: [incident](./incident.md)。

## 範囲外

- 配布するか、どの channel で配るかの選択（[deploy](../structure/deploy/layout.md)）。
