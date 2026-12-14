## 上流の再配送に頼れない受信は、payload を consumer のデータストアにコミットしてから受領を返す

上流が再配送しないか、上流の保持が処理より先に切れるなら、受領を返した後の停止で仕事が失われる。
受信した payload を consumer のデータストア（inbox）にコミットしてから上流へ受領（ack）を返し、処理は保存した項目から行う。署名を持つ受信（webhook）は、inbox へコミットする前に確かめる（[authenticated-webhooks](../security/authenticated-webhooks.md)）。
項目を完了にするのは、処理の結果と処理済みの記録（[durable-inbox](../idempotency/durable-inbox.md)）のコミットの後に限る。
inbox が満杯のときの拒否は [admission-control](../resilience/admission-control.md) に従う。

- 強さ: 既定
- 前提: 受領を返した仕事を失えない消費で、上流の再配送に頼れないこと（再配送しない webhook、保持期間の短い broker、ack の期限より長い処理、プロセスの中の queue）。非適用: 上流が処理の完了まで ack を待って再配送する消費。
- 引き換え: inbox が上流の保持の責任（保管、刈り取り、満杯の扱い）を引き継ぐ。
- 実現する: [dead-letter-exit](./dead-letter-exit.md)
- 判定:
  - payload を inbox にコミットする前に上流へ ack を返す。
  - 処理の結果をコミットする前に、inbox の項目を完了にする。
