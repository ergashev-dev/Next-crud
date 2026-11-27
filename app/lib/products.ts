export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: "Faol" | "Yangi" | "Tugagan";
};

const initialProducts: Product[] = [
  { id: 1, name: "Minimal stul", category: "Mebel", price: 450000, stock: 24, status: "Faol" },
  { id: 2, name: "Daraxt stol lampasi", category: "Yoritish", price: 280000, stock: 18, status: "Yangi" },
  { id: 3, name: "Keramika vaza", category: "Dekor", price: 175000, stock: 8, status: "Faol" },
  { id: 4, name: "To'qimachilik gilami", category: "Gilam", price: 890000, stock: 0, status: "Tugagan" },
  { id: 5, name: "Yog'och javon", category: "Saqlash", price: 620000, stock: 12, status: "Faol" },
  { id: 6, name: "Linen yostiq", category: "Mato", price: 210000, stock: 31, status: "Yangi" },
];

const storeKey = Symbol.for("nextjs-crud-products");

function getStore(): Product[] {
  const globalStore = globalThis as typeof globalThis & { [storeKey]?: Product[] };
  if (!globalStore[storeKey]) globalStore[storeKey] = initialProducts.map((product) => ({ ...product }));
  return globalStore[storeKey];
}

export const PRODUCT_STATUSES: Product["status"][] = ["Faol", "Yangi", "Tugagan"];

export type ProductFilters = {
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  category?: string;
  status?: string;
};

export function getProducts(): Product[] {
  return getStore().map((product) => ({ ...product }));
}

// Filtrlash faqat backendda bajariladi (qidiruv + narx oralig'i + kategoriya + holat, hammasi AND bilan).
export function queryProducts({
  search = "",
  minPrice = 0,
  maxPrice = Infinity,
  category = "",
  status = "",
}: ProductFilters = {}): Product[] {
  const term = search.trim().toLowerCase();
  return getProducts().filter((product) => {
    const matchesSearch = !term || `${product.name} ${product.category}`.toLowerCase().includes(term);
    const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
    const matchesCategory = !category || product.category === category;
    const matchesStatus = !status || product.status === status;
    return matchesSearch && matchesPrice && matchesCategory && matchesStatus;
  });
}

export function getCategories(): string[] {
  return [...new Set(getStore().map((product) => product.category))].sort((a, b) => a.localeCompare(b));
}

export type ProductInput = Omit<Product, "id">;

// POST va PATCH uchun umumiy tekshiruv. Xato bo'lsa matn qaytaradi.
export function parseProductInput(body: unknown): { value: ProductInput } | { error: string } {
  if (!body || typeof body !== "object") return { error: "So'rov tanasi noto'g'ri." };
  const data = body as Record<string, unknown>;
  const name = String(data.name ?? "").trim();
  const category = String(data.category ?? "").trim();
  const price = Number(data.price);
  const stock = Number(data.stock);
  const status = String(data.status ?? "Faol") as Product["status"];

  if (!name || !category) return { error: "Nom va kategoriya majburiy." };
  if (!Number.isFinite(price) || price < 0) return { error: "Narx 0 yoki undan katta son bo'lishi kerak." };
  if (!Number.isInteger(stock) || stock < 0) return { error: "Zaxira 0 yoki undan katta butun son bo'lishi kerak." };
  if (!PRODUCT_STATUSES.includes(status)) return { error: "Holat noto'g'ri." };

  return { value: { name, category, price, stock, status } };
}

export function getProduct(id: number): Product | undefined {
  return getStore().find((product) => product.id === id);
}

export function addProduct(input: Omit<Product, "id">): Product {
  const store = getStore();
  const product = { ...input, id: store.reduce((max, item) => Math.max(max, item.id), 0) + 1 };
  store.unshift(product);
  return product;
}

export function updateProduct(id: number, input: Omit<Product, "id">): Product | undefined {
  const store = getStore();
  const index = store.findIndex((product) => product.id === id);
  if (index === -1) return undefined;
  store[index] = { id, ...input };
  return store[index];
}

export function deleteProduct(id: number): boolean {
  const store = getStore();
  const index = store.findIndex((product) => product.id === id);
  if (index === -1) return false;
  store.splice(index, 1);
  return true;
}

// GET /api/products javobi
export type ProductsResponse = {
  products: Product[];
  total: number;
  categories: string[];
};
