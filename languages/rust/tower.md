# tower

## 用途

HTTP の経路の横断処理（trace、panic の捕捉、時間上限、圧縮など）を層として合成する。

## 採用

tower と tower-http を既定にする。前提は、[axum](./axum.md) の server を持つこと。

## 判断基準

- 採用する server の骨格と同じ抽象で層を積めること。
- 横断処理を route の定義から分けられること。

## 撤回の契機

- 保守の停止。
- axum が tower の `Service` から離れること。
