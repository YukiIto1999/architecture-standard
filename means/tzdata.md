# tz database

## 予定の地域は tz database の Area/Location の名で持ち、略称や固定のオフセットで代えない

現地の時刻で決めた予定の地域は、`Asia/Tokyo`、`America/New_York` のような tz database の Area/Location の名で持つ。
`JST`、`EST` のような略称は複数の地域で別の意味に使われ、夏時間の有無を表さないので、地域の名の代わりにしない。
`+09:00` のような固定のオフセットと `Etc/GMT-9` のような固定のオフセットの名は、規則の変更を追わないので、現地の時刻で決めた予定の地域に使わない。
tz database は改名した古い名を新しい名への別名として残すので、受け取った名は別名を解いた名で比べる。

- 実現する: [future-local-times](../concerns/time/future-local-times.md)
- 判定:
  - 現地の時刻で決めた予定の地域を、略称か固定のオフセットで持っている。
  - 同じ地域の古い名と新しい名を、別の地域として扱っている。

## 時刻の規則のコピーごとに tzdata のバージョンを観測できるようにする

変換を行う箇所ごとに、使う tzdata のバージョンを読み出して、ログか健全性の確認の応答に出す。
OS のコピーは `/usr/share/zoneinfo/tzdata.zi` の先頭の `# version` の行で、Node.js のランタイムが持つコピーは `process.versions.tz` で読める。
ランタイムが組み込んだコピーと OS のコピーは別々に更新されるので、両方を使う箇所ではそれぞれのバージョンを出す。

- 実現する: [tz-rules-updates](../concerns/time/tz-rules-updates.md)
- 判定:
  - 変換を行う箇所の tzdata のバージョンを、ログか応答から読み出せない。
  - ランタイムが組み込んだコピーと OS のコピーの両方を使う箇所が、OS のコピーのバージョンだけを出している。
