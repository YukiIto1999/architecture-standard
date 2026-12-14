# console の構造

console は、CLI の surface である。
core を埋め込み、コマンドの引数を core の操作へ写し、自身でプロセスを起動する。
この文書は console の構成と、CLI の入出力の手段を持つ。CLI を設計する手順は skill の cli-design が持ち、手段はここを参照する。

## console の単位は commands と composition に分け、起動は main から一方向に流す

```
console/
├─ commands/
│  └─ <command>     引数を受理し、core の入口を呼び、結果を出力へ写す。
└─ composition      組立点。core の埋め込み、設定の読み込み、起動主体の特定、起動。
```

| 単位 | 持つもの | 依存してよいもの |
|---|---|---|
| commands | 一つのコマンドの引数の受理、出力、終了 status | composition から受け取った呼び出し口と引数の解析結果、generated、libs |
| composition | 組み立て、設定、起動主体、終了 | すべての単位、core の構築 |

起動の流れは main、composition、コマンドの一方向であり、commands は composition を参照しない。コマンドは業務判断と domain 型への変換を持たない。
contracts を置く構成では、コマンドは引数を公開契約の型として受理し、[contracts/adapters](../../contracts/adapters.md) の入口を呼ぶ。contracts を置かない構成では、引数を core の公開 application の入力へ直接写して呼ぶ。
派生した読みモデルの臨時の再構築のような、手動で起動する運用の操作もコマンドとして置く。

- 実現する: [consistent-patterns](../../../norms/code/consistent-patterns.md)、[composition-root](../../../norms/modularity/composition-root.md)
- 判定: コマンドの中で、具体の adapter を生成しているか、業務の判断をしている。

## 入出力の手段

CLI の入出力（引数、標準入出力、終了 status、terminal）のやり方を、実現する規範ごとに置く。

### 機械向けの結果は stdout にだけ、契約にした形で出す

