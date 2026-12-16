# Microsoft.CodeAnalysis.Analyzers

## 用途

自作のアナライザーが出す診断の識別子の追加、削除、既定の重大度の変更を、公開したバージョンごとに記録させる（release tracking）。

## 採用

Microsoft.CodeAnalysis.Analyzers の release tracking を既定にする。前提は、自作のアナライザーをパッケージで他者へ配ることである。アナライザーのプロジェクトに `AnalyzerReleases.Shipped.md` と `AnalyzerReleases.Unshipped.md` を `AdditionalFiles` として置く。

現行の設定（2026-12-15 確認、Microsoft.CodeAnalysis.Analyzers 5.12.0）:

- 二つのファイルが `AdditionalFiles` に無いと、リリース追跡の検査は動かない。
- リリース追跡は、作業中の変更を Unshipped に記録し、バージョンを公開するときに Unshipped の項目を Shipped のそのバージョンの節へ移す運用を前提にする。文書は移す時を公開の後としているので、公開の後に移すと、公開したバージョンのタグではそのバージョンの識別子が Unshipped に残る。
- 記録する変更は、識別子の追加（New Rules）、削除（Removed Rules）、分類と既定の重大度と既定の有効の変更（Changed Rules）の三つで、診断を出す条件の変更は記録の対象でない。
- 記録とバージョン番号の照合や、Shipped が追記だけであることの検査は行わない。

## 判断基準

- 公開した診断の識別子と、その分類、既定の重大度、既定の有効を、バージョンごとにファイルで持てること。
- 記録の無い識別子の追加や変更を、ビルドの診断で止められること。

## 撤回の契機

- 保守の停止、または SDK が同等の記録と検査を標準で提供する。
