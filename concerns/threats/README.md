# threats

threats が守るのは、漏えいや改ざんを取り返せない資産（個人情報、資格情報と鍵、金銭や権利の記録、他者の端末で動くコード）が、信頼境界の外から到達する主体と、既に資格情報か権限を持つ主体の手で失われないことである。どの資産をどの攻撃者から守るかを決めないまま対策を選ぶと、守りたい資産に届く経路が開いたまま、守らなくてよいものに手間をかける。
最適化するのは、対策の重さと公開するエントリポイントの数を、資産を失ったときの影響と、資産に届きうる主体の数に釣り合わせることである。

- 対象: 守る資産、想定する攻撃者、信頼境界と、対策の重ね方と公開するエントリポイント（信頼境界の外から来る入力の扱いは untrusted-input、暗号は cryptography、主体の確認は authentication、許可は authorization、シークレットは secrets、依存と成果物の出所は dependencies と distribution、脆弱性の発見と修正は vulnerabilities、個人情報は privacy、証跡は audit-trail）
- 前提: 常に

## 問い

<!-- generated:begin -->

| 問い | 答え | 強さ | 前提 |
|---|---|---|---|
| 信頼境界の外から到達できるエントリポイントを、どこまで開けるか。 | [信頼境界の外へ公開するエントリポイントは必要なものだけにする](./minimal-attack-surface.md) | 必須 | 常に |
| 取り返せない資産を、何種類の対策で、どれだけ重ねて守るか。 | [取り返せない資産を守る対策は、失ったときの影響に比例させて重ねる](./defense-in-depth.md) | 既定 | `アクセス元: 組織内ネットワーク / インターネット` か `配布: する` |
| 何を、誰から、どの信頼境界で守るかをどこに書き、何と一致させるか。 | [守る資産、想定する攻撃者、信頼境界を脅威モデルに書き、今のシステムの境界と一致させる](./threat-model.md) | 既定 | `アクセス元: 組織内ネットワーク / インターネット` か `配布: する` |

### 手段

- [minimal-attack-surface](./minimal-attack-surface.md)
  - [一台のマシンに載せる複数のデプロイは、デプロイごとの NixOS コンテナで分ける](../../means/nixos.md#一台のマシンに載せる複数のデプロイはデプロイごとの-nixos-コンテナで分ける)（means/nixos.md）
  - [Tauri の IPC のコマンドは、認証主体と資格情報を引数に取らない](../../means/rust/publication.md#tauri-の-ipc-のコマンドは認証主体と資格情報を引数に取らない)（means/rust/publication.md）
  - [実行コンテキスト間のメッセージは、受信側の adapter が送信元と操作と宛先を検証してから、限定した操作へマッピングする](../../means/skeleton/runtimes/browser-extension/layout.md#実行コンテキスト間のメッセージは受信側の-adapter-が送信元と操作と宛先を検証してから限定した操作へマッピングする)（means/skeleton/runtimes/browser-extension/layout.md）
  - [Chromium の権限は操作に要るものに限り、メッセージは送信者と内容の両方を検証する](../../means/typescript/publication.md#chromium-の権限は操作に要るものに限りメッセージは送信者と内容の両方を検証する)（means/typescript/publication.md）
- [defense-in-depth](./defense-in-depth.md)
  - [一つのデプロイ先に複数のデプロイを載せるなら、デプロイごとに隔離した実行環境を用意し、反映は自分のデプロイだけを変える](../../means/skeleton/deploy/layout.md#一つのデプロイ先に複数のデプロイを載せるならデプロイごとに隔離した実行環境を用意し反映は自分のデプロイだけを変える)（means/skeleton/deploy/layout.md）

<!-- generated:end -->
