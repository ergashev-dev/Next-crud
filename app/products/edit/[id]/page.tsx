import Link from "next/link";
import { notFound } from "next/navigation";
import ProductForm from "../../../components/ProductForm";

async function getProduct(id: string) {
  const res = await fetch(`http://localhost:3000/api/products/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) notFound();

  return res.json();
}

export default async function EditProductPage({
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
      <h1>Tahrirlash</h1>
      <ProductForm product={product} />
    </main>
  );
}
