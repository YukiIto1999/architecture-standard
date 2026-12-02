## 上限に達した入口は新しい流入を明示的に拒み、受領済みと誤認させない

[bounded-concurrency-backpressure](../concurrency/bounded-concurrency-backpressure.md) の上限に達した入口と内部の queue は、新しい流入を明示的に拒み（HTTP の 429 や 503、queue の nack）、受領を返してから黙って落とさない。
拒否が明示されていれば、呼び出し側は仕事が保存されていないと知り、再送か断念を選べる。

- 強さ: 必須
- 前提: 上限を持つ入口と内部の queue。上限を置くかどうかとその条件は bounded-concurrency-backpressure が持ち、受領の後の仕事の扱いは [dead-letter-exit](./dead-letter-exit.md) が持つ。
- 守るもの: 正しさ。保存できなかった仕事を呼び出し側が受領済みと信じ、再送されずに失われる。
- 引き換え: 拒否は失敗として利用者に見え、呼び出し側に再試行を求める。上限の値は [service-level-objectives](../observability/service-level-objectives.md) の目標と容量から決める。
- 判定:
  - 上限に達した後も受領を返し、仕事を黙って落としている。
  - 拒否を、成功や他の失敗と区別できない形で返している。
