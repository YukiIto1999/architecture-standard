# formation

## 型を持たせると決めた値は、非公開のコンストラクターと、Result を返す Create で作る

型を持たせる値（[meaning-in-types](../../principles/types/meaning-in-types.md) の前提に当たる値）は `sealed record`（参照型）にする。コンストラクターを非公開にし、検証して `Result` を返す静的な `Create` だけで作る。値を包む型は [TypeModeling](./typemodeling.md) で生成してよい。TypeModeling v0.6.0 では `[ValueObject]` の `sealed partial class` か `readonly partial struct` にし、`Create` の代わりに、`Result` を返す公開の静的な `Parse` だけで作る。EffectSystem を使い TypeModeling v0.5.0 に留まる単位では、`[ValueObject<T>]` の `sealed partial record` に下の値を検証する非公開の `Parse` を書き、ジェネレーターが加える `Create` で作る。どちらでも非公開のコンストラクターはジェネレーターが加える。

- 実現する: [meaning-in-types](../../principles/types/meaning-in-types.md)、[illegal-states-unrepresentable](../../principles/types/illegal-states-unrepresentable.md)
- 前提: ジェネレーターが構築を所有する契約値には適用されない。
- 判定:
  - 不変条件を持つ型に、公開のコンストラクター、公開の `init`、位置指定レコードのプライマリコンストラクターがある。
  - 不変条件を持つ値を `readonly struct` や `record struct` で表し、`default` を拒否する仕組みがない。
  - `with` 式で、不変条件に関わるプロパティを書き換えている。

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

前者はプライマリコンストラクターと `with` で未検証の `Address` を作れる。後者は `Create` だけが値を作る。

## レコードが生成する等値、ハッシュ、ToString に任せる範囲と、型が自分で決める範囲を分ける

レコードは、すべてのフィールドを比べる等値、それに合う `GetHashCode`、すべての公開プロパティを並べる `ToString` を生成する。順序は生成しない。
生成された等値に任せてよいのは、すべてのフィールドが業務上の同一性に当たる値に限る。比較キー（[meaning-in-types](../../principles/types/meaning-in-types.md) の正規化したキー）で比べる値は `Equals(T? other)` を自分で書き、同じキーから `GetHashCode` も書く。許容誤差の範囲で近いかを見る比較は推移律を満たさず、ハッシュと両立しない。そのため `Equals` にせず、名前の付いたメソッドにする。`Equals` だけを書くと、等しい二つの値が別のハッシュを持ち、辞書や集合での照合が壊れる。コレクション型のフィールドは参照で比べられるので、要素で比べるなら同じく自分で書く。
順序は、業務上で並びが決まる値（バージョン、日付、同じ通貨の金額）にだけ `IComparable<T>` で一つ実装し、等値と矛盾させない（`CompareTo` が 0 なら `Equals` が真）。並びの決まらない値には実装せず、並べる側がキーを選ぶ。
生成された `ToString` は診断用の表示にだけ使う。外部へ出す形式（API、保存、画面、ファイル名）は、名前の付いた変換メソッドで作る。生成された `ToString` は、プロパティを足すと形が変わり、シークレットや個人の値を持つプロパティも並べる。シークレットを持つ値は封じた型（[sealed-secret-type](../../concerns/secrets/sealed-secret-type.md)）で持ち、生成された表示に中身が出ないようにする。

- 実現する: [meaning-in-types](../../principles/types/meaning-in-types.md)、[sealed-secret-type](../../concerns/secrets/sealed-secret-type.md)
- 前提: レコードで表す値の型。ジェネレーターが構築を所有する契約値には適用されない。
- 判定:
  - レコードに `Equals(T? other)` を書いたが、`GetHashCode` を同じキーで書いていない。
  - 正規化したキーで比べるべき値を、生成された等値のまま比べている。
  - 許容誤差の範囲で近いかを見る比較を、`Equals` で実装している。
  - `IComparable<T>` の結果が 0 のときに、`Equals` が偽になりうる。
  - 外部へ出す形式を、生成された `ToString` から作っているか、その出力を解析している。
  - シークレットの値を、封じた型でなく `string` のプロパティとしてレコードに持っている。

## 場合分けを閉じた階層で表し、`switch` を破棄なしで網羅する

場合分けは、基底に `[Closed]` を付けた `abstract` レコード（C# 15 の単位では `closed` のレコード）と、同じアセンブリに置く `sealed` レコードのバリアントで表す。バリアントは、基底のコンストラクターを非公開にして基底の中にネストする形を先に選び、ネストしないときも基底と同じアセンブリに置く。分岐は `switch` 式で全バリアントを書き、`_` と `default` のアームを置かない。値がないことは null 許容参照型の `?` で表す。外部の型の場合分けは、受け取る adapter で閉じた型へ変換してから扱う。

- 実現する: [illegal-states-unrepresentable](../../principles/types/illegal-states-unrepresentable.md)
- 前提: 自分たちが所有する場合分けの型。
- 判定:
  - 閉じた型の `switch` に `_`、`default`、`_ => throw` のアームがある。
  - TYPMOD021 がエラーになっていないか、CS8509 が警告のまま残っている。
  - 基底のアセンブリの外に、バリアントの派生がある。`TypeModeling.Testing` の閉じた階層の検査か構造検査で見つける。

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

前者はバリアントを足しても、実行時まで漏れに気づかない。後者はバリアントを追加するとビルドが失敗する。

## 自作のクラスとレコードクラスは、閉じた階層の基底を除いて `sealed` で宣言する

`sealed` にしないのは、言語や採用したフレームワークが基底型を要求する型（`Exception` の派生など）に限る。

- 実現する: [consistent-patterns](../../principles/code/consistent-patterns.md)
- 前提: 自作の型。フレームワークやツールが非 `sealed` を要求する型（プロキシを生成する ORM、モックの生成）には適用されない。
- 判定: 理由なく `sealed` でない自作のクラスかレコードクラスがある。
