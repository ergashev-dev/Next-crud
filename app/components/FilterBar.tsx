"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

export type Filters = {
  search: string;
  minPrice: string;
  maxPrice: string;
  category: string;
  status: string;
};

const STATUSES = ["Faol", "Yangi", "Tugagan"];
const EMPTY: Filters = { search: "", minPrice: "", maxPrice: "", category: "", status: "" };

function buildQuery(filters: Filters) {
  const params = new URLSearchParams();
  (Object.keys(filters) as (keyof Filters)[]).forEach((key) => {
    const value = filters[key].trim();
    if (value) params.append(key, value);
  });
  return params.toString();
}

export default function FilterBar({ filters, categories }: { filters: Filters; categories: string[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [values, setValues] = useState<Filters>(filters);

  const currentQuery = buildQuery(filters);
  const nextQuery = buildQuery(values);

  // Yozish to'xtagach (350ms) URL yangilanadi -> server backenddan yangi natija oladi.
  useEffect(() => {
    if (nextQuery === currentQuery) return;
    const timer = setTimeout(() => {
      startTransition(() => {
        router.replace(nextQuery ? `/?${nextQuery}` : "/", { scroll: false });
      });
    }, 350);
    return () => clearTimeout(timer);
  }, [nextQuery, currentQuery, router]);

  const set = (key: keyof Filters) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setValues((prev) => ({ ...prev, [key]: event.target.value }));

  return (
    <div className={`filters${isPending ? " pending" : ""}`}>
      <input className="field grow" value={values.search} onChange={set("search")} placeholder="Qidirish..." aria-label="Qidirish" />
      <input className="field num" type="number" min="0" value={values.minPrice} onChange={set("minPrice")} placeholder="Min narx" aria-label="Minimal narx" />
      <input className="field num" type="number" min="0" value={values.maxPrice} onChange={set("maxPrice")} placeholder="Max narx" aria-label="Maksimal narx" />
      <select className="field" value={values.category} onChange={set("category")} aria-label="Kategoriya">
        <option value="">Kategoriya</option>
        {categories.map((category) => <option key={category} value={category}>{category}</option>)}
      </select>
      <select className="field" value={values.status} onChange={set("status")} aria-label="Holat">
        <option value="">Holat</option>
        {STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
      </select>
      {nextQuery !== "" && <button type="button" className="btn ghost" onClick={() => setValues(EMPTY)}>Tozalash</button>}
    </div>
  );
}
