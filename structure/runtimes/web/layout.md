# web の構造

web は、[viewer](../../surfaces/viewer/layout.md) をブラウザで動かす runtime である。形と語は [runtimes](../README.md) による。

## core を remote で使い、ブラウザの中で動かす要件があるときだけプロセス内の形を使う

adapters は viewer の ui port をブラウザの API で実装し、remote の core を生成した通信クライアントで呼ぶ。composition は adapters を viewer へ注入し、viewer を DOM に mount して起動する。entry と bundler の機構は [languages](../../../languages/) の採用ファイルにある。
offline の要件などで core をブラウザの中で動かすなら、[runtimes](../README.md) のプロセス内の形を使う。

- 実現する: [proportional-mechanisms](../../../principles/construction/proportional-mechanisms.md)、[purpose-driven-ports](../../../principles/separation/purpose-driven-ports.md)
- 判定: ブラウザの中で動く要件の無い core が、bundle に含まれている。
