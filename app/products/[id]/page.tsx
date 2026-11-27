import Link from "next/link";
import { notFound } from "next/navigation";

async function getProduct(id: string) {
  const res = await fetch(`http://localhost:3000/api/products/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) notFound();

  return res.json();
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  return (
    <main>
      <Link href="/products" className="link">
        ← Orqaga
      </Link>
      <h1>{product.title}</h1>
      <h2>{product.price.toLocaleString("en-US")} so'm</h2>
    </main>
  );
}
