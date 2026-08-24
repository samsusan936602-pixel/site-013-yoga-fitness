"use client";

import { Suspense, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "@/lib/data/products";
import { categories } from "@/config/site";
import { ProductCard } from "@/components/product/ProductCard";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { useState, useMemo } from "react";

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const cat = searchParams.get("cat");
  const [sort, setSort] = useState("featured");

  const filtered = useMemo(() => {
    const result = cat ? products.filter((p) => p.categorySlug === cat) : [...products];
    if (sort === "price-low") result.sort((a, b) => a.price - b.price);
    else if (sort === "price-high") result.sort((a, b) => b.price - a.price);
    return result;
  }, [cat, sort]);

  const activeCat = categories.find((c) => c.slug === cat);

  const handleCatChange = useCallback((slug: string | null) => {
    if (slug) {
      router.push(`/shop?cat=${slug}`);
    } else {
      router.push("/shop");
    }
  }, [router]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm mb-6" style={{ color: "var(--stone)" }}>
        <Link href="/" className="hover:text-[var(--sage-dark)]">Home</Link>
        <span>/</span>
        <span style={{ color: "var(--forest)" }}>{activeCat ? activeCat.name : "Shop All"}</span>
      </nav>

      <RevealOnScroll>
        <h1 className="font-display text-4xl md:text-5xl font-light mb-2" style={{ color: "var(--forest)" }}>
          {activeCat ? activeCat.name : "All Products"}
        </h1>
        <p className="text-sm mb-8" style={{ color: "var(--text-secondary)" }}>
          {activeCat ? activeCat.description : "Mindful gear for every practice"}
        </p>
      </RevealOnScroll>

      {/* Category pills — buttons for instant switch */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => handleCatChange(null)}
          className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300"
          style={{
            background: !cat ? "var(--sage)" : "var(--surface)",
            color: !cat ? "var(--bone)" : "var(--text-secondary)",
          }}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => handleCatChange(c.slug)}
            className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300"
            style={{
              background: cat === c.slug ? "var(--sage)" : "var(--surface)",
              color: cat === c.slug ? "var(--bone)" : "var(--text-secondary)",
            }}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Sort + count */}
      <div className="flex items-center justify-between mb-8">
        <AnimatePresence mode="wait">
          <motion.span
            key={cat || "all"}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            className="text-sm"
            style={{ color: "var(--stone)" }}
          >
            {filtered.length} {filtered.length === 1 ? "product" : "products"}
          </motion.span>
        </AnimatePresence>
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={14} style={{ color: "var(--stone)" }} />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="text-sm bg-transparent border-none outline-none cursor-pointer"
            style={{ color: "var(--text)" }}
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Products grid — AnimatePresence for category transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={cat || "all"}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
        >
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-lg mb-4" style={{ color: "var(--text-secondary)" }}>No products found</p>
              <button onClick={() => handleCatChange(null)} className="btn-brand text-sm">View All Products</button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: Math.min(i * 0.04, 0.3), ease: [0.32, 0.72, 0, 1] }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center" style={{ color: "var(--stone)" }}>Loading...</div>}>
      <ShopContent />
    </Suspense>
  );
}
