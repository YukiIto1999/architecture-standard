# serde

## 用途

値と wire の形式の相互の直列化。

## 採用

serde を既定にする。前提は、Rust で wire の形式（JSON など）と値を相互に写すこと。
公開契約の decode と encode は生成した codec が持ち、serde の derive は生成 DTO と内部の保存の表現に使う。
ドメイン型に derive しないこと、必須と null の扱い、未知の項目の扱いは [translation](./translation.md) が扱う。

## 判断基準

- 型の宣言から直列化と逆直列化を導けること。
- 未知の項目を拒否せずに受け入れ、捕捉する経路を作れること。

## 撤回の契機

- 保守の停止。
- 生成器の codec が serde を使わない形へ移ること。
