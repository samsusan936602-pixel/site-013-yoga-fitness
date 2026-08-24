"use client";

import Link from "next/link";
import { useCartStore } from "@/lib/store/cart";
import { formatPrice } from "@/lib/format";
import { ShoppingBag, Plus, Minus, Trash2 } from "lucide-react";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal } = useCartStore();
  const total = subtotal();

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <ShoppingBag size={56} className="mx-auto mb-4" style={{ color: "var(--stone)" }} />
        <h1 className="font-display text-3xl font-light mb-2" style={{ color: "var(--forest)" }}>
          Your cart is empty
        </h1>
        <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
          Find gear for your practice
        </p>
        <Link href="/shop" className="btn-brand">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <RevealOnScroll>
        <h1 className="font-display text-4xl font-light mb-8" style={{ color: "var(--forest)" }}>
          Your cart
        </h1>
      </RevealOnScroll>

      <div className="space-y-3 mb-8">
        {items.map((item) => (
          <div key={item.variantId} className="flex gap-4 p-4 rounded-[24px]" style={{ background: "var(--surface)" }}>
            <img src={item.image} alt={item.title} className="w-20 h-20 rounded-2xl object-cover shrink-0" />
            <div className="flex-1">
              <Link href={`/product/${item.productId}`}>
                <h3 className="text-sm font-medium mb-1" style={{ color: "var(--forest)" }}>{item.title}</h3>
              </Link>
              <p className="text-xs mb-2" style={{ color: "var(--stone)" }}>{item.variantTitle}</p>
              <div className="flex items-center gap-2">
                <button onClick={() => updateQuantity(item.variantId, item.quantity - 1)} className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "var(--bone)" }}>
                  <Minus size={12} />
                </button>
                <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.variantId, item.quantity + 1)} className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "var(--bone)" }}>
                  <Plus size={12} />
                </button>
                <button onClick={() => removeItem(item.variantId)} className="ml-2 p-1.5 rounded-full hover:bg-red-50">
                  <Trash2 size={14} style={{ color: "var(--danger)" }} />
                </button>
              </div>
            </div>
            <span className="font-semibold" style={{ color: "var(--forest)" }}>
              {formatPrice(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      <div className="rounded-[24px] p-6" style={{ background: "var(--surface)" }}>
        <div className="flex items-center justify-between mb-2">
          <span style={{ color: "var(--text-secondary)" }}>Subtotal</span>
          <span className="font-display text-2xl font-semibold" style={{ color: "var(--forest)" }}>
            {formatPrice(total)}
          </span>
        </div>
        <p className="text-xs mb-4" style={{ color: "var(--stone)" }}>Shipping calculated at checkout</p>
        <Link href="/checkout" className="btn-brand w-full justify-center">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}
