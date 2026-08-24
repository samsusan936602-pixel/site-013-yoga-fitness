"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { paymentMethods } from "@/components/ui/PaymentIcons";

export function Footer() {
  return (
    <footer className="relative mt-20 pt-16 pb-8 px-4" style={{ background: "var(--forest)" }}>
      {/* Breath Wave — signature visual element */}
      <div className="absolute top-0 left-0 right-0 flex justify-center items-end gap-1.5 h-8 overflow-hidden opacity-30">
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="breath-wave-bar"
            style={{
              height: "100%",
              animationDelay: `${i * 0.1}s`,
              background: "var(--sage-light)",
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Newsletter */}
        <div className="mb-12 text-center">
          <h3 className="font-display text-2xl font-semibold mb-2" style={{ color: "var(--bone)" }}>
            Join the practice
          </h3>
          <p className="text-sm mb-4" style={{ color: "var(--stone-light)" }}>
            Restock alerts, practice tips, and early access to new gear.
          </p>
          <form className="flex gap-2 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-2.5 rounded-full text-sm outline-none"
              style={{
                background: "rgba(245,241,234,0.1)",
                border: "1px solid rgba(245,241,234,0.2)",
                color: "var(--bone)",
              }}
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full text-sm font-semibold"
              style={{ background: "var(--sage)", color: "var(--bone)" }}
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-3" style={{ color: "var(--bone)" }}>
              Pranam
            </h4>
            <p className="text-xs leading-relaxed" style={{ color: "var(--stone-light)" }}>
              Mindful gear for the practice, made to last.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: "var(--sage-light)" }}>
              Shop
            </h5>
            <ul className="space-y-2">
              <li><Link href="/shop" className="text-sm link-underline" style={{ color: "var(--stone-light)" }}>All Products</Link></li>
              <li><Link href="/shop?cat=yoga-mats" className="text-sm link-underline" style={{ color: "var(--stone-light)" }}>Yoga Mats</Link></li>
              <li><Link href="/shop?cat=props-blocks" className="text-sm link-underline" style={{ color: "var(--stone-light)" }}>Props & Blocks</Link></li>
              <li><Link href="/shop?cat=resistance-bands" className="text-sm link-underline" style={{ color: "var(--stone-light)" }}>Resistance Bands</Link></li>
              <li><Link href="/shop?cat=foam-rollers" className="text-sm link-underline" style={{ color: "var(--stone-light)" }}>Foam Rollers</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: "var(--sage-light)" }}>
              Support
            </h5>
            <ul className="space-y-2">
              <li><Link href="/contact" className="text-sm link-underline" style={{ color: "var(--stone-light)" }}>Contact Us</Link></li>
              <li><Link href="/faq" className="text-sm link-underline" style={{ color: "var(--stone-light)" }}>FAQ</Link></li>
              <li><Link href="/shipping" className="text-sm link-underline" style={{ color: "var(--stone-light)" }}>Shipping</Link></li>
              <li><Link href="/returns" className="text-sm link-underline" style={{ color: "var(--stone-light)" }}>Returns</Link></li>
              <li><Link href="/warranty" className="text-sm link-underline" style={{ color: "var(--stone-light)" }}>Warranty</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: "var(--sage-light)" }}>
              Legal
            </h5>
            <ul className="space-y-2">
              <li><Link href="/terms" className="text-sm link-underline" style={{ color: "var(--stone-light)" }}>Terms of Service</Link></li>
              <li><Link href="/privacy" className="text-sm link-underline" style={{ color: "var(--stone-light)" }}>Privacy Policy</Link></li>
              <li><Link href="/privacy#ccpa" className="text-sm link-underline" style={{ color: "var(--stone-light)" }}>Do Not Sell My Info</Link></li>
              <li><Link href="/cookie-policy" className="text-sm link-underline" style={{ color: "var(--stone-light)" }}>Cookie Policy</Link></li>
              <li><Link href="/prop65" className="text-sm link-underline" style={{ color: "var(--stone-light)" }}>Prop 65 Warning</Link></li>
              <li><Link href="/accessibility" className="text-sm link-underline" style={{ color: "var(--stone-light)" }}>Accessibility</Link></li>
            </ul>
          </div>
        </div>

        {/* Contact */}
        <div className="flex flex-wrap items-center gap-4 mb-8 text-xs" style={{ color: "var(--stone-light)" }}>
          <span className="flex items-center gap-1.5">
            <MapPin size={14} /> {siteConfig.address.line1}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
          </span>
          <span className="flex items-center gap-1.5">
            <Phone size={14} /> {siteConfig.phone}
          </span>
          <span className="flex items-center gap-1.5">
            <Mail size={14} /> {siteConfig.email}
          </span>
        </div>

        {/* Payment Icons */}
        <div className="payment-marks">
          <span className="payment-marks__label">Secure payments</span>
          <ul className="payment-marks__list" aria-label="Accepted payment methods">
            {paymentMethods.map(({ name, Icon }) => (
              <li key={name} className="payment-mark" title={name}>
                <Icon className="payment-mark__icon" aria-hidden="true" />
                <span className="sr-only">{name}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom */}
        <div className="pt-6 border-t" style={{ borderColor: "rgba(245,241,234,0.1)" }}>
          <p className="text-xs text-center" style={{ color: "var(--stone)" }}>
            &copy; {new Date().getFullYear()} {siteConfig.legal.companyLegalName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
