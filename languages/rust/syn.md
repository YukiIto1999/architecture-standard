# syn

## 用途

crate の依存で表せない構造の規則（層の参照の禁止、公開面、配置、属性、macro の呼び出し）を検査する構文木。

## 採用

syn を `parsing` と `full` の feature で既定にする。前提は、crate の依存で表せない構造の規則を検査すること。
root のテストに置く構造検査が source を `syn::parse_file` で読み、use 宣言のパス、item の可視性、impl の trait と self type、関数の signature、属性、macro の呼び出しを規則と照合する。
構文木で判定できる構造を文字列の検索で判定しない。

## 判断基準

- stable の toolchain の上で、Rust の構文木を検査から読めること。

## 撤回の契機

- 保守の停止。
- stable の toolchain が構文木を読む API を公開すること。
