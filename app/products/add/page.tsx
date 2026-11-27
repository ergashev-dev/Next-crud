import Link from "next/link";
import ProductForm from "../../components/ProductForm";

export default function AddProductPage() {
  return (
    <main>
      <Link href="/products" className="link">
        ← Orqaga
      </Link>
      <h1>Yangi mahsulot</h1>
      <ProductForm />
    </main>
  );
}
