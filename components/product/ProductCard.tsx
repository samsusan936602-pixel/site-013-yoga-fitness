"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useCartStore } from "@/lib/store/cart";
import { useToast } from "@/components/ui/Toast";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/data/products";

export function ProductCard({ product }: { product: Product }) {
  const [hovered, setHovered] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const addItem = useCartStore((s) => s.addItem);
  const addToast = useToast((s) => s.addToast);

  const availableVariant = product.variants.find((v) => v.available);
  const isSoldOut = !availableVariant;

  const primaryImage = product.images[0] || "";
  const secondaryImage = product.images[1] || "";

  // Fix: check if image already loaded (cached) before React mounts onLoad handler
  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setImgLoaded(true);
    }
  }, []);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!availableVariant) return;
    addItem({
      productId: product.id,
      title: product.title,
      price: availableVariant.price,
      image: product.images[0],
      variantId: availableVariant.id,
      variantTitle: availableVariant.title,
      slug: product.handle,
    });
    addToast(`${product.title} added to cart`);
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="h-full flex flex-col group"
    >
      <Link
        href={`/product/${product.id}`}
        className="h-full flex flex-col"
      >
        {/* Image Container */}
        <div
          className="relative overflow-hidden mb-3"
          style={{
            borderRadius: "24px 24px 24px 4px",
            background: "var(--bone-warm)",
          }}
        >
          {/* Material Badge */}
          {product.materials[0] && (
            <span className="material-badge absolute top-3 left-3 z-10">
              {product.materials[0]}
            </span>
          )}

          {/* Skeleton overlay — fades out when loaded, doesn't block image */}
          {!imgLoaded && !imgError && (
            <div className="absolute inset-0 skeleton-shimmer z-[5]" style={{ aspectRatio: "1 / 1" }} />
          )}

          {/* Error fallback */}
          {imgError && (
            <div className="flex items-center justify-center" style={{ aspectRatio: "1 / 1", background: "var(--bone-deep)" }}>
              <span className="text-xs" style={{ color: "var(--stone)" }}>Image unavailable</span>
            </div>
          )}

          {/* Sold Out overlay */}
          {isSoldOut && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40">
              <span
                className="px-4 py-1.5 rounded-full text-sm font-semibold"
                style={{ background: "var(--bone)", color: "var(--forest)" }}
              >
                Sold Out
              </span>
            </div>
          )}

          {!imgError && primaryImage && (
            <img
              ref={imgRef}
              src={primaryImage}
              alt={product.title}
              loading="eager"
              width={600}
              height={600}
              onLoad={() => setImgLoaded(true)}
              onError={() => { setImgError(true); setImgLoaded(true); }}
              className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-105"
              style={{ borderRadius: "24px 24px 24px 4px" }}
            />
          )}

          {/* Hover second image */}
          {secondaryImage && !imgError && (
            <img
              src={secondaryImage}
              alt={product.title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}

          {/* Quick Add */}
          {!isSoldOut && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={hovered ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
              onClick={handleQuickAdd}
              className="absolute bottom-3 right-3 z-10 w-10 h-10 rounded-full flex items-center justify-center shadow-lg"
              style={{ background: "var(--sage)", color: "var(--bone)" }}
              aria-label={`Add ${product.title} to cart`}
            >
              <Plus size={18} />
            </motion.button>
          )}
        </div>

        {/* Title */}
        <h3
          className="text-sm font-medium line-clamp-2 mb-1"
          style={{ color: "var(--forest)" }}
        >
          {product.title}
        </h3>

        {/* Specs preview */}
        {product.specs && Object.keys(product.specs).length > 0 && (
          <p className="text-xs mb-2" style={{ color: "var(--stone)" }}>
            {Object.values(product.specs).slice(0, 2).join(" · ")}
          </p>
        )}

        {/* Price */}
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="price-tag-curved">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <span className="text-xs line-through" style={{ color: "var(--stone)" }}>
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
