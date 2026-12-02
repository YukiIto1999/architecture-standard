# formation

Rust で値と型と不変条件を表す手段を置く。
どの値を型にするかは [meaning-in-types](../../principles/modeling/meaning-in-types.md) と [illegal-states-unrepresentable](../../principles/modeling/illegal-states-unrepresentable.md) が決める。公開契約から生成した値の形は [translation](./translation.md) にある。

## 値型は非公開のフィールドと Result を返す構築で作り、包みは前提に当たる値にだけ作る

meaning-in-types の前提に当たる値は、フィールドを非公開にした struct と、不変条件を検証して `Result` を返す構築（`try_new` か `TryFrom`）で表す。検証を通らない構築経路が crate の外に一つも無いときだけ、値を持つこと自体が検証済みの証になる。
一つの値を包む tuple struct は、前提に当たる値（境界を越えて受け渡す識別子、単位つきの量など）にだけ作る。一つのモデルが非公開に持つフィールドの制約は、そのモデルの構築で守り、フィールドごとに包みを作らない。
複数の要素にまたがる不変条件（開始が終了を超えない期間など）は、要素を直接持つ struct の構築で守る。
derive は内部の型が満たす trait に限り、等価の意味が構造の等価と違う型（正規化した値で比べる型など）は `PartialEq` を手で実装する。

- 実現する: [meaning-in-types](../../principles/modeling/meaning-in-types.md)
- 判定:
  - 前提に当たる値の型に、`pub` のフィールド、検証しない `pub fn new`、不変条件を破る `Default` の derive、検証を経ない `Deserialize` の derive のどれかがある。
  - 内部の値を `&mut` で返す accessor があり、検証を経ずに中身を書き換えられる。
  - モデルの非公開フィールドを包むだけで、検証も区別も操作も足さない tuple struct がある。
  - 業務の等価と違う比較をする `PartialEq` を derive している（正規化前の値で比べるなど）。

### 例

```rust
pub struct ShipmentMemo(String);
pub struct Shipment { distance: f64, memo: ShipmentMemo }
```

```rust
#[derive(Debug, Clone, Copy, PartialEq, PartialOrd)]
pub struct Kilometers(f64);

pub struct Shipment { distance: Kilometers, memo: String }

impl Kilometers {
    pub fn try_new(value: f64) -> Result<Self, DistanceError> {
        if value.is_finite() && value >= 0.0 { Ok(Self(value)) } else { Err(DistanceError::OutOfRange) }
    }
}
```

距離は運賃の計算や他のモデルへ渡され、マイルと取り違えうるので包む。メモの長さは `Shipment::try_new` が守り、メモは `Shipment` の外へ単独で渡らないので包まない。

## 場合分けは enum と、ワイルドカードを使わない網羅の match で表す

状態ごとのデータを持つ enum で場合を表し、同じ workspace の enum への match では `_` の枝を使わない。不在は `Option` で表し、番兵値（空文字、`-1`）を使わない。遷移を静的に禁じたい箇所は、状態を型引数に載せる型状態で表してよい。
`#[non_exhaustive]` は、workspace の外の利用者へ semver の互換を約束する crate の型にだけ付ける。同じ workspace の enum に付けると、利用側の match に `_` が要り、variant の追加がコンパイルで見つからなくなる。契約から生成した閉じた enum にも付けない。

- 実現する: [illegal-states-unrepresentable](../../principles/modeling/illegal-states-unrepresentable.md)
- 判定:
  - 状態を `bool` の組か番兵値で表している。
  - 同じ workspace の enum への match が、`_` で残りの variant を受けている（clippy の `wildcard_enum_match_arm` で検出できる）。
  - workspace の内側だけで使う enum か、生成した閉じた enum に `#[non_exhaustive]` が付いている。

### 例

```rust
struct User { active: bool, deleted: bool }
```

```rust
enum UserStatus { Active, Suspended { until: Date }, Deleted }
```

## domain の状態遷移は self を受けて新しい値と起きた事実を返す

domain の遷移は `self`（か `&self`）を受け、遷移後の値とイベントを戻り値で返す。`self` で受ければ遷移前の値は呼び出し側に残らず、clone も要らない。`&mut T` による更新は、infrastructure が所有する状態と、共有も外部からの観測もされない構築途中の値に限る。

- 実現する: [immutable-transformations](../../principles/construction/immutable-transformations.md)
- 前提: domain の集約、値、イベント。
- 判定:
  - domain の型の公開メソッドが、`&mut self` で状態を書き換えている。
  - 遷移が、起きた事実を戻り値に出さずに状態だけを変えている。

### 例

```rust
fn approve(order: &mut Order) { order.status = Status::Approved; }
```

```rust
impl Order {
    pub fn approve(self) -> Result<(Order, OrderApproved), ApprovalError> {
        let event = OrderApproved { order_id: self.id };
        Ok((Order { status: Status::Approved, ..self }, event))
    }
}
```
