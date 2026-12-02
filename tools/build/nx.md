# Nx

## 用途

言語ごとのパッケージを task graph で横断し、変更の影響範囲の task だけを実行して結果を cache する。

## 採用

Nx を既定とする。
前提は、言語が二つ以上かパッケージが二つ以上あること（[skeleton](../../structure/skeleton.md) の契機）。
単一の言語の単一のパッケージには非適用で、同じ task 名で言語の native な task 実行を使う。

開発者の計算機と CI の間で証跡を再利用する（[process/verification](../../process/verification.md) の段 3）には、両者が共有する remote cache が要る。
remote cache は採用に含めず、使う場合の選び方は下の手段に置く。
remote cache を持たない系では、各実行者は自分の local cache の証跡だけを再利用し、開発者の計算機の結果を CI の受入の証跡にしない。

現行の設定（2026-12-02 確認、Nx 24.1.0）: bucket を使う公式の self-host パッケージ（`@nx/s3-cache`、`@nx/gcs-cache`、`@nx/azure-cache`、`@nx/shared-fs-cache`）は、cache の汚染（CVE-2025-36852）のため 2026-05-21 に非推奨になった。remote cache の OpenAPI 仕様は、既存の鍵への書き込みに 409 を返すことを求める。

## 判断基準

- task graph、affected の実行、local cache を持つ。
- 依存境界の強制は各言語の構造検査が担い、Nx に求めない。

## 撤回の契機

- Nx の保守の停止か、ライセンスの変更。
- task graph、affected、cache の互換の喪失。

## 手段

### 検証とリリースの手順の正本を root の task 定義に一つにする

検証とリリースの task の選択、依存、実行順は root の task 定義（Nx の target、単一のパッケージなら言語の native な task）に一つだけ置き、CI、hook、開発 shell は同じ task を同じ入口から呼ぶ。
task の実処理には各言語の道具や script を使ってよいが、それらに task の依存や順序を別に定義しない。
外部の検証サービスがファイルの置き場を強制する場合は、その置き場に正本の task を呼ぶ最小の起動だけを置く。
環境の供給と開発用の依存サービスの起動は [devenv](./devenv.md) が持つ。

- 実現する: [consistent-patterns](../../principles/construction/consistent-patterns.md)
- 判定:
  - CI か hook が正本の task を経ずに実処理を直接呼んでいる。
  - script か外部サービスの定義の中に、task の依存か順序の別の定義がある。

### 変更ごとの入口は nx affected にし、どの project にも属さない入力を affected と cache の鍵の両方に入れる

affected は変更したファイルを持つ project から選ぶので、どの project にも属さず多くの project へ届く入力（言語の lock ファイル、toolchain、ビルドの設定など）は、その入力を持つ project を置いて依存させる。cache の鍵には、同じ入力を `namedInputs` に宣言して各 target の inputs に含める。

- 実現する: [change-verification-latency](../../principles/verification/change-verification-latency.md)
- 判定:
  - 変更ごとの入口が、`run-many` で全量を待たせている。
  - 多くの project へ届く入力を変えても、影響を受ける target が affected に選ばれないか、古い cache が再利用される。

### remote cache は、既存の鍵に 409 を返すサーバーで、書き込みの資格情報を保護された branch の CI だけに渡す

remote cache には Nx Cloud か、remote cache の OpenAPI 仕様を満たすサーバーを使い、bucket を使う self-host パッケージは使わない。
書き込みのできる token は保護された branch の CI にだけ渡し、それ以外の実行者には読み取りの token を渡す。

- 実現する: [build-cache-integrity](../../concerns/security/build-cache-integrity.md)
- 前提: remote cache を使う。
- 判定:
  - `@nx/s3-cache`、`@nx/gcs-cache`、`@nx/azure-cache`、`@nx/shared-fs-cache` のどれかを remote cache に使っている。
  - 信頼しない変更をビルドする CI に、書き込みのできる token が渡っている。
