# threats

threats は、どの資産をどの攻撃者から守るかを定め、対策の重さと攻撃対象領域をそれにどう合わせるかを決める規範のグループである。
守る資産（個人情報、資格情報と鍵、金銭や権利の記録、他者の端末で動くコード）、想定する攻撃者（信頼境界を越えて到達する外部の主体と、既に資格情報か権限を持つ主体）、信頼境界を脅威モデルに書き、境界を変える変更で更新する。
取り返せない資産を守る対策は失ったときの影響に比例させて重ね、信頼境界の外へ公開するエントリポイントは必要なものだけにする。

個々の対策は、信頼境界の外から来る入力の扱いを [untrusted-input](../untrusted-input/README.md)、暗号を [cryptography](../cryptography/README.md)、主体の確認を [authentication](../authentication/README.md)、許可を [authorization](../authorization/README.md)、シークレットを [secrets](../secrets/README.md)、依存と成果物の出所を [dependencies](../../principles/dependencies/README.md)、脆弱性の発見と修正を [vulnerabilities](../vulnerabilities/README.md)、個人情報を [privacy](../privacy/README.md)、証跡を [audit-trail](../audit-trail/README.md) が扱う。

これらのグループのどの規範が適用されるかは、各規範の前提を、システムの性質（アクセス元、利用者、権限の差、テナント、配布、個人情報、法令や契約の要求）に照らして決める。
前提が成り立つ必須の規範は、システムが小さいことを理由に外さない。
前提が成り立つ既定の規範の重さは [proportional-mechanisms](../../principles/scope/proportional-mechanisms.md) が決める。

- 対象: どの資産をどの攻撃者から守るかと、対策の重さと攻撃対象領域
- 前提: 常に

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [信頼境界の外へ公開するエントリポイントは必要なものだけにする](./minimal-attack-surface.md) | 必須 | 待ち受けるエントリポイントを持つシステムか、`配布: する` のシステム。 |
| [取り返せない資産を守る対策は、失ったときの影響に比例させて重ねる](./defense-in-depth.md) | 既定 | `アクセス元: 組織内ネットワーク / インターネット` か `配布: する` のシステムで、上の資産を扱うもの。 |
| [守る資産、想定する攻撃者、信頼境界を脅威モデルに書き、境界を変える変更で更新する](./threat-model.md) | 既定 | `アクセス元: 組織内ネットワーク / インターネット` か `配布: する` のシステム。 |

### 手段

- [minimal-attack-surface](./minimal-attack-surface.md)
  - [一台のマシンに載せる複数のデプロイは、デプロイごとの NixOS コンテナで分ける](../../means/nixos.md#一台のマシンに載せる複数のデプロイはデプロイごとの-nixos-コンテナで分ける)（means/nixos.md）
  - [Tauri の IPC のコマンドは、認証主体と資格情報を引数に取らない](../../means/rust/publication.md#tauri-の-ipc-のコマンドは認証主体と資格情報を引数に取らない)（means/rust/publication.md）
  - [実行コンテキスト間のメッセージは、受信側の adapter が送信元と操作と宛先を検証してから、限定した操作へマッピングする](../../means/skeleton/runtimes/browser-extension/layout.md#実行コンテキスト間のメッセージは受信側の-adapter-が送信元と操作と宛先を検証してから限定した操作へマッピングする)（means/skeleton/runtimes/browser-extension/layout.md）
  - [Chromium の権限は操作に要るものに限り、メッセージは送信者と内容の両方を検証する](../../means/typescript/publication.md#chromium-の権限は操作に要るものに限りメッセージは送信者と内容の両方を検証する)（means/typescript/publication.md）
- [defense-in-depth](./defense-in-depth.md)
  - [一つのデプロイ先に複数のデプロイを載せるなら、デプロイごとに隔離した実行環境を用意し、反映は自分のデプロイだけを変える](../../means/skeleton/deploy/layout.md#一つのデプロイ先に複数のデプロイを載せるならデプロイごとに隔離した実行環境を用意し反映は自分のデプロイだけを変える)（means/skeleton/deploy/layout.md）

<!-- generated:end -->
