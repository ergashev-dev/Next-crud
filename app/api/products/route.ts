import { products } from "./data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const search = searchParams.get("search") || "";
  const minPrice = Number(searchParams.get("minPrice")) || 0;
  const maxPrice = Number(searchParams.get("maxPrice")) || Infinity;

  const filtered = products.filter((product) => {
    const matchesTitle = product.title.toLowerCase().includes(search.toLowerCase());
    const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
    return matchesTitle && matchesPrice;
  });

  return Response.json(filtered);
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.title || !(Number(body.price) >= 0)) {
    return Response.json({ message: "Noto'g'ri ma'lumot" }, { status: 400 });
  }

  const product = {
    id: products.length ? Math.max(...products.map((p) => p.id)) + 1 : 1,
    title: String(body.title),
    price: Number(body.price),
  };
  products.push(product);

  return Response.json({ message: "Product created", product }, { status: 201 });
}
