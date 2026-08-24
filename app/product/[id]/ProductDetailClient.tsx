"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Plus, Minus, ShoppingBag, ChevronRight } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { useToast } from "@/components/ui/Toast";
import { formatPrice } from "@/lib/format";
import { ProductCard } from "@/components/product/ProductCard";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import type { Product } from "@/lib/data/products";

export function ProductDetailClient({ product, related }: { product: Product; related: Product[] }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(
    Math.max(0, product.variants.findIndex((v) => v.available))
  );
  const [quantity, setQuantity] = useState(1);
  const [imgLoaded, setImgLoaded] = useState(false);
  const { addItem, openCart } = useCartStore();
  const addToast = useToast((s) => s.addToast);

  const selectedVariant = product.variants[selectedVariantIdx] || product.variants[0];
  const isAvailable = selectedVariant?.available !== false;

  const handleAddToCart = () => {
    if (!isAvailable || !selectedVariant) return;
    addItem({
      productId: product.id,
      title: product.title,
      price: selectedVariant.price,
      image: product.images[0],
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
      slug: product.handle,
    }, quantity);
    addToast(`${product.title} added to cart`);
    openCart();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm mb-6" style={{ color: "var(--stone)" }}>
        <Link href="/" className="hover:text-[var(--sage-dark)]">Home</Link>
        <ChevronRight size={14} />
        <Link href={`/shop?cat=${product.categorySlug}`} className="hover:text-[var(--sage-dark)]">
          {product.categorySlug.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase())}
        </Link>
        <ChevronRight size={14} />
        <span className="line-clamp-1" style={{ color: "var(--forest)" }}>{product.title}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {/* Images */}
        <div>
          <div className="relative overflow-hidden rounded-[28px] mb-4" style={{ background: "var(--bone-warm)" }}>
            {!imgLoaded && (
              <div className="absolute inset-0 skeleton-shimmer" style={{ aspectRatio: "1 / 1" }} />
            )}
            <img
              src={product.images[selectedImage]}
              alt={product.title}
              onLoad={() => setImgLoaded(true)}
              className="w-full aspect-square object-cover"
              style={{ opacity: imgLoaded ? 1 : 0, transition: "opacity 0.4s ease" }}
            />
            {product.materials[0] && (
              <span className="material-badge absolute top-4 left-4">{product.materials[0]}</span>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => { setSelectedImage(i); setImgLoaded(false); }}
                  className="w-16 h-16 rounded-2xl overflow-hidden transition-all"
                  style={{
                    border: selectedImage === i ? "2px solid var(--sage)" : "2px solid transparent",
                    opacity: selectedImage === i ? 1 : 0.6,
                  }}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <h1 className="font-display text-3xl font-semibold mb-2" style={{ color: "var(--forest)" }}>
            {product.title}
          </h1>

          <div className="flex items-center gap-3 mb-4">
            <span className="price-tag-curved text-base">{formatPrice(selectedVariant?.price || product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-sm line-through" style={{ color: "var(--stone)" }}>
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>

          <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-secondary)" }}>
            {product.description}
          </p>

          {/* Variants */}
          {product.variants.length > 1 && (
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "var(--sage-dark)" }}>
                {selectedVariant?.material !== "One Size" ? "Material / Size" : "Options"}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v, i) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariantIdx(i)}
                    disabled={!v.available}
                    className="px-4 py-2 rounded-full text-sm font-medium transition-all"
                    style={{
                      background: selectedVariantIdx === i ? "var(--sage)" : "var(--surface)",
                      color: selectedVariantIdx === i ? "var(--bone)" : v.available ? "var(--text)" : "var(--stone)",
                      opacity: v.available ? 1 : 0.4,
                      cursor: v.available ? "pointer" : "not-allowed",
                    }}
                  >
                    {v.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Add to cart */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-2 rounded-full px-3 py-2" style={{ background: "var(--surface)" }}>
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[var(--bone-deep)]"
              >
                <Minus size={14} />
              </button>
              <span className="w-8 text-center font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[var(--bone-deep)]"
              >
                <Plus size={14} />
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={!isAvailable}
              className="btn-brand flex-1 justify-center"
            >
              <ShoppingBag size={18} />
              {isAvailable ? "Add to Cart" : "Sold Out"}
            </button>
          </div>

          {/* Specs */}
          {product.specs && Object.keys(product.specs).length > 0 && (
            <div className="rounded-[24px] p-5 mb-4" style={{ background: "var(--surface)" }}>
              <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: "var(--sage-dark)" }}>
                Specifications
              </p>
              <dl className="space-y-2">
                {Object.entries(product.specs).map(([key, val]) => (
                  <div key={key} className="flex justify-between text-sm">
                    <dt style={{ color: "var(--stone)" }}>{key}</dt>
                    <dd className="font-medium" style={{ color: "var(--forest)" }}>{val}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* SKU + Materials */}
          <div className="flex flex-wrap gap-4 text-xs" style={{ color: "var(--stone)" }}>
            <span>SKU: {product.sku}</span>
            <span>Materials: {product.materials.join(", ")}</span>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16">
          <RevealOnScroll>
            <h2 className="font-display text-2xl font-light mb-6" style={{ color: "var(--forest)" }}>
              You might also like
            </h2>
          </RevealOnScroll>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
