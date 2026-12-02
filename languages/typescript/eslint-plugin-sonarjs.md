# eslint-plugin-sonarjs

## 用途

関数の cognitive complexity を lint の規則として測る。

## 採用

eslint-plugin-sonarjs の `sonarjs/cognitive-complexity` 規則を、oxlint の JS plugin として `vite.config.ts` の `lint.jsPlugins` に読み込み、エラーにする。しきい値は規則の option に置く。手段は [inspection](./inspection.md) にある。JS plugin が compiler API を読むときの解決は [typescript-compiler-api](./typescript-compiler-api.md) にある。

## 判断基準

oxlint が cognitive complexity の native の規則を持たない中で、linter を oxlint 一つに保ったまま `vp check` で判定できること。switch を case の数によらず一度だけ加点すること。

## 撤回の契機

oxlint が同じ尺度の native の規則を持つこと。oxlint の JS plugin の安定版の到達（設定の互換を見直す）。eslint-plugin-sonarjs の保守の停止とライセンスの変更。
