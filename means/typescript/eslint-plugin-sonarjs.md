# eslint-plugin-sonarjs

## 用途

関数の認知的複雑度を lint の規則として測る。

## 採用

eslint-plugin-sonarjs の `sonarjs/cognitive-complexity` 規則を、Oxlint の JS プラグインとして `vite.config.ts` の `lint.jsPlugins` に読み込み、エラーにする。しきい値は規則のオプションに置く。手段は [inspection](./inspection.md) にある。JS プラグインが compiler API を読むときの解決は [typescript-compiler-api](./typescript-compiler-api.md) にある。

## 判断基準

Oxlint が認知的複雑度を測るネイティブの規則を持たなくても、リンターを Oxlint 一つに保ったまま `vp check` で判定できること。`switch` を `case` の数によらず一度だけ加点すること。

## 撤回の契機

Oxlint が同じ尺度のネイティブの規則を備えること。Oxlint の JS プラグインが安定版に達すること（設定の互換性を見直す）。eslint-plugin-sonarjs の保守の停止とライセンスの変更。
