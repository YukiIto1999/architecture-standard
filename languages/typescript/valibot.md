# valibot

## 用途

公開契約の外の入力と業務の値をスキーマで検証し、型を導出する。

## 採用

valibot。公開契約の値は生成した codec が扱い、valibot のスキーマを同じ契約の第二の検証にしない。手段は [formation](./formation.md) と [translation](./translation.md) にある。

## 判断基準

スキーマから型を導出でき（`v.InferOutput`）、`v.brand` で構造が同じ値に別の名前を持たせられ、Standard Schema V1 に適合して他の道具と相互運用できること。

## 撤回の契機

保守の停止。
