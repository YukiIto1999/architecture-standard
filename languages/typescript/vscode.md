# VSCode

## 用途

extension の surface を動かす IDE の host。

## 採用

VSCode。adapter が extension の host port を VSCode の API で実装し、UI は webview で viewer を載せて ui port を注入する。IDE の extension を配るプロジェクトに効く。webview と secret の手段は [publication](./publication.md) にある。

## 判断基準

host の能力を port の adapter で満たせ、webview で viewer を載せられること。

## 撤回の契機

拡張 API と配布の市場の変化。
