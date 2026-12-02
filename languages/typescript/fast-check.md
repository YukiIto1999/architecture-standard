# fast-check

## 用途

入出力の不変量と状態の遷移を、生成した多くの入力で検査する property-based testing。

## 採用

fast-check を、[vitest](./vitest.md) のテストの中で使う。状態の遷移は、操作の列を生成して実装と独立したモデルと比べる stateful な形で書く。

## 判断基準

失敗した入力を最小化し、seed とパスで再現でき、操作の列を生成する stateful な検査を書けること。

## 撤回の契機

保守の停止。
