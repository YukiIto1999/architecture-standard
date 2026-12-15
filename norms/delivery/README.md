# delivery

delivery は、変更を稼働するシステムの利用者へどう段階的に届け、どの条件で進め、どう止めて戻すかを決める規範のグループである。
成果物のデプロイと振る舞いの公開を分け、影響の範囲をステージごとに広げ、目標の指標で進めるか戻すかを決める。実行中に配る設定とデータも、コードと同じ検証と段階的な公開に載せる。

成果物の出所と改ざんの防止、配った成果物へ修正を届けることは [supply-chain](../supply-chain/README.md)、ロールバックかロールフォワードかと変更の刻み方は [change](../change/README.md)、フラグと設定の分け方は [configuration](../configuration/README.md)、進退の判断に使う目標は [reliability](../reliability/README.md) が扱う。
デプロイ先へ反映する構成は [structure/deploy](../../structure/deploy/layout.md)、リリースの順序は [process/release](../../process/release.md) にある。

## 規範

<!-- generated:begin -->

| 規範 | 強さ | 前提 |
|---|---|---|
| [変更はデプロイと公開を分け、影響を受ける範囲を段階的に広げ、各ステージで目標の指標を見て進めるか戻すかを決める](./progressive-exposure.md) | 既定 | `寿命: 継続する` で、`利用者: 特定の人 / 不特定多数` が使うシステムへ変更を反映する場合。 |
| [実行中のシステムへ配る設定とデータは、コードと同じ検証と段階的な公開に載せ、読む側は不正なバージョンを拒んで前のバージョンで動き続ける](./runtime-config-rollout.md) | 既定 | 実行中のシステムへ、成果物とは別の経路で設定かデータを配るシステム。 |

<!-- generated:end -->
