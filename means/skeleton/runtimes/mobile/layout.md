# mobile の構造

mobile は、[viewer](../../surfaces/viewer/layout.md) をモバイルのシェルで動かす runtime である。形と語は [runtimes](../README.md) による。

## viewer を共有し、ローカルの core は同じプロセスに組み込む

adapters は viewer の ui port をモバイルの API で実装する。composition はモバイルのシェルを構築し、その中で viewer を起動する。
ローカルの core は同じプロセスに組み込み、別プロセスの同梱を前提にしない。別の言語で書いた core は、[埋め込みの surface](../../surfaces/embedded/layout.md) のネイティブライブラリを同梱し、composition が初期化して protocol へつなぐ。remote の core だけを使うなら、ローカルの core を同梱しない。

- 実現する: [consistent-patterns](../../../../principles/code/consistent-patterns.md)、[proportional-mechanisms](../../../../principles/scope/proportional-mechanisms.md)
- 判定:
  - viewer を共有せず、mobile だけのネイティブの UI がある。
  - remote の core だけを使う構成に、ローカルの core が同梱されている。

## OS による中断と強制終了の後は、コミット済みの状態から回復する

オフラインの要件があるなら、ネットワークを使わずに、必要な業務操作、状態の保存、再起動後の復元ができるようにする。組み込みが機能しないことを、remote への切り替えで隠さない。

- 実現する: [crash-tolerance](../../../../concerns/lifecycle/crash-tolerance.md)
- 判定: 中断か強制終了の後の再起動で、受け付けた操作か状態が失われる。

## 配布するなら、シェル、ネイティブライブラリ、その依存ライブラリを一つの成果物にし、開発環境の無い端末で確かめる

OS のストアを配布経路に選ぶなら、その提出と更新の条件を満たす。手元で使う場合でも、OS の署名と実行権限の条件は免除されない。対象の OS と CPU ごとに、開発環境の無い端末で、起動、業務操作、取り消し、中断からの復帰、強制終了後の再起動を確かめる。配布する場合の署名と更新は [deploy](../../deploy/layout.md) の配布の節による。

- 実現する: [test-scope-by-failure-causes](../../../../principles/test-code/test-scope-by-failure-causes.md)、[least-privilege](../../../../concerns/authorization/least-privilege.md)
- 判定:
  - 配布する成果物の起動と回復を、開発環境のある端末でだけ確かめている。
  - 手元で使うために、OS の署名か実行権限の条件を外している。
