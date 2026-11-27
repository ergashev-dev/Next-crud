export type Product = {
  id: number;
  title: string;
  price: number;
};

const store = globalThis as typeof globalThis & { products?: Product[] };

export const products: Product[] = (store.products ??= [
  { id: 1, title: "Minimal stul", price: 450000 },
  { id: 2, title: "Stol lampasi", price: 280000 },
  { id: 3, title: "Keramika vaza", price: 175000 },
  { id: 4, title: "Gilam", price: 890000 },
  { id: 5, title: "Yog'och javon", price: 620000 },
  { id: 6, title: "Linen yostiq", price: 210000 },
]);
