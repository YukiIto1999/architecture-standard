# VSCode

## 用途

extension の surface を動かす、host としての IDE。

## 採用

VSCode。adapter が extension の host port を VSCode の API で実装し、UI は WebView に viewer を載せて ui port を注入する。IDE の extension を配布するプロジェクトに適用される。WebView とシークレットの手段は [publication](./publication.md) にある。

## 判断基準

host の機能を port の adapter で満たせ、WebView に viewer を載せられること。

## 撤回の契機

拡張 API と、拡張機能を配布するマーケットプレイスの変化。
