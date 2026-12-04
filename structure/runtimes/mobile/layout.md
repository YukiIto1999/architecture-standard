# mobile の構造

mobile は、[viewer](../../surfaces/viewer/layout.md) を mobile の shell で動かす runtime である。形と語は [runtimes](../README.md) による。

## viewer を共有し、ローカルの core は同じプロセスに組み込む

adapters は viewer の ui port を mobile の API で実装する。composition は mobile の shell を構築し、その中で viewer を起動する。
ローカルの core は同じプロセスに組み込み、別プロセスの同梱を前提にしない。別の言語の core は、[埋め込みの surface](../../surfaces/embedded/layout.md) の native ライブラリを同梱し、composition が初期化して protocol へつなぐ。remote の core だけを使うなら、ローカルの core を同梱しない。

- 実現する: [consistent-patterns](../../../principles/construction/consistent-patterns.md)、[proportional-mechanisms](../../../principles/construction/proportional-mechanisms.md)
- 判定:
  - viewer を共有せず、mobile だけの native の UI がある。
  - remote の core だけを使う構成に、ローカルの core が同梱されている。

## OS による中断と強制終了の後は、コミット済みの状態から回復する

offline の要件があるなら、ネットワークを使わずに必要な業務操作、状態の保存、再起動の後の復元が成り立つようにし、組み込みが成り立たないことを remote への切り替えで隠さない。

- 実現する: [crash-tolerance](../../../concerns/lifecycle/crash-tolerance.md)
- 判定: 中断か強制終了の後の再起動で、受け付けた操作か状態が失われる。

## 配るなら、shell、native ライブラリ、その依存物を一組の成果物にし、開発環境の無い端末で確かめる

OS の store を配布の経路に選ぶなら、その提出と更新の条件を満たす。手元での利用でも、OS の署名と実行権限の条件を免れない。対象の OS と CPU ごとに、開発環境の無い端末で起動、業務操作、取り消し、中断からの復帰、強制終了の後の再起動を確かめる。配る場合の署名と更新は [deploy](../../deploy/layout.md) の配布の節による。

- 実現する: [behavioral-safety-net](../../../principles/verification/behavioral-safety-net.md)、[least-privilege](../../../concerns/security/least-privilege.md)
- 判定:
  - 配る成果物の起動と回復を、開発環境のある端末でだけ確かめている。
  - 手元で使うために、OS の署名か実行権限の条件を外している。
