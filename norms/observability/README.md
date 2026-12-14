# observability

observability は、何をどの形で観測し、観測を業務とどう切り離すかを決める規範の群である。
観測（ログ、計測、トレース、エラー報告）は運用のための技術の事象で、業務の事実（[messaging](../messaging/README.md)）とも、説明責任の証跡（[audit-trail](../audit-trail/README.md)）とも別である。
一つの実行に随伴して層とプロセスを越えるメタデータ（trace、相関の識別子、期限、取り消しの合図）の作り方、運び方、載せるものもこの群が持つ。

期限と取り消しの意味と下流へ渡すことは [concurrency](../concurrency/README.md)、観測に載せる個人情報は [minimize-personal-data](../privacy/minimize-personal-data.md)、観測の指標で定める目標は [reliability](../reliability/README.md) が持つ。

## 規範

- [業務は業務の値だけで判断し、観測の出力は業務から切り離して、その成否を業務へ伝えない](./non-invasive-observation.md) — 必須
- [観測は名前と型の揃ったフィールドを持つ事象として出し、事後に絞り込める文脈と相関の識別子を載せる](./structured-events.md) — 既定
- [ログと計測の呼び出しは殻に置き、核は判断と途中の事実を値で返す](./shell-instrumentation.md) — 既定
- [伝播する文脈に secret と個人情報を載せず、要る処理へ引数で渡す](./carrier-contents.md) — 必須
- [実行のメタデータだけを入口で一度作り、由来と寿命を保って伝える](./unified-request-context.md) — 既定
