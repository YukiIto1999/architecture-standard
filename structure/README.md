# structure

structure は、対象プロジェクトのコードと単位の置き場という手段を置く。
多くは置き場と名前の規約であり、[consistent-patterns](../norms/code/consistent-patterns.md) を実現する。
手段は強さを持たず、各節の「実現する」の規範が強さと前提を持つ。
規範の主張、理由、前提は norms にあり、ここでは言い直さない。

## 地図

ルートは [skeleton](./skeleton.md) の最小の形から始め、前提が成り立った単位だけを足す。次の図はソースの参照の向きを示す。点線は成果物の利用である。

```mermaid
flowchart TB
    T["tests"] --> S["surface / runtime"]
    T --> C["contracts"]
    T --> K["core"]
    T --> L["libs"]
    S --> C
    S --> K
    S --> L
    C --> K
    C --> L
    K --> L
    S -. "成果物を出力" .-> A["デプロイ成果物"]
    D["deploy"] -. "デプロイ対象として利用" .-> A
    R["training"] -. "パッケージを出力" .-> A
```

| 部 | 文書 |
|---|---|
| ルートの形とルートの単位をまたぐ依存 | [skeleton](./skeleton.md) |
| core | [layout](./core/layout.md)、[domain](./core/domain.md)、[application](./core/application.md)、[infrastructure](./core/infrastructure.md)、[composition](./core/composition.md) |
| libs | [layout](./libs/layout.md) |
| contracts | [layout](./contracts/layout.md) |
| surfaces | [README](./surfaces/README.md) |
| runtimes | [README](./runtimes/README.md) |
| deploy | [layout](./deploy/layout.md) |
| tests | [layout](./tests/layout.md) |
| training | [skeleton](./skeleton.md#製品が読むモデルを同じリポジトリで学習するなら学習の工程をルートの-training-に置き製品との境界をバージョンの付いたパッケージだけにする) |

## 部に固有の語

composition、adapters、infrastructure は、複数の部に同じ名のフォルダとして現れ、部ごとに指すものが違う。
意味は、その部の文書の冒頭で定める。ある部の手段を、フォルダの名前が同じというだけで別の部へ当てはめない。

| 語 | 定める文書 |
|---|---|
| composition | [core/layout](./core/layout.md)、[surfaces](./surfaces/README.md)、[runtimes](./runtimes/README.md) |
| adapters | [core/layout](./core/layout.md)、[contracts/adapters](./contracts/adapters.md)、[runtimes](./runtimes/README.md) |
| infrastructure | [core/layout](./core/layout.md)、[libs](./libs/layout.md)、[deploy](./deploy/layout.md) |
