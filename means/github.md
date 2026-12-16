# GitHub

## メインブランチへの統合は、必須のステータスチェックを課すルールセットで強制し、迂回できる主体を置かない

受入を判定する検証のジョブを、メインブランチを対象にしたルールセットの必須のステータスチェック（Require status checks to pass）に登録し、検証を通らないプルリクエストをマージできないようにする。
ルールセットの迂回の一覧（bypass list）には、管理者を含めて誰も置かない。迂回できる主体が一人でもいれば、その主体の統合は検査を通らずにメインブランチへ入る。

- 実現する: [machine-enforced-constraints](../principles/verification/machine-enforced-constraints.md)
- 判定:
  - 受入を判定する検証のジョブが、メインブランチの必須のステータスチェックに登録されていない。
  - メインブランチのルールセットの迂回の一覧に、主体が置かれている。

### 根拠となる事実

- ルールセットでは、ルールを迂回できる利用者（役割、チーム、GitHub App）を指定できる。Require status checks to pass は、指定したステータスチェックが通るまで対象のブランチへの統合を拒む（GitHub Docs「Available rules for rulesets」 https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets 、2026-12-17 確認）。

## プルリクエストのマージの方式は選んだ統合の方式だけを有効にし、リベースかスカッシュなら Require linear history を課す

リポジトリの設定で、プルリクエストのマージの方式を、[Git の統合の方式](./git.md#メインブランチへの統合の方式を一つに決め新しく決めるときはマージコミットとスカッシュの条件に当たらなければリベースを選ぶ)で選んだ一つだけにする。リベースなら Allow rebase merging、スカッシュなら Allow squash merging、マージコミットなら Allow merge commits だけを有効にし、ほかを無効にする。
リベースかスカッシュを選んだなら、メインブランチのルールセットで Require linear history を有効にし、マージコミットの統合を拒む。マージコミットを選んだなら、この規則はマージコミットの統合そのものを拒むので有効にしない。
方式を一つに絞らないと、マージする人ごとに履歴の形が変わる。

- 実現する: [変更は短命のブランチからメインブランチへ頻繁に統合し、メインブランチをリリースできる状態に保つ](../process/README.md#変更は短命のブランチからメインブランチへ頻繁に統合しメインブランチをリリースできる状態に保つ)
- 判定:
  - プルリクエストのマージの方式が、二つ以上有効になっているか、選んだ統合の方式と違う。
  - リベースかスカッシュを選んだメインブランチのルールセットで、Require linear history が無効である。
  - マージコミットを選んだメインブランチのルールセットで、Require linear history が有効である。

### 根拠となる事実

- Require linear history は対象のブランチへのマージコミットのプッシュを拒み、プルリクエストのマージをスカッシュかリベースに限る（GitHub Docs「Available rules for rulesets」 https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets 、2026-12-17 確認）。

## GitHub Actions は、フォークのプルリクエストのコードを権限のあるトリガーで実行せず、イベントの文字列を環境変数で渡す

フォークからのプルリクエストの検証は `pull_request` トリガーで実行し、シークレットと書き込みの権限を持つ `pull_request_target` と `workflow_run` のジョブでは、プルリクエストの head のコードをチェックアウトも実行もしない。`workflow_run` で検証の結果を使うときは、成果物をデータとして読む。
Issue、プルリクエストのタイトルと本文、ブランチ名（`github.event.*`、`github.head_ref`）を、`run:` のスクリプトに `${{ }}` の式で直接埋め込まない。式はシェルが解釈する前に展開されるので、引用符で囲んでも命令として実行される。`env:` で環境変数として渡し、スクリプトでは `"$VAR"` と引用符で囲んで参照する。
ワークフローの先頭で `permissions: contents: read` を宣言して `GITHUB_TOKEN` の既定を読み取りだけにし、書き込みが要るジョブにだけ権限を足す。リポジトリの設定の Workflow permissions も読み取りだけにする。
サードパーティのアクションはコミットの SHA で固定し、出所と変更の確認は、固定したコミットのコードと公開者に対して行う。権限のあるジョブで使うものは、確認の結果を固定した SHA と組で残す。

- 実現する: [untrusted-ci-input](../principles/dependencies/untrusted-ci-input.md)、[pinned-dependencies](../principles/dependencies/pinned-dependencies.md)、[出所と変更を確かめる](../process/dependencies.md#出所と変更を確かめる)
- 判定:
  - `pull_request_target` か `workflow_run` のジョブが、プルリクエストの head のコードをチェックアウトして実行している。
  - `run:` のスクリプトに、`github.event` か `github.head_ref` の値を `${{ }}` で直接埋め込んでいる。
  - ワークフローかリポジトリの既定の `GITHUB_TOKEN` の権限が書き込みを含む。
  - サードパーティのアクションを、タグかブランチで参照している。
