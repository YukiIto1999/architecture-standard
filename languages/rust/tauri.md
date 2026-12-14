# Tauri

## 用途

利用者の端末で viewer を内蔵の webview に載せる desktop と mobile の host。

## 採用

Tauri を既定にする。前提は、利用者の端末で動く desktop か mobile の viewer を持つこと。
core の言語は host と独立に [実装言語の選択](../selection.md) で決める。core の組み込み方や remote への接続は [desktop](../../structure/runtimes/desktop/layout.md) と [mobile](../../structure/runtimes/mobile/layout.md) が定める。
IPC のコマンドの認証境界と自動更新は [publication](./publication.md)、native ライブラリとの接続は [connection](./connection.md) の FFI の規律が扱う。
webview の runtime は wry の runtime crate を組立点で一つだけ選ぶ。
IPC の入出力は [structure/contracts/protocol](../../structure/contracts/protocol.md) に従い、両端で同じ正本から生成した型と codec を使う。
Tauri は描画のエンジンを同梱せず、OS の webview を使う。同じ viewer を載せられても、対象の OS ごとにエンジンと版が違う。そこで viewer が使う web の機能を、対象の OS ごとに支える最も古い webview の版で確かめ（対象の OS の版の下限を決め、その版のエンジンで受入の検査を通す）、足りない機能は viewer の側で代わりの実装を持つか、対象の OS の版の下限を上げる。
それでも対象の OS の webview で要る機能（描画の API、codec など）を満たせないときに限り、エンジンを同梱する host（Chromium を同梱する Electron など）を比べる。同梱は OS の間で同じエンジンの挙動を得る代わりに、成果物の大きさと、エンジンの安全の修正を自分の配布で追い続ける費用を負う。

現行の設定（2026-12-15 確認、Tauri の Webview Versions の文書）: Windows は WebView2（Chromium、自己更新し、Windows 11 に同梱）、macOS と iOS は WKWebView（OS の更新で更新され、支えが終わった macOS では更新されない）、Linux は webkit2gtk（版は distribution ごとに異なる）、Android は更新できるシステムの WebView（提供元は端末で異なりうる）を使う。

## 判断基準

- 対象のすべての OS と mobile で、同じ viewer を内蔵の webview に載せられること。対象の OS ごとの最も古い webview の版で、viewer の受入の検査が通ること。
- core の組込、別の process の同梱、remote への接続を、生成した契約で使い分けられること。
- 対象の OS で、host、runtime、使う plugin が成り立つ一組に固定できること。

## 撤回の契機

- 保守の停止。
- 対象の OS か mobile の webview の対応の終了。
- 次の major（3.x）の安定版の到達。
