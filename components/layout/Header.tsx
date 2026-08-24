"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, User, ShoppingBag, Menu, X } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { useAuthStore } from "@/lib/store/auth";
import { navLinks } from "@/config/site";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, openCart } = useCartStore();
  const { user } = useAuthStore();
  const count = totalItems();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <>
      {/* Floating Pill Nav — differentiated from all 12 previous sites */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
        className="fixed top-3 left-0 right-0 z-50 px-4"
      >
        <nav
          className="pill-nav mx-auto max-w-5xl flex items-center justify-between gap-4 transition-all duration-500"
          style={{
            padding: scrolled ? "0.4rem 0.6rem" : "0.5rem 0.75rem",
          }}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span
              className="font-display text-xl font-semibold"
              style={{ color: "var(--forest)" }}
            >
              Pranam
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 text-sm font-medium rounded-full transition-all duration-300"
                style={{
                  color: pathname === link.href ? "var(--sage-dark)" : "var(--text-secondary)",
                  background: pathname === link.href ? "rgba(122,139,111,0.1)" : "transparent",
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 shrink-0">
            {/* Search */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
              className="p-2 rounded-full transition-all duration-300 hover:bg-[var(--bone-deep)]"
            >
              <Search size={18} style={{ color: "var(--text-secondary)" }} />
            </button>

            {/* User */}
            <Link
              href={user ? "/account" : "/login"}
              aria-label={user ? "Account" : "Sign in"}
              className="p-2 rounded-full transition-all duration-300 hover:bg-[var(--bone-deep)]"
            >
              <User size={18} style={{ color: "var(--text-secondary)" }} />
            </Link>

            {/* Cart */}
            <button
              onClick={openCart}
              aria-label={`Open cart (${count} items)`}
              className="relative p-2 rounded-full transition-all duration-300 hover:bg-[var(--bone-deep)]"
            >
              <ShoppingBag size={18} style={{ color: "var(--text-secondary)" }} />
              {count > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center"
                  style={{ background: "var(--clay)", color: "var(--bone)" }}
                >
                  {count}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
              className="p-2 rounded-full transition-all duration-300 hover:bg-[var(--bone-deep)] md:hidden"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        {/* Expandable Search */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
              className="mx-auto max-w-5xl mt-2 overflow-hidden"
            >
              <form onSubmit={handleSearch} className="pill-nav p-4">
                <div className="flex items-center gap-3">
                  <Search size={18} style={{ color: "var(--stone)" }} />
                  <input
                    autoFocus
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search yoga mats, blocks, bands..."
                    className="flex-1 bg-transparent border-none outline-none text-sm"
                    style={{ color: "var(--text)" }}
                  />
                  <button
                    type="submit"
                    className="text-sm font-medium"
                    style={{ color: "var(--sage-dark)" }}
                  >
                    Search
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mx-auto max-w-5xl mt-2 md:hidden"
            >
              <div className="pill-nav p-4 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-4 py-2.5 text-sm font-medium rounded-full transition-all hover:bg-[var(--bone-deep)]"
                    style={{ color: "var(--text)" }}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href={user ? "/account" : "/login"}
                  className="px-4 py-2.5 text-sm font-medium rounded-full transition-all hover:bg-[var(--bone-deep)]"
                  style={{ color: "var(--text)" }}
                >
                  {user ? "Account" : "Sign In"}
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Spacer for floating nav */}
      <div style={{ height: "72px" }} />
    </>
  );
}
