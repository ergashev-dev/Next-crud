import { Suspense } from "react";
import { headers } from "next/headers";
import ProductManager from "./components/ProductManager";
import type { ProductsResponse } from "./lib/products";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

const FILTER_KEYS = ["search", "minPrice", "maxPrice", "category", "status"] as const;

async function getProducts(query: string): Promise<ProductsResponse> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "http";

  const res = await fetch(`${protocol}://${host}/api/products${query ? `?${query}` : ""}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Mahsulotlarni yuklab bo'lmadi.");
  return res.json();
}

async function Products({ searchParams }: { searchParams: SearchParams }) {
  const raw = await searchParams;

  // URL'dagi filtrlarni o'qib, o'sha parametrlar bilan backendga so'rov yuboramiz.
  const params = new URLSearchParams();
  const filters = { search: "", minPrice: "", maxPrice: "", category: "", status: "" };
  for (const key of FILTER_KEYS) {
    const value = raw[key];
    const single = Array.isArray(value) ? value[0] : value;
    if (single) {
      params.append(key, single);
      filters[key] = single;
    }
  }

  const data = await getProducts(params.toString());

  return (
    <ProductManager
      products={data.products}
      total={data.total}
      categories={data.categories}
      filters={filters}
    />
  );
}

export default function Home({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<main className="page"><p className="loading">Yuklanmoqda...</p></main>}>
      <Products searchParams={searchParams} />
    </Suspense>
  );
}
