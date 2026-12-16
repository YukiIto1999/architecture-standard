# ConsoleAppFramework

## 用途

CLI の surface の骨格。入出力の規範は [means/skeleton/surfaces/console](../skeleton/surfaces/console/) が持つ。

## 採用

ConsoleAppFramework を既定にする。前提は、C# の実装単位が CLI の surface を持つことである。コマンドはクラスとして `Add<T>` で登録し、依存はコンストラクターで受け、引数は型で束縛する。

## 判断基準

- 引数を型で宣言して境界で一度パースできる。
- 依存をコンポジションルートから注入できる。

## 撤回の契機

- 保守の停止、または採用している .NET のバージョンをターゲットにしなくなる。
