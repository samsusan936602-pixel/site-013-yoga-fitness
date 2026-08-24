"use client";

import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { products } from "@/lib/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Search as SearchIcon } from "lucide-react";

function SearchContent() {
  const params = useSearchParams();
  const q = params.get("q") || "";

  const results = useMemo(() => {
    if (!q) return [];
    const query = q.toLowerCase();
    return products.filter((p) =>
      p.title.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.categorySlug.toLowerCase().includes(query) ||
      p.materials.some((m) => m.toLowerCase().includes(query)) ||
      p.tags.some((t) => t.toLowerCase().includes(query))
    );
  }, [q]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex items-center gap-3 mb-8">
        <SearchIcon size={24} style={{ color: "var(--sage)" }} />
        <h1 className="font-display text-3xl font-light" style={{ color: "var(--forest)" }}>
          {q ? `Results for "${q}"` : "Search"}
        </h1>
      </div>

      {q && (
        <p className="text-sm mb-6" style={{ color: "var(--stone)" }}>
          {results.length} {results.length === 1 ? "product" : "products"} found
        </p>
      )}

      {results.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-lg mb-4" style={{ color: "var(--text-secondary)" }}>
            No products found. Try a different search.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {results.map((p, i) => (
            <RevealOnScroll key={p.id} delay={Math.min(i * 0.05, 0.4)}>
              <ProductCard product={p} />
            </RevealOnScroll>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center" style={{ color: "var(--stone)" }}>Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}
