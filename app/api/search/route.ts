import { NextRequest, NextResponse } from "next/server";
import { products } from "@/lib/data/products";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "";

  if (!q) return NextResponse.json([]);

  const query = q.toLowerCase();
  const results = products.filter((p) =>
    p.title.toLowerCase().includes(query) ||
    p.description.toLowerCase().includes(query) ||
    p.categorySlug.toLowerCase().includes(query) ||
    p.materials.some((m) => m.toLowerCase().includes(query))
  );

  return NextResponse.json(results);
}
