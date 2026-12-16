# configuration

configuration は、環境、顧客、時期で変わる値と知識をどこに置き、どう解決し、どの形で内側へ渡すかを決める規範のグループである。
設定のソースと優先順位を一箇所で決め、起動時に全体を検証して型付きの値で渡す。
環境は、そこでしか確かめられない条件ごとに足し、環境の差は個別の値で表す。顧客や対象ごとの差は宣言と設定に置いて一つのコードで応える。
一時的な切り替えに使うフラグは設定と分け、役目を終えたら除く。

シークレットの値と参照は [secrets](../secrets/README.md)、検証に失敗した起動を止めることは [fast-validated-startup](../lifecycle/fast-validated-startup.md)、CLI のオプションと設定の解決順の関係は [console](../../means/skeleton/surfaces/console/layout.md) が扱う。

- 対象: 環境、顧客、時期で変わる値と知識の置き場、解決、渡し方
- 前提: 常に

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [起動時に決まる設定と、一時的な切り替えに使うフラグを分け、フラグは役目を終えたら除く](./config-vs-flags.md) | 既定 | 実行中に振る舞いを切り替える仕組みを持つシステム。 |
| [環境の差は個別の設定値で表し、コードで環境を判定しない](./environment-as-values.md) | 既定 | 複数の環境へデプロイするシステム。 |
| [本番の外の環境は、そこでしか確かめられない条件ごとに足し、常設か一時かを検証の頻度で決める](./environment-purpose.md) | 既定 | 複数の環境へデプロイするシステム（[environment-as-values](./environment-as-values.md) の前提）で、環境を足すか畳むかを決めるとき。 |
| [顧客や対象ごとに違う知識は宣言に置き、実装は宣言をどの対象にも同じ規則で解釈する](./instance-knowledge-in-declarations.md) | 既定 | 一つの実装を複数の顧客か対象に使うか、利用者が対象の定義を作るシステム。 |
| [顧客ごとの工程と機能の差は、用意したコンポーネントの有効・無効と値を顧客の設定として持ち、一つのコードで全ての顧客に対応する](./per-customer-settings.md) | 既定 | 一つの製品を複数の顧客が使い（`テナント: 複数` か、顧客ごとの別々のデプロイ）、顧客ごとに工程か機能が違うシステム。 |
| [設定のソースと優先順位を一箇所で決め、環境変数を既定のソースにしない](./single-config-source.md) | 既定 | 設定を外から受け取るプロセス。 |
| [設定は起動時に全体を検証し、型付きの値として内側へ渡す](./typed-config.md) | 既定 | 設定を外から受け取るプロセス。 |

### 手段

- [single-config-source](./single-config-source.md)
  - [環境変数の直接の読み取りと、常駐するプロセスの自由文の出力を、BannedApiAnalyzers で設定の解決箇所と console の commands の外で禁止する](../../means/csharp/inspection.md#環境変数の直接の読み取りと常駐するプロセスの自由文の出力をbannedapianalyzers-で設定の解決箇所と-console-の-commands-の外で禁止する)（means/csharp/inspection.md）
  - [設定を解決する一箇所以外で環境変数を直接読むことを、`disallowed-methods` で拒む](../../means/rust/inspection.md#設定を解決する一箇所以外で環境変数を直接読むことをdisallowed-methods-で拒む)（means/rust/inspection.md）
  - [引数、標準入力、ファイル、設定は一つの解決で受理し、コマンドの入力と起動時の設定を分ける](../../means/skeleton/surfaces/console/layout.md#引数標準入力ファイル設定は一つの解決で受理しコマンドの入力と起動時の設定を分ける)（means/skeleton/surfaces/console/layout.md）
  - [環境変数は設定を解決する一つのモジュールでだけ読む](../../means/typescript/inspection.md#環境変数は設定を解決する一つのモジュールでだけ読む)（means/typescript/inspection.md）

<!-- generated:end -->
