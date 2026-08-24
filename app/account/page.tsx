"use client";

import { useAuthStore } from "@/lib/store/auth";
import { useCartStore } from "@/lib/store/cart";
import Link from "next/link";
import { Package, LogOut, ShoppingBag } from "lucide-react";

export default function AccountPage() {
  const { user, logout } = useAuthStore();
  const { items } = useCartStore();

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-light mb-4" style={{ color: "var(--forest)" }}>
          Sign in to view your account
        </h1>
        <Link href="/login" className="btn-brand">Sign In</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-light" style={{ color: "var(--forest)" }}>
            Hello, {user.name}
          </h1>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{user.email}</p>
        </div>
        <button onClick={logout} className="btn-ghost">
          <LogOut size={16} /> Sign Out
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="card-organic text-center">
          <ShoppingBag size={24} className="mx-auto mb-2" style={{ color: "var(--sage)" }} />
          <p className="text-sm font-semibold" style={{ color: "var(--forest)" }}>Cart Items</p>
          <p className="text-2xl font-display" style={{ color: "var(--forest)" }}>{items.length}</p>
        </div>
        <div className="card-organic text-center">
          <Package size={24} className="mx-auto mb-2" style={{ color: "var(--sage)" }} />
          <p className="text-sm font-semibold" style={{ color: "var(--forest)" }}>Orders</p>
          <p className="text-2xl font-display" style={{ color: "var(--forest)" }}>0</p>
        </div>
        <div className="card-organic text-center">
          <Package size={24} className="mx-auto mb-2" style={{ color: "var(--sage)" }} />
          <p className="text-sm font-semibold" style={{ color: "var(--forest)" }}>Saved Items</p>
          <p className="text-2xl font-display" style={{ color: "var(--forest)" }}>0</p>
        </div>
      </div>

      <div className="mt-8">
        <Link href="/shop" className="btn-brand">Continue Shopping</Link>
      </div>
    </div>
  );
}
