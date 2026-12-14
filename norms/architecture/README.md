# architecture

architecture は、業務のコンテキストと配備の単位をどう切り、単位の間をどうつなぐかを決める規範の群である。
一つの業務操作の成功と確定を一つのコンテキストが決められるように切り、またぐ必要が出たら分割を見直す。

コード（モジュール）の単位の分け方と依存の向きは [modularity](../modularity/README.md)、コンテキストの間の非同期の連携は [messaging](../messaging/README.md)、コミットを分けて進む業務の調整は [workflow](../workflow/README.md) が持つ。

## 規範

- [一つの業務操作の成功と業務の確定は一つのコンテキストが決め、またぐ必要が出たら分割を見直す](./context-relationships.md) — 既定
