"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("pranam-cookie-consent");
    if (!consent) {
      const timer = setTimeout(() => setShow(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("pranam-cookie-consent", "necessary-only");
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
          className="fixed bottom-4 left-4 right-4 z-[90] mx-auto max-w-2xl"
        >
          <div className="glass-panel rounded-3xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <p className="text-sm flex-1" style={{ color: "var(--text-secondary)" }}>
              We use necessary cookies to keep your cart and browsing session working. No tracking or analytics cookies.{" "}
              <Link href="/cookie-policy" className="link-underline" style={{ color: "var(--sage-dark)" }}>
                Learn more
              </Link>
            </p>
            <button
              onClick={handleAccept}
              className="btn-brand shrink-0 text-sm"
            >
              Got it
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
