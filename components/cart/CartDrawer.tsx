"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/lib/store/cart";
import { formatPrice } from "@/lib/format";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal } = useCartStore();
  const total = subtotal();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
            className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm"
          />

          {/* Bottom Sheet — differentiated from all 12 previous sites (centered modals) */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-[81] mx-auto max-w-2xl w-full"
          >
            <div
              className="rounded-t-[36px] overflow-hidden shadow-2xl max-h-[80vh] flex flex-col"
              style={{ background: "var(--bg)" }}
            >
              {/* Handle */}
              <div className="flex justify-center pt-3 pb-1">
                <div className="w-12 h-1 rounded-full" style={{ background: "var(--border)" }} />
              </div>

              {/* Header */}
              <div className="flex items-center justify-between px-6 py-3">
                <h2 className="font-display text-lg font-semibold" style={{ color: "var(--forest)" }}>
                  Your Cart ({items.length})
                </h2>
                <button
                  onClick={closeCart}
                  className="p-2 rounded-full hover:bg-[var(--bone-deep)] transition-colors"
                  aria-label="Close cart"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Items */}
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 px-6">
                  <ShoppingBag size={48} style={{ color: "var(--stone)" }} />
                  <p className="mt-4 text-sm" style={{ color: "var(--text-secondary)" }}>
                    Your cart is empty
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="btn-brand mt-4 text-sm"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <>
                  <div className="flex-1 overflow-y-auto px-6 py-2 space-y-3">
                    {items.map((item) => (
                      <div
                        key={item.variantId}
                        className="flex gap-3 p-3 rounded-2xl"
                        style={{ background: "var(--surface)" }}
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-16 h-16 object-cover rounded-xl shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium line-clamp-1" style={{ color: "var(--forest)" }}>
                            {item.title}
                          </p>
                          <p className="text-xs" style={{ color: "var(--stone)" }}>
                            {item.variantTitle}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                              className="w-6 h-6 rounded-full flex items-center justify-center transition-colors hover:bg-[var(--bone-deep)]"
                              style={{ background: "var(--bone)" }}
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                              className="w-6 h-6 rounded-full flex items-center justify-center transition-colors hover:bg-[var(--bone-deep)]"
                              style={{ background: "var(--bone)" }}
                            >
                              <Plus size={12} />
                            </button>
                            <button
                              onClick={() => removeItem(item.variantId)}
                              className="ml-auto p-1.5 rounded-full transition-colors hover:bg-red-50"
                              aria-label="Remove item"
                            >
                              <Trash2 size={14} style={{ color: "var(--danger)" }} />
                            </button>
                          </div>
                        </div>
                        <span className="text-sm font-semibold shrink-0" style={{ color: "var(--forest)" }}>
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="border-t px-6 py-4" style={{ borderColor: "var(--border)" }}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm" style={{ color: "var(--text-secondary)" }}>Subtotal</span>
                      <span className="font-display text-xl font-semibold" style={{ color: "var(--forest)" }}>
                        {formatPrice(total)}
                      </span>
                    </div>
                    <p className="text-xs mb-3" style={{ color: "var(--stone)" }}>
                      Shipping calculated at checkout
                    </p>
                    <div className="flex gap-2">
                      <Link
                        href="/checkout"
                        onClick={closeCart}
                        className="btn-brand flex-1 justify-center text-sm"
                      >
                        Checkout
                      </Link>
                      <button
                        onClick={closeCart}
                        className="btn-ghost text-sm"
                      >
                        Continue Shopping
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
