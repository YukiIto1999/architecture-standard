# Tauri

## 用途

利用者の端末で viewer を内蔵の WebView に載せる、デスクトップとモバイル向けの host。

## 採用

Tauri を既定にする。前提は、利用者の端末で動くデスクトップかモバイルの viewer があること。
core の言語は host と独立に [実装言語の選択](../selection.md) で決める。core の組み込み方とリモートへの接続は [desktop](../../structure/runtimes/desktop/layout.md) と [mobile](../../structure/runtimes/mobile/layout.md) が定める。
IPC コマンドの認証境界と自動更新は [publication](./publication.md) が、ネイティブライブラリとの接続は [connection](./connection.md) の FFI の規律が扱う。
WebView のランタイムは、wry のランタイムクレートをコンポジションルートで一つだけ選ぶ。
IPC の入出力は [structure/contracts/protocol](../../structure/contracts/protocol.md) に従い、両端で同じ正本から生成した型と codec を使う。
Tauri は描画エンジンを同梱せず、OS の WebView を使う。同じ viewer を載せられても、対象 OS ごとにエンジンとバージョンが違う。そこで、viewer が使う Web の機能を、対象 OS ごとにサポートする最も古い WebView のバージョンで確かめる（対象 OS のバージョンの下限を決め、そのバージョンのエンジンで受入テストを通す）。足りない機能は、viewer の側で代替の実装を用意するか、対象 OS のバージョンの下限を上げる。
それでも対象 OS の WebView で必要な機能（描画の API、codec など）を満たせないときに限り、エンジンを同梱する host（Chromium を同梱する Electron など）を比較する。同梱すると OS 間で同じエンジンの挙動を得られる代わりに、成果物が大きくなり、エンジンのセキュリティ修正を自分の配布で追い続けるコストがかかる。

現行の設定（2026-12-15 確認、Tauri の Webview Versions の文書）: Windows は WebView2（Chromium、自己更新し、Windows 11 に同梱）、macOS と iOS は WKWebView（OS の更新で更新され、サポートが終了した macOS では更新されない）、Linux は webkit2gtk（バージョンはディストリビューションごとに異なる）、Android は更新可能なシステムの WebView（提供元は端末によって異なりうる）を使う。

## 判断基準

- 対象のすべての OS とモバイルで、同じ viewer を内蔵の WebView に載せられること。対象 OS ごとの最も古い WebView のバージョンで、viewer の受入テストが通ること。
- core の組み込み、別プロセスの同梱、リモートへの接続を、生成した契約で使い分けられること。
- 対象 OS ごとに、host、ランタイム、使用するプラグインを、動作する組み合わせに固定できること。

## 撤回の契機

- 保守の停止。
- 対象 OS かモバイルの WebView のサポート終了。
- 次のメジャーバージョン（3.x）の安定版のリリース。
