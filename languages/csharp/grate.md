# grate

## 用途

スキーマを変更する forward-only の SQL script を、履歴の順に一度だけ、アプリの配備から独立して適用する。

## 採用

grate の up の one-time script を既定にする。前提は、C# の実装単位が PostgreSQL のスキーマを所有することである。検証の入口と配備の段から CLI を非対話で実行し、適用済みの one-time script の改変を失敗にする既定を弱めない。移行の集合と適用者の規律は [migration-applier](../../concerns/migration/migration-applier.md)、置き場は [structure/core/infrastructure](../../structure/core/infrastructure.md) が持つ。所有者ごとの集合は、grate の実行を集合ごとに分け、履歴の表の schema（`--schema`）を集合ごとに変えて分ける。

## 判断基準

- migration を言語の class に包まず、SQL script のまま履歴に残す。
- 適用済みの one-time script を再実行せず、改変を検出する。
- 独立した CLI から非対話で実行できる。

## 撤回の契機

- 保守の停止、PostgreSQL の支援の終了、one-time script の実行規則の変更。
