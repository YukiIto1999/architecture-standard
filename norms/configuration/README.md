# configuration

configuration は、環境、顧客、時期で変わる値と知識をどこに置き、どう解決し、どの形で内側へ渡すかを決める規範の群である。
設定の源と優先順位を一箇所で決め、起動時に全体を検証して型付きの値で渡す。
環境の差は個別の値で表し、顧客や対象ごとの差は宣言と設定に置いて一つのコードで応える。
一時の切り替えの flag は設定と分け、役目を終えたら除く。

secret の値と参照は [secrets](../secrets/README.md)、検証に失敗した起動を止めることは [fast-validated-startup](../lifecycle/fast-validated-startup.md)、CLI の option と設定の解決順の関係は [console](../../structure/surfaces/console/layout.md) が持つ。

## 規範

- [起動時に決まる設定と、一時の切り替えの flag を分け、flag は役目を終えたら除く](./config-vs-flags.md) — 既定
- [環境の差は個別の設定値で表し、コードで環境を判定しない](./environment-as-values.md) — 既定
- [顧客ごとの工程と機能の差は、用意した部品の入り切りと値を顧客の設定として持ち、一つのコードで全ての顧客に応える](./per-customer-settings.md) — 既定
- [設定の源と優先順位を一箇所で決め、環境変数を既定の源にしない](./single-config-source.md) — 既定
- [設定は起動時に全体を検証し、型付きの値として内側へ渡す](./typed-config.md) — 既定
- [顧客や対象ごとに違う知識は宣言に置き、実装は宣言をどの対象にも同じ規則で解釈する](./instance-knowledge-in-declarations.md) — 既定
