import { NextResponse } from "next/server";
import { deleteProduct, getProduct, parseProductInput, updateProduct } from "../../../lib/products";

type Context = { params: Promise<{ id: string }> };

const notFound = () => NextResponse.json({ error: "Mahsulot topilmadi." }, { status: 404 });

export async function GET(_request: Request, { params }: Context) {
  const { id } = await params;
  const product = getProduct(Number(id));
  return product ? NextResponse.json(product) : notFound();
}

export async function PATCH(request: Request, { params }: Context) {
  const { id } = await params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON noto'g'ri." }, { status: 400 });
  }

  const parsed = parseProductInput(body);
  if ("error" in parsed) return NextResponse.json({ error: parsed.error }, { status: 400 });

  const product = updateProduct(Number(id), parsed.value);
  return product ? NextResponse.json(product) : notFound();
}

export async function DELETE(_request: Request, { params }: Context) {
  const { id } = await params;
  return deleteProduct(Number(id)) ? NextResponse.json({ success: true }) : notFound();
}
