# OpenTelemetry JS

## 用途

利用者の環境で動く viewer の trace と構造化 event を、境界の殻で収集する。

## 採用

OpenTelemetry JS の `WebTracerProvider` と span event、OTLP/HTTP の trace exporter を、host の adapter で構成する。採用済みの collector を持つプロジェクトに効く。手段は [viewer](./viewer.md) にある。

## 判断基準

API と SDK が分かれ、ui port の型を API にだけ依存させて SDK を adapter に隔離でき、trace と event を同じ active span で相関させて collector へ出せること。

## 撤回の契機

ブラウザの計装の experimental の状態の変更。logs の API と SDK の stable の到達（event の記録の形を見直す）。保守の停止。bundle の大きさと実行の負荷の実測がプロジェクトの予算を超えること。
