# SOPS

## 用途

secret を at-rest で暗号化したまま、配備の定義と一緒に版管理する。

## 採用

SOPS と age の鍵を既定とする。
前提は、secret を配備の定義（[structure/deploy](../../structure/deploy/layout.md) の secrets）と一緒にリポジトリで管理すること。
secret を配備先の基盤が持つ secret manager に置く系には非適用である。

## 判断基準

- 値だけを暗号化し、key は読めるので、変更を差分としてレビューできる。
- age の鍵で外部の KMS なしに使え、受け手ごとに鍵を足せる。
- NixOS の宣言から復号して配れる。

## 撤回の契機

- SOPS の保守の停止。
- age への対応の終了。

## 手段

### secret はリポジトリに SOPS で暗号化して置き、復号は配備先で行う

secret を含むファイルは、`.sops.yaml` の creation rule で受け手の age の公開鍵を決めて暗号化してから Git のコミットに入れる。
復号は配備先で行い、復号した値は配備先の権限を絞ったファイルに置いて、設定からはそのパスを参照する。
受け手を外すとき（人の離任、配備先の廃止）は、ファイルの暗号化し直し（`sops updatekeys`）だけで済ませず、外した受け手が読めた secret を発行元で回転する。外した受け手は、Git の履歴にある古い暗号文を、手元の鍵で復号できる。

- 実現する: [secret-storage](../../norms/secrets/secret-storage.md)、[secret-lifecycle](../../norms/secrets/secret-lifecycle.md)
- 判定:
  - 平文の secret が、リポジトリの履歴か、Nix の store（全員が読める）に入っている。
  - `.sops.yaml` の creation rule に合わない、受け手の分からない暗号化のファイルがある。
  - 外した受け手が読めた secret が、回転されずに使われている。
