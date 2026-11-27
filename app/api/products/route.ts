import { NextResponse } from "next/server";
import { addProduct, getCategories, parseProductInput, queryProducts } from "../../lib/products";

function toNumber(value: string | null, fallback: number) {
  if (value === null || value.trim() === "") return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

// GET /api/products?search=stul&minPrice=100000&maxPrice=500000&category=Mebel&status=Faol
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const products = queryProducts({
    search: searchParams.get("search") ?? "",
    minPrice: toNumber(searchParams.get("minPrice"), 0),
    maxPrice: toNumber(searchParams.get("maxPrice"), Infinity),
    category: searchParams.get("category") ?? "",
    status: searchParams.get("status") ?? "",
  });

  return NextResponse.json({
    products,
    total: products.length,
    categories: getCategories(),
  });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON noto'g'ri." }, { status: 400 });
  }

  const parsed = parseProductInput(body);
  if ("error" in parsed) return NextResponse.json({ error: parsed.error }, { status: 400 });

  return NextResponse.json(addProduct(parsed.value), { status: 201 });
}
