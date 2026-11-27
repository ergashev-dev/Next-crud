"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Product = { id: number; title: string; price: number };

export default function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const [title, setTitle] = useState(product?.title ?? "");
  const [price, setPrice] = useState(String(product?.price ?? ""));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    await fetch(product ? `/api/products/${product.id}` : "/api/products", {
      method: product ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, price: Number(price) }),
    });

    router.push("/products");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="Nomi"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Narxi"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        min="0"
        required
      />
      <button>{product ? "Saqlash" : "Qo'shish"}</button>
    </form>
  );
}
