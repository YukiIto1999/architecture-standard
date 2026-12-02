# formation

値、型、不変条件を C# の機構で表す。どの値に型を持たせるかは [modeling](../../principles/modeling/README.md) の規範が決め、ここには C# での形と、そこで規範が破れる兆候だけを書く。生成した契約値の構築は生成器が所有し、[translation](./translation.md) が扱う。

## 型を持たせると決めた値は、非公開の constructor と Result を返す Create で作る

型に持たせる値（[meaning-in-types](../../principles/modeling/meaning-in-types.md) の前提に当たる値）は `sealed record`（参照型）にし、constructor を非公開にして、検証して `Result` を返す static の `Create` だけで作る。一つの値を包む型は [TypeModeling](./typemodeling.md) の `[ValueObject<T>]` で生成してよい。値の変更も検証する操作を通して新しい値を返す。

- 実現する: [meaning-in-types](../../principles/modeling/meaning-in-types.md)、[illegal-states-unrepresentable](../../principles/modeling/illegal-states-unrepresentable.md)
- 前提: 生成器が構築を所有する契約値には効かない。
- 判定:
  - 不変条件を持つ型に、公開の constructor、公開の `init`、位置 record の primary constructor がある。
  - 不変条件を持つ値を `readonly struct` や `record struct` で表し、`default` を拒否する仕組みがない。
  - `with` 式で不変条件に関わる property を書き換えている。

### 例

```csharp
public record Address(string Street, string ZipCode);
```

```csharp
public sealed record Address
{
    public string Street { get; }
    public string ZipCode { get; }
    private Address(string street, string zipCode) => (Street, ZipCode) = (street, zipCode);
    public static Result<Address, AddressFailure> Create(string street, string zipCode) =>
        IsValidZip(zipCode)
            ? Result.Succeeded(new Address(street, zipCode))
            : Result.Failed<AddressFailure>(new AddressFailure.InvalidZip(zipCode));
}
```

前者は primary constructor と `with` で未検証の `Address` を作れる。後者は `Create` だけが値を作る。

## 場合分けを閉じた階層で表し、switch を discard なしで網羅する

場合分けは基底に `[Closed]` を付けた abstract record と、同じ assembly に置く sealed record のバリアントで表す。既定の形は、基底の constructor を非公開にしてバリアントを基底の中にネストする形である。分岐は switch 式で全バリアントを書き、`_` と `default` の arm を置かない。不在は nullable reference types の `?` で表す。外部の型の場合分けは、受け取る adapter で閉じた型へ写してから扱う。

- 実現する: [illegal-states-unrepresentable](../../principles/modeling/illegal-states-unrepresentable.md)
- 前提: 自分たちが所有する場合分けの型。
- 判定:
  - 閉じた型の switch に `_`、`default`、`_ => throw` の arm がある。
  - TYPMOD021 がエラーになっていないか、CS8509 が警告のまま残っている。
  - 基底の assembly の外にバリアントの派生がある。`TypeModeling.Testing` の閉包検査か構造検査で見つける。

### 例

```csharp
var label = account switch { Account.Iban iban => iban.Value, _ => throw new ArgumentOutOfRangeException() };
```

```csharp
[Closed]
public abstract record Account
{
    private Account() { }
    public sealed record Iban(string Value) : Account;
    public sealed record Swift(string Value) : Account;
}

var label = account switch { Account.Iban iban => iban.Value, Account.Swift swift => swift.Value };
```

前者はバリアントを足しても実行時まで漏れに気づかない。後者はバリアントの追加がビルドの失敗になる。

## 自作の class と record class は、閉じた階層の基底を除いて sealed で宣言する

開けるのは、言語や採用したフレームワークが基底型を要求する型（`Exception` の派生など）に限る。

- 実現する: [consistent-patterns](../../principles/construction/consistent-patterns.md)
- 前提: 自作の型。フレームワークや道具が非 sealed を要求する型（proxy を生成する ORM、mock の生成）には効かない。
- 判定: 理由なく `sealed` でない自作の class か record class がある。
