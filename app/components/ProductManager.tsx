"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import FilterBar, { type Filters } from "./FilterBar";
import type { Product } from "../lib/products";

function formatPrice(price: number) {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

type Props = {
  products: Product[];
  total: number;
  categories: string[];
  filters: Filters;
};

export default function ProductManager({ products, total, categories, filters }: Props) {
  const router = useRouter();
  const [editing, setEditing] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const openForm = (product: Product | null) => {
    setError("");
    setEditing(product);
    setShowForm(true);
  };

  const closeForm = () => {
    setEditing(null);
    setShowForm(false);
    setError("");
  };

  // Create (POST) va Update (PATCH) — backend API orqali.
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const payload = {
      name: String(data.get("name") ?? ""),
      category: String(data.get("category") ?? ""),
      price: Number(data.get("price")),
      stock: Number(data.get("stock")),
      status: String(data.get("status") ?? "Faol"),
    };

    setSaving(true);
    setError("");
    try {
      const res = await fetch(editing ? `/api/products/${editing.id}` : "/api/products", {
        method: editing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error ?? "Saqlashda xatolik.");
      closeForm();
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Saqlashda xatolik.");
    } finally {
      setSaving(false);
    }
  }

  // Delete (DELETE)
  async function handleDelete(product: Product) {
    if (!window.confirm(`"${product.name}" o'chirilsinmi?`)) return;
    const res = await fetch(`/api/products/${product.id}`, { method: "DELETE" });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      window.alert(body.error ?? "O'chirishda xatolik.");
      return;
    }
    router.refresh();
  }

  return (
    <main className="page">
      <header className="header">
        <div>
          <h1>Mahsulotlar</h1>
          <p>{total} ta</p>
        </div>
        <button className="btn" onClick={() => openForm(null)}>Yangi mahsulot</button>
      </header>

      <FilterBar filters={filters} categories={categories} />

      {products.length === 0 ? (
        <p className="empty">Mahsulot topilmadi</p>
      ) : (
        <table>
          <thead>
            <tr><th>Nomi</th><th>Kategoriya</th><th>Narx</th><th>Zaxira</th><th>Holat</th><th /></tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td className="name">{product.name}</td>
                <td className="muted">{product.category}</td>
                <td>{formatPrice(product.price)} so‘m</td>
                <td className="muted">{product.stock}</td>
                <td className="muted">{product.status}</td>
                <td>
                  <div className="rowActions">
                    <button className="link" onClick={() => openForm(product)}>Tahrirlash</button>
                    <button className="link danger" onClick={() => handleDelete(product)}>O‘chirish</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {showForm && (
        <div className="backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeForm(); }}>
          <section className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
            <h2 id="form-title">{editing ? "Mahsulotni tahrirlash" : "Yangi mahsulot"}</h2>
            <form onSubmit={handleSubmit} className="form">
              <label>Nomi<input className="field" name="name" defaultValue={editing?.name} required /></label>
              <div className="row2">
                <label>Kategoriya<input className="field" name="category" defaultValue={editing?.category} required /></label>
                <label>Narx (so‘m)<input className="field" name="price" type="number" min="0" defaultValue={editing?.price} required /></label>
              </div>
              <div className="row2">
                <label>Zaxira<input className="field" name="stock" type="number" min="0" step="1" defaultValue={editing?.stock} required /></label>
                <label>Holat<select className="field" name="status" defaultValue={editing?.status || "Faol"}><option>Faol</option><option>Yangi</option><option>Tugagan</option></select></label>
              </div>
              {error && <p className="error" role="alert">{error}</p>}
              <div className="formActions">
                <button type="button" className="btn ghost" onClick={closeForm}>Bekor qilish</button>
                <button className="btn" type="submit" disabled={saving}>{saving ? "Saqlanmoqda..." : "Saqlash"}</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}
