# UUID

## 時刻順の識別子は UUIDv7 で、時刻を含まない公開識別子は UUIDv4 で採番する

時刻順の識別子で採番するキーは UUIDv7 にする。時刻を含まない乱数の公開識別子は UUIDv4 にする。

- 実現する: [identity-keys](../concerns/persistence/identity-keys.md)
- 判定:
  - 時刻順の識別子で採番するキーが、UUIDv7 でない UUID（UUIDv1、UUIDv4）である。
  - 時刻を含まない公開識別子が、UUIDv7 か UUIDv1 である。

### 根拠となる事実

- UUIDv7 は、上位の 48 ビットに Unix エポックからのミリ秒を置き、残りを乱数（か、ミリ秒の内で単調にするカウンター）で埋めた時刻順の値である。UUIDv4 は、版と変種のビットを除く 122 ビットを乱数で埋めた値で、時刻を含まない（[RFC 9562](https://www.rfc-editor.org/rfc/rfc9562.html) §5.4、§5.7、2026-12-15 確認）
