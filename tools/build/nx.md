# Nx

## 用途

言語ごとのパッケージを task graph で横断し、変更の影響範囲の task だけを実行して結果を cache する。

## 採用

Nx を既定とする。
前提は、言語が二つ以上かパッケージが二つ以上あること（[skeleton](../../structure/skeleton.md) の契機）。
単一の言語の単一のパッケージには非適用で、同じ task 名で言語の native な task 実行を使う。

開発者の計算機と CI の間で判定を再利用する（[process/verification](../../process/verification.md) の段 4）には、両者が共有する remote cache が要る。
remote cache は採用に含めず、使う場合の選び方は下の手段に置く。
remote cache を持たない系では、各実行者は自分の local cache の判定だけを再利用し、開発者の計算機の結果を CI の受入の判定にしない。

現行の設定（2026-12-04 確認、Nx 24.1.1）:

- affected は task の単位で選ぶ。変更が task の inputs に届くかで選び、`dependsOn` だけでは影響を運ばない（e2e が依存する serve のような continuous な依存は、その inputs が依存する側の hash に入る）。Ultracache の記録から hash を作る task では、宣言した fileset が task の読んだファイルに置き換わり、`"always": true` を付けた input だけが残る。Nx 23 以前から `nx migrate` した workspace には `affected.legacy: true` が置かれ、project の単位の選択が続く。task の単位の選択では、`nx affected -t <target> --explain` が、実行せずに、変更から選ばれる task とその理由を示す（`affected.legacy` では使えない）。
- Nx 23（23.3.3 で確認）の affected は project の単位が既定で、task の単位の選択と `--explain` は環境変数 `NX_LEGACY_AFFECTED=false` のときだけ動く。この task の単位の選択は、inputs に `{workspaceRoot}/Cargo.lock` などの workspace の root の file を持つ task を、その file だけを変えた差分で選ばなかった（`nx affected -t <target> --files=Cargo.lock` が「Nothing affected」、project の単位では選ばれる）。Nx 23 の受入の入口は project の単位で選び、task の単位の選択は `--explain` で選択を調べるときだけ使う。`cacheDirectory` や `NX_CACHE_DIRECTORY` を指定しない Nx 23 の既定では、cache と task の履歴は checkout の外（`~/.nx/<workspace の識別>/`）にあり、`.nx` を消しても cache は残る。
- 失敗の後も、Nx は既定で独立した task を最後まで走らせる。作業中の確認に入口を使うときは `--nxBail` で最初の失敗の後に新しい task を始めないようにし、失敗の信号を早く得る（既に走っている task の終わりは待つ）。
- bucket を使う公式の self-host パッケージ（`@nx/s3-cache`、`@nx/gcs-cache`、`@nx/azure-cache`、`@nx/shared-fs-cache`）は、cache の汚染（CVE-2025-36852）のため 2026-05-21 に非推奨になった。remote cache の OpenAPI 仕様は、既存の鍵への書き込みに 409 を返すことを求める。self-host の HTTP remote cache から取得した成果物の展開先を制限しない欠陥（CVE-2026-71476）は、22.7.7 と 23.0.2 で直った。
- Ultracache は Nx Cloud の Workers で実行した task だけを記録する。手元と Workers 以外の CI の実行は宣言した inputs に戻るので、そこでは宣言の漏れを観測で見つけられない。
- sync generator はファイルを書き換えるので、affected の選択より前に終える。選択の後に入力を書き換えると、選ばれなかった task の入力が変わる。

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

### 受入の入口は nx affected にし、task が読む入力を inputs に宣言して、選択と cache の鍵の両方に使う

affected は、変更が task の inputs に届くかで選び、cache は同じ inputs を鍵にする。project の単位で選ぶ版と設定（Nx 23 の既定、`affected.legacy`）では、選択は変更が project とその依存に届くかで決まり、inputs は cache の鍵にだけ効く。task が読むもの（自分の source、依存する project の source か成果物、言語の lock ファイル、toolchain、ビルドの設定、生成物、環境変数と `.env`）は、`^` 付きの inputs、`dependentTasksOutputFiles`、`namedInputs`、`env` の input で inputs に宣言する。別プロセスで起動した対象を観測する task（e2e）は、対象の source を continuous な依存の inputs に宣言する（Ultracache で記録する task では、その input に `"always": true` を付けて記録に置き換えられないようにする）。affected が選ぶのは Git の差分が inputs に届いた task だけなので、repository の全体を読む検査のように読み取りを宣言で表せない task と、Git の外の入力（環境変数、外部の版）だけが変わった検査は、選択の外の入口で明示して起動する。読み取りを宣言で表せない task は、その走行で cache も使わない。どの project にも属さず多くの project へ届く入力は、`namedInputs` に宣言して各 target の inputs に含め、project の単位の選択を続ける workspace では、その入力を持つ project を置いて依存させる。
inputs の宣言は、その入力を変えた差分で、その入力を読む task が選ばれ、cache から外れて実行されることで確かめる。task の単位の選択が使える版では `--explain` でも確かめられる。Nx 23.3.3 の task の単位の選択は workspace の root の入力を持つ task を選ばないので、その版の `--explain` の「Nothing affected」は、宣言の欠落の証拠にも宣言が正しい証拠にもしない。`--skip-nx-cache` は鍵の欠落を疑う具体的な根拠があるときの照合に使い、欠落が分かれば inputs を直す。受入の走行の既定にしない。

- 実現する: [proportional-verification](../../principles/verification/proportional-verification.md)
- 判定:
  - 受入の入口が、`run-many` で全量を待たせている。
  - 多くの project へ届く入力を変えても、影響を受ける target が affected に選ばれないか、古い cache が再利用される。
  - task が読む環境変数か `.env` が inputs に無いか、読み取りを宣言で表せない task と Git の外の入力だけが変わった検査が、明示の起動なしに affected で省かれる。
  - Nx 23 の task の単位の `--explain` の結果だけで、workspace の root の入力の宣言を確かめたとしている。
  - 同じ内容の受入を、`--skip-nx-cache` を付けて繰り返している。

### remote cache は、既存の鍵に 409 を返すサーバーで、書き込みの資格情報を保護された branch の CI だけに渡す

remote cache には Nx Cloud か、remote cache の OpenAPI 仕様を満たすサーバーを使い、bucket を使う self-host パッケージは使わない。
書き込みのできる token は保護された branch の CI にだけ渡し、それ以外の実行者には読み取りの token を渡す。

- 実現する: [build-cache-integrity](../../concerns/security/build-cache-integrity.md)
- 前提: remote cache を使う。
- 判定:
  - `@nx/s3-cache`、`@nx/gcs-cache`、`@nx/azure-cache`、`@nx/shared-fs-cache` のどれかを remote cache に使っている。
  - 信頼しない変更をビルドする CI に、書き込みのできる token が渡っている。
