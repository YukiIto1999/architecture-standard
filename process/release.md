# リリースの順序

リリースは、受入を確かめた成果物を、戻せる状態を保って配備先へ反映するか、主体の外へ配る。
配布形態ごとに何を備えるかと、反映と戻しのやり方は [deploy](../structure/deploy/layout.md) の手段が持つ。

## 順序

1. リリースする Git のコミットの受入の判定を、[verification](./verification.md) の条件で照合する。成立した判定を再利用し、リリースの直前に全量の検証を走らせ直すことや、mutation の分析の完了を待つことを条件にしない。
2. 成果物を版として固定する（[immutable-published-versions](../norms/supply-chain/immutable-published-versions.md)）。依存の一覧から既知の脆弱性を検査する（[known-vulnerabilities](../norms/supply-chain/known-vulnerabilities.md)）。
   成果物は Git のコミットと別の候補なので、成果物でしか壊れない義務（同梱した公開のコマンドや資産、組み込んだ設定、実行時の依存）は、作った成果物で確かめる。Git のコミットで成立した判定は重ねない。
3. 前提が成り立つ系では、成果物と同じビルドで署名（[supply-chain-assurance](../norms/supply-chain/supply-chain-assurance.md)）と SBOM と provenance（[distributed-artifact-provenance](../norms/supply-chain/distributed-artifact-provenance.md)）を作り、配備か更新の前に受け取る側で検証する。
4. スキーマの移行があれば、[migration](./migration.md) で決めた方式と段の順で、反映の手順の一部として適用する。
5. 配備先へ反映し、新しい版の準備の面が処理できることと、配備先でしか壊れない義務（配備先の設定、接続先、権限）が成り立つことを配備先で示してから、要求の振り分けか、止めていた受付の再開を行う（[liveness-vs-readiness](../norms/lifecycle/liveness-vs-readiness.md)）。主体の外へ配る成果物は、修正を届ける経路に載せる（[fix-delivery-for-distributed](../norms/supply-chain/fix-delivery-for-distributed.md)）。
6. 配備の後に不具合を確かめたら、戻すか前進の修正かを [incremental-reversible-change](../norms/change/incremental-reversible-change.md) の基準で決める。

## 止める条件

- 受入の証拠が照合できない: 配備しない。
- 段 3 の検証ができない: その成果物を配備も配布もしない。
- [known-vulnerabilities](../norms/supply-chain/known-vulnerabilities.md) の判定に当たる脆弱性が見つかった: 先へ進めない。
- 準備の面が期限内に処理できると示さない: 振り分けを始めず、段 6 へ進む。
- 依頼か host の方針が許していない破壊的な操作、公開、不可逆な変更が次の段に要る: [confirm-irreversible-operations](./rules/confirm-irreversible-operations.md) で止めて確かめる。

## 戻り先

- 受入の証拠の不足: [verification](./verification.md)。
- 成果物の欠陥: [implementation](./implementation.md)。
- 稼働中のデータを移す配備: [migration](./migration.md)。

## 範囲外

- 配布するか、どの channel で配るかの選択（[deploy](../structure/deploy/layout.md)）。
