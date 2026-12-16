# console の構造

console は、CLI の surface である。
core を埋め込み、コマンドの引数を core の操作へマッピングし、自身でプロセスを起動する。

## console の単位は commands と composition に分け、起動は `main` から一方向に流す

```
console/
├─ commands/
│  └─ <command>     引数を受理し、core の入口を呼び、結果を出力の形に変換する。
└─ composition      コンポジションルート。core の埋め込み、設定の読み込み、起動主体の特定、起動。
```

| 単位 | 持つもの | 依存してよいもの |
|---|---|---|
| commands | 一つのコマンドの引数の受理、出力、終了ステータス | composition から受け取ったエントリポイントと引数の解析結果、generated、libs |
| composition | 組み立て、設定、起動主体、終了 | すべての単位、core の構築 |

起動の流れは `main`、composition、コマンドの一方向であり、commands は composition を参照しない。コマンドでは業務判断と domain 型への変換を行わない。
contracts を置く構成では、コマンドは引数を公開契約の型として受理し、[contracts/adapters](../../contracts/adapters.md) のエントリポイントを呼ぶ。contracts を置かない構成では、引数を core の公開 application の入力へ直接マッピングして呼ぶ。
読み取りモデルを臨時に再構築するような、手動で起動する運用の操作もコマンドとして置く。

- 実現する: [consistent-patterns](../../../../principles/code/consistent-patterns.md)、[composition-root](../../../../principles/modularity/composition-root.md)
- 判定: コマンドの中で、具体の adapter を生成しているか、業務の判断をしている。

## 機械向けの出力の型を公開契約として定義する

外部のスクリプトが読む機械向けの出力の型は公開契約として定義し、コマンドはその型の値を出力へ変換する。型の正本は、[contracts の置き方](../../contracts/layout.md#contracts-と各層はその層の契機があるときだけ置く)の条件で、contracts の canonical か、console の言語の公開した型に置く。
標準出力、終了ステータス、TTY の扱いは [CLI](../../../cli.md) の手段で作る。

- 実現する: [keep-contracts-for-real-consumers](../../../../concerns/contracts/keep-contracts-for-real-consumers.md)
- 前提: 外部のスクリプトが console の出力を読む。
- 判定:
  - 機械向けの出力の形が、contracts の canonical にも console の言語の公開した型にも無く、コマンドの実装が組み立てる値にしか無い。

## 起動主体の資格情報は、console が触れるデータの持ち主によって検証の場所を決める

起動主体の資格情報とは、console のプロセスを起動した主体を表す、実行環境が渡す証拠である。

| 場合 | 起動主体の資格情報 | 検証する場所 |
|---|---|---|
| 手元の CLI が、起動した OS 利用者の権限で、その利用者のデータと操作だけを扱う | OS がプロセスに与えた実行主体 | console は検証しない（[credential-to-subject](../../../../concerns/authentication/credential-to-subject.md) の前提で非適用） |
| console が remote の API を呼ぶ | 資格情報の取得の経路で得たトークンなど | 受け取る側（サーバー）の認証の境界 |
| console が core を埋め込み、起動した OS 利用者とは別の主体が持つデータか、主体ごとに認可が分かれるデータを扱う（共有ホストの運用の CLI など） | OS が保証する実行主体の証拠（OS の API から得た利用者かサービスアカウントの識別）か、トークンなどの資格情報 | composition の認証の境界 |

三つ目の場合、OS の証拠は OS の API から取得し、引数、環境変数、パスの名前による自己申告を証拠にしない。OS の主体の証拠では、同じ主体で動く別のプロセスや、共有アカウントを使う別人を区別できないので、それで足りなければトークンなどの資格情報を使う。ファイルの中のトークンを使う場合は、その資格情報の契約で検証する。
コマンドは、検証済みの認証の文脈へ結び付けた adapters のエントリポイントを使う。

- 実現する: [credential-to-subject](../../../../concerns/authentication/credential-to-subject.md)
- 前提: 表の三つ目の場合。
- 判定: 引数、環境変数、パスの名前で指定した主体を、そのまま操作の主体にしている。

## 組み立てと起動

composition は core を埋め込み、設定を読み、必要な場合は起動主体を特定し、コマンドを組み立てて起動する。
処理の期限、キャンセル、相関の実行コンテキストは、composition がコマンドの起動時に作る。

- 実現する: [composition-root](../../../../principles/modularity/composition-root.md)、[unified-request-context](../../../../concerns/observability/unified-request-context.md)
- 判定:
  - コマンドが、core か設定の読み取りを自分で組み立てている。
  - 期限、キャンセル、相関を、業務入力の引数か設定の値として渡している。
