# Chromium

## 用途

extension とその UI を動かす browser-extension の host。

## 採用

Chromium の Manifest V3 と拡張 API。browser-extension を配るプロジェクトに効く。対象の Chrome の版は manifest の `minimum_chrome_version` に置く。実行 context ごとの組み立て、権限とメッセージ、資格情報、認証の取得経路の手段は [publication](./publication.md) にある。手段の根拠の文書は、Chrome の [Stay secure](https://developer.chrome.com/docs/extensions/develop/security-privacy/stay-secure)、[Messaging](https://developer.chrome.com/docs/extensions/develop/concepts/messaging)、[Service worker events](https://developer.chrome.com/docs/extensions/develop/concepts/service-workers/events)、[Storage](https://developer.chrome.com/docs/extensions/reference/api/storage)、[Identity](https://developer.chrome.com/docs/extensions/reference/api/identity) である。

## 判断基準

利用者が選んだ tab の操作を host port で実装でき、拡張ページに viewer を載せられ、実行 context ごとに権限と寿命を分けられること。

## 撤回の契機

manifest の版の変更。利用する拡張 API の廃止や挙動の変更。対象ブラウザの対応範囲の変化。
