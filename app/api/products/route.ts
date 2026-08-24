import { NextRequest, NextResponse } from "next/server";
import { products } from "@/lib/data/products";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const sort = searchParams.get("sort");
  const category = searchParams.get("category");
  const limit = searchParams.get("limit");

  let result = [...products];

  if (id) {
    const product = products.find((p) => p.id === id);
    return product
      ? NextResponse.json(product)
      : NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (category) result = result.filter((p) => p.categorySlug === category);

  if (sort === "price-low") result.sort((a, b) => a.price - b.price);
  else if (sort === "price-high") result.sort((a, b) => b.price - a.price);

  if (limit) result = result.slice(0, parseInt(limit, 10));

  return NextResponse.json(result);
}
