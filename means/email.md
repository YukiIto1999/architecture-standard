# メール

## 送信元の認証は、SPF、DKIM、DMARC の記録で行い、From と揃うドメインの DKIM で署名する

送信を許す経路の一覧は SPF レコード、署名の公開鍵は DKIM の公開鍵、認証に通らないメールの扱いの方針は DMARC ポリシーとして、送信元のドメインの DNS に置く。自前の送信 IP には、正引きと逆引き（PTR レコード）が一致する名前を置く。各送信経路は From のドメインと揃うドメインの DKIM で署名する。
DMARC は、SPF か DKIM のどちらかが成功し、成功したドメインが From のドメインと揃えば合格とする。DKIM で署名しない経路や、委託先が自分のドメインで署名する経路も、From と揃う SPF が成功すれば合格する。揃え方（アライメント）は DMARC ポリシーで、完全に同じドメイン（strict）か同じ組織のドメイン（relaxed）かを選ぶ。メール配信事業者が自分のドメインで DKIM の署名をし、自分のドメインを SPF の対象にする設定では、SPF も DKIM も成功するのに DMARC は合格しない。SPF の対象のドメインだけを From と揃えれば DMARC は合格するが、From と揃う DKIM の署名は欠けたままである。
合否は、受信したメールの Authentication-Results のヘッダーか、DMARC の集計のレポート（rua）で経路ごとに確かめ、全ての経路が合格するまで DMARC ポリシーを `p=none` から `quarantine` か `reject` へ強めない。

- 実現する: [email-sender-authentication](../concerns/notifications/email-sender-authentication.md)
- 判定:
  - 送信元のドメインに、SPF レコード、DKIM の公開鍵、DMARC ポリシーのいずれかが無い。
  - 自前の送信 IP に、正引きと逆引きが一致する PTR レコードが無い。
  - ある送信経路のメールの DMARC が、SPF も DKIM も From のドメインと揃って成功しないために合格していない。
  - ある送信経路のメールの DKIM の署名のドメインが、From のドメインと揃わない。
  - 合格しない正当な経路を残したまま、DMARC ポリシーを `quarantine` か `reject` にしている。

## 宣伝と購読のメールには、ワンクリックの配信停止のヘッダーと本文の停止のリンクを両方付ける

宣伝と購読のメールには、`List-Unsubscribe` と `List-Unsubscribe-Post: List-Unsubscribe=One-Click` のヘッダーを付け、本文にも見える停止のリンクを置く。Gmail の大量送信者の判定は、同じプライマリドメインから個人の Gmail の宛先へ 24 時間に送った数の合計で行われ、サブドメインを分けても合算される。

- 実現する: [promotional-consent](../concerns/notifications/promotional-consent.md)
- 判定:
  - Gmail の大量送信者に当たる送信元の宣伝か購読のメールに、`List-Unsubscribe-Post` のヘッダーと本文の停止のリンクのどちらかが無い。

## 送信元のレピュテーションは、メールボックスプロバイダーの送信者向けのツールで確かめる

Gmail の宛先へ送る送信元は、Postmaster Tools に送信元のドメインを登録し、迷惑メール報告率と、ドメインと IP のレピュテーションを確かめる。

- 実現する: [delivery-feedback](../concerns/notifications/delivery-feedback.md)
- 判定:
  - Gmail の宛先へ大量に送る送信元のドメインが、Postmaster Tools に登録されていない。
