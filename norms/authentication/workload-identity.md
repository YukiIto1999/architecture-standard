## サービス間の呼び出しは、基盤が発行する短命の workload の識別子で呼び出し元を特定する

サービスやジョブが互いを呼ぶとき、呼び出し元は、基盤（Kubernetes の service account、cloud の workload identity、SPIFFE）が実行環境の証明に基づいて発行する短命の資格情報で示し、受け手はそれで呼び出し元の workload を特定してから認可する（[default-deny](../authorization/default-deny.md)）。
共有の静的な secret（固定の API key、全サービス共通の token）は、漏れると失効まで誰でも呼び出し元になりすませ、どのサービスが呼んだかも区別できない。静的な secret を避けられないときは、呼び出し元ごとに分け、保管と更新を [secret-storage](../secrets/secret-storage.md) と [secret-lifecycle](../secrets/secret-lifecycle.md) に従わせる。外部の資源へ書く CI と配備の経路の資格情報は [short-lived-credentials](../secrets/short-lived-credentials.md) が持つ。
資格情報は、鍵に結び付く形（mTLS の証明書、鍵の所持を示す token）を、提示するだけで使える bearer token より優先する。利用者に代わって呼ぶときは、workload の識別とは別に、利用者の主体を呼び出しの連鎖で運ぶ（[delegated-operations](../authorization/delegated-operations.md)）。

- 強さ: 既定
- 前提: `呼び出し元: 別のプロセスか計算機がある` の系で、複数のサービス、ジョブ、プロセスがネットワーク越しに互いを呼ぶもの。同じプロセスの中の呼び出しと、手元の一つの計算機で所有者だけが動かす道具は非適用。
- 引き換え: 識別子を発行する基盤（mesh、identity の発行の仕組み）の導入と運用の費用を受け入れる。基盤が無い小さな配置では、呼び出し元ごとの静的な secret と短い更新の周期で代える。
- 判定:
  - サービス間の呼び出しが、複数の呼び出し元で共有する静的な secret で認証されている。
  - 受け手が呼び出し元の workload を特定せず、ネットワークの位置（同じ VPC、内部の IP）だけで信頼している。
  - 長く動く workload の資格情報に期限が無いか、更新の仕組みが無い。

### 依る事実

- IETF の WIMSE の architecture の draft は、workload が事前に配った長命の secret に頼らず、実行環境を証明する基盤の仕組みから短命の資格情報を得る形を述べ、bearer の資格情報は通信やログから漏れやすく、鍵に結び付く資格情報は認証で鍵を明かさないので漏れにくいとする。標準化の途中の文書である（draft-ietf-wimse-arch-09 §3、§4.4、https://datatracker.ietf.org/doc/draft-ietf-wimse-arch/ 、2026-12-15 確認）
