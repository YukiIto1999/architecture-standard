# Microsoft.CodeAnalysis.Analyzers

## 用途

自作の analyzer が出す診断の識別子の追加、削除、既定の重大度の変更を、公開した版ごとに記録させる（release tracking）。何を記録させるかは [publication](./publication.md) が扱う。

## 採用

Microsoft.CodeAnalysis.Analyzers の release tracking を既定にする。前提は、自作の analyzer を package で他者へ配ることである。analyzer のプロジェクトに `AnalyzerReleases.Shipped.md` と `AnalyzerReleases.Unshipped.md` を `AdditionalFiles` として置く。

現行の設定（2026-12-15 確認、Microsoft.CodeAnalysis.Analyzers 5.12.0）:

- 二つのファイルが `AdditionalFiles` に無いと、release tracking の検査は動かない。
- 作業中の変更は Unshipped に記録し、Shipped は版を公開したときに Unshipped の項目をその版の節へ移すときだけ変える。文書は移す時を公開の後としているので、公開の後に移すと、公開した版の tag ではその版の識別子が Unshipped に残る。
- 記録する変更は、識別子の追加（New Rules）、削除（Removed Rules）、分類と既定の重大度と既定の有効の変更（Changed Rules）の三つで、診断を出す条件の変更は記録の対象でない。
- 記録と版の番号の照合、Shipped が追記だけであることの検査は行わない。これらは、前の公開版の tag の後に足した記録（Unshipped と、Shipped に足した新しい版の節）を tag と比べて照合する（[publication](./publication.md)）。

## 判断基準

- 公開した診断の識別子と、その分類、既定の重大度、既定の有効を、版ごとにファイルで持てること。
- 記録の無い識別子の追加や変更を、ビルドの診断で止められること。

## 撤回の契機

- 保守の停止、または SDK が同等の記録と検査を標準で提供する。