stdout は結果の channel とし、診断、進行の表示、確認の文言は stderr か専用の対話の channel へ分ける。
機械向けの出力は、項目、型、区切り、順序の保証、空の結果、部分的な結果を形として決め、prompt、spinner、色、cursor の制御を混ぜない。人向けの表や色付きの文言を、スクリプトが解析する形にしない。
機械向けの出力の型の正本は [contracts/layout](../../contracts/layout.md#contracts-と各層はその層の契機があるときだけ置く) が決め、形の変え方は [canonical](../../contracts/canonical.md#公開した契約は追加で進化させ破壊的な変化は版を分けて期限を決めて移す) を使う。

- 実現する: [keep-contracts-for-real-consumers](../../../norms/compatibility/keep-contracts-for-real-consumers.md)
- 判定:
  - 同じ呼び出しで、stdout に診断か進行の表示が混ざる。
  - stdout を redirect したときに、色か cursor の制御文字が残る。
  - 機械向けの出力の形が、コマンドの実装の中にしか無い。

### 失敗は非ゼロの終了 status で返し、失敗の種類ごとの値を決める

失敗した実行は非ゼロの終了 status で返し、失敗を診断へ表示しただけで 0 を返さない。
入力の拒否、想定内の失敗、欠陥、取り消し、部分的な成功のうち、そのコマンドにあるものに別々の非ゼロの値を割り当て、コマンドの説明に書く。
出力の途中で失敗するコマンドは、consumer が完全な結果と部分的な結果を区別できる形にする。

- 実現する: [typed-expected-failures](../../../norms/failures/typed-expected-failures.md)、[failure-defect-cancellation](../../../norms/failures/failure-defect-cancellation.md)
- 判定:
  - 失敗の経路で 0 を返す。
  - 部分的な出力が、完全な結果と区別できない。
  - 取り消しか欠陥が、入力の拒否と同じ終了 status で返る。

### 対話の可否は TTY と明示の指定で決め、非対話では待たずに拒否する

stdin、stdout、stderr の TTY の判定は別々に行い、結果の redirect と対話入力の可否を混同しない。
非対話の指定か入力の TTY の不在では prompt を待たず、必要な入力か確認が無ければ効果を起こす前に拒否する。
stdin で業務データを受ける場合は、確認の入力に同じ channel を使わない。
装飾は描画先の terminal の能力と利用者の明示の指定で選び、非 TTY では線形の結果と診断を返す。

- 実現する: [non-interactive-callers](../../../norms/experience/non-interactive-callers.md)、[error-prevention-recovery](../../../norms/experience/error-prevention-recovery.md)
- 判定:
  - 非対話の実行で、prompt を待って止まる。
  - stdin を業務データと確認の両方に使う。

### 引数、stdin、ファイル、設定は一つの解決で受理し、コマンドの入力と起動時の設定を分ける

コマンドの入力（引数、stdin、ファイル）は入口で一度だけ受理し、受理前の値と受理済みの型を区別する。同じフィールドと制約を持つ中間の型を手書きしない。
引数、stdin、ファイルを併用するコマンドは、組み合わせの可否と競合の扱いを決める。
コマンドの入力、起動時の設定、実行時の振る舞いを切り替える flag を同じものとして扱わず、設定は composition の一箇所で解決する。

- 実現する: [parse-at-boundary](../../../norms/types/parse-at-boundary.md)、[single-config-source](../../../norms/configuration/single-config-source.md)
- 判定:
  - コマンドの本体が、引数の文字列か環境変数を直接読む。
  - 同じ値を引数と設定の両方から受け、どちらが勝つかが一箇所に決まっていない。

### secret は引数で受けず、ファイルか標準入力か secret の保管から受け、出力に出さない

secret の値は引数で受け取らない（プロセスの一覧と shell の履歴に残る）。ファイル、標準入力、secret の保管の参照から受ける。
help、利用例、結果、診断に secret の値を書かない。

- 実現する: [sealed-secret-type](../../../norms/secrets/sealed-secret-type.md)、[secret-storage](../../../norms/secrets/secret-storage.md)
- 判定:
  - secret を値として受け取る option がある。
  - help、利用例、結果、診断に secret の値が現れる。

### 消す、上書きする、外へ送るコマンドは、対象を示して確認し、非対話では対象を特定した明示の承認を要求する

確認では、対象の範囲と件数を示す。非対話では、対象を特定した flag（`--yes` だけでなく対象の名か件数を含む指定）を承認として受ける。
preview か dry-run を持つ場合は、実行と同じ入力の解決と計画を使い、業務の書き込みを行わない。preview の後に対象が変わりうるなら、実行の時に照合し直す。

- 実現する: [error-prevention-recovery](../../../norms/experience/error-prevention-recovery.md)
- 判定:
  - 非対話の実行で、承認の指定なしに消去か上書きか外への送信が起きる。
  - preview と実行が、別の入力の解決か別の計画を使っている。

### 再実行と取り消しの結果は、業務の確定の前か後かを区別して表示する

取り消しか途中の失敗が業務の確定の前か後かで結果が異なる場合は、確定済みの効果を消えたものとも未実行とも表示しない。
元から冪等でない（同じ引数で二度実行すると効果が二度分になる）コマンドは、同じ要求を識別する鍵を受けるか作り、二度目の実行の結果と、途中で終わった後の再開を説明に書く。同じ値の設定や読み取りのような元から冪等なコマンドには鍵を足さない。
取り消しの伝え方は [cooperative-cancellation](../../../norms/concurrency/cooperative-cancellation.md) が持つ。

- 実現する: [immediate-feedback](../../../norms/experience/immediate-feedback.md)、[idempotent-operations](../../../norms/idempotency/idempotent-operations.md)
- 前提: 状態を変えるコマンド。
- 判定:
  - 業務の確定の後に取り消したか失敗した実行が、何も変わっていないと表示される。
  - 途中で終わったコマンドを同じ引数で再実行すると、効果が二度分になる。

### terminal の状態を変えたら、同じ所有者がすべての終了の経路で戻す

raw mode、screen buffer、cursor、入力 mode を変える場合は、変更前の状態を一つの所有者が保持し、取得と復元を同じスコープに置き、通常の終了、起動途中の失敗、実行の失敗、取り消しで復元する。
描画と入力をフレームワークが所有する場合は、その lifecycle の入口を使い、別の reader や signal handler を競合させない。
editor や shell への一時的な引き渡しは最終の終了と分け、入力を止めて terminal を復元してから渡し、戻ったら所有を取り直して再描画する。
入力の loop と描画の経路では、ファイル、network、子プロセスの完了を同期的に待たない。配置と切り詰めは文字列の長さでなく terminal の cell 幅で求める。
一回の処理か選択して終了する操作に、継続する full-screen のセッションを足さない。

- 実現する: [resource-release](../../../norms/concurrency/resource-release.md)
- 前提: terminal の mode か画面を変えるコマンド。
- 判定:
  - 失敗か取り消しの後に、terminal が raw mode か別の screen buffer のまま残る。
  - 入力の loop が、I/O の完了を待つ間に keyboard の入力を受けない。

### CLI の振る舞いは、呼び出しごとに stdout、stderr、終了 status、状態の変化を分けて確かめる

代表的な呼び出し（正常、入力の拒否、空の結果、競合、再実行、取り消しのうち、そのコマンドにある経路）について、stdout、stderr、終了 status、状態の変化を別々に観測するテストを置く。
terminal の所有は、実際の PTY とプロセスで確かめる。

- 実現する: [behavioral-safety-net](../../../norms/verification/behavioral-safety-net.md)
- 判定:
  - CLI のテストが stdout だけを照合し、終了 status か stderr を見ていない。
  - terminal の復元を、状態の遷移のテストか描画の snapshot だけで確かめている。

## 起動主体の資格情報は、console が触れるデータの持ち主によって検証の場所を決める

起動主体の資格情報とは、console のプロセスを起動した主体を表す、実行環境が渡す証拠である。

| 場合 | 起動主体の資格情報 | 検証する場所 |
|---|---|---|
| 手元の CLI が、起動した OS 利用者の権限で、その利用者のデータと操作だけを扱う | OS がプロセスに与えた実行主体 | console は検証しない（[credential-to-subject](../../../norms/authentication/credential-to-subject.md) の前提で非適用） |
| console が remote の API を呼ぶ | 資格情報の取得の経路で得た token など | 受け取る側（server）の認証の境界 |
| console が core を埋め込み、起動した OS 利用者とは別の主体が持つデータか、主体ごとに認可が分かれるデータを扱う（共有ホストの運用の CLI など） | OS が保証する実行主体の証拠（OS の API から得た利用者かサービスアカウントの識別）か、token などの資格情報 | composition の認証の境界 |

三つ目の場合、OS の証拠は OS の API から取得し、引数、環境変数、パスの名前による自己申告を証拠にしない。OS の主体の証拠は、同じ主体で動く別のプロセスや共有のアカウントの別人を区別しないので、それで足りなければ token などの資格情報を使う。ファイルの中の token を使う場合は、その資格情報の契約で検証する。
コマンドは、検証済みの認証の文脈へ結び付けた adapters の入口を使う。

- 実現する: [credential-to-subject](../../../norms/authentication/credential-to-subject.md)
- 前提: 表の三つ目の場合。
- 判定: 引数、環境変数、パスの名前で指定した主体を、そのまま操作の主体にしている。

## 組み立てと起動

composition は core を埋め込み、設定を読み、必要な場合は起動主体を特定し、コマンドを組み立てて起動する。
処理の期限、取り消し、相関の実行文脈はコマンドの起動で一度だけ作り、業務入力と分けて渡す。
公開と配布は [deploy](../../deploy/layout.md) が持つ。

- 実現する: [composition-root](../../../norms/modularity/composition-root.md)、[unified-request-context](../../../norms/observability/unified-request-context.md)
- 判定:
  - コマンドが、core か設定の読み取りを自分で組み立てている。
  - 期限、取り消し、相関を、業務入力の引数か設定の値として渡している。
