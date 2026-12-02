# ConsoleAppFramework

## 用途

CLI の surface の骨格。入出力の規範は [structure/surfaces/console](../../structure/surfaces/console/) が持つ。

## 採用

ConsoleAppFramework を既定にする。前提は、C# の実装単位が CLI の surface を持つことである。コマンドは class として `Add<T>` で登録し、依存は constructor で受け、引数は型で束縛する。

## 判断基準

- 引数を型で宣言して境界で一度 parse できる。
- 依存を組立点から注入できる。

## 撤回の契機

- 保守の停止、または採用している .NET の版を target しなくなる。
