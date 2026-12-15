# TypeScript compiler API

## 用途

構文木と型を読み、依存の向き、公開 API、呼び出しの位置、型アサーション、命名、ドキュメントコメントを検査する構造検査。

## 採用

安定した compiler API を提供するパッケージを、型検査のコンパイラとは別に固定して使う。構造は文字列の検索でなく、構文木とセマンティックモデルから取る。検査の内容は各手段の判定にある。

現行の設定（2026-12-02 確認、typescript 7.0.2、@typescript/typescript6 6.0.2）:

- `typescript` 7.0.2 の `exports` が公開する API は `./unstable/*` だけで、安定した JavaScript の compiler API を持たない。
- `@typescript/typescript6` は従来の API（`lib/typescript.js`）を持ち、`bin` は `tsc6` である。
- `typescript` の名前で compiler API を読む JS プラグインとその推移的な依存のために、`typescript` を `npm:@typescript/typescript6` のエイリアスにする。型検査は TypeScript 7 を別の名前（例: `typescript-native`）でインストールし、その `bin/tsc --noEmit` を呼ぶ。

## 判断基準

呼び出し式のシンボル、呼び出し先の式の型、パラメーターの初期値、分割代入のバインディング要素、型アサーションを取得でき、モジュール指定子を採用している TypeScript の解決規則でファイルへ解決し、型だけのインポートを区別できること。unstable なサブパスの API に依存しないこと。

## 撤回の契機

`@typescript/typescript6` の保守の停止。TypeScript 本体か tsrs が安定した JavaScript の API を提供すること（パッケージの分離をやめる）。
