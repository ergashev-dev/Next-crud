import Link from "next/link";
import DeleteButton from "../components/DeleteButton";
import type { Product } from "../api/products/data";

async function getProducts(search: string, minPrice: string, maxPrice: string) {
  const params = new URLSearchParams();

  if (search) params.append("search", search);
  if (minPrice) params.append("minPrice", minPrice);
  if (maxPrice) params.append("maxPrice", maxPrice);

  const res = await fetch(
    `http://localhost:3000/api/products?${params.toString()}`,
    { cache: "no-store" }
  );

  return res.json();
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{
    search?: string;
    minPrice?: string;
    maxPrice?: string;
  }>;
}) {
  const { search = "", minPrice = "", maxPrice = "" } = await searchParams;
  const products: Product[] = await getProducts(search, minPrice, maxPrice);

  return (
    <main>
      <div className="top">
        <h1>Mahsulotlar</h1>
        <Link href="/products/add" className="button">
          Qo'shish
        </Link>
      </div>

      <form className="filters">
        <input type="text" name="search" placeholder="Qidirish..." defaultValue={search} />
        <input type="number" name="minPrice" placeholder="Min narx" defaultValue={minPrice} />
        <input type="number" name="maxPrice" placeholder="Max narx" defaultValue={maxPrice} />
        <button>Filtrlash</button>
        <Link href="/products" className="link">
          Tozalash
        </Link>
      </form>

      <p className="count">{products.length} ta mahsulot</p>

      {products.length === 0 ? (
        <p>Mahsulot topilmadi</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Nomi</th>
              <th>Narxi</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>
                  <Link href={`/products/${product.id}`}>{product.title}</Link>
                </td>
                <td>{product.price.toLocaleString("en-US")} so'm</td>
                <td className="actions">
                  <Link href={`/products/edit/${product.id}`} className="link">
                    Tahrirlash
                  </Link>
                  <DeleteButton id={product.id} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
