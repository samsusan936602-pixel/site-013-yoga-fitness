"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, ChevronRight, CreditCard } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { formatPrice } from "@/lib/format";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import { paymentMethods } from "@/components/ui/PaymentIcons";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCartStore();
  const total = subtotal();
  const [step, setStep] = useState(1);
  const [contact, setContact] = useState({ email: "", firstName: "", lastName: "", phone: "" });
  const [shipping, setShipping] = useState({ address: "", city: "", state: "", zip: "", country: "United States" });
  const [payment, setPayment] = useState({ cardName: "", cardNumber: "", expiry: "", cvc: "" });
  const [submitted, setSubmitted] = useState(false);

  const formatCardNumber = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      setSubmitted(true);
      clearCart();
    }
  };

  if (items.length === 0 && !submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-light mb-4" style={{ color: "var(--forest)" }}>
          Your cart is empty
        </h1>
        <Link href="/shop" className="btn-brand">Start Shopping</Link>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center" style={{ background: "var(--sage)" }}>
          <Lock size={28} style={{ color: "var(--bone)" }} />
        </div>
        <h1 className="font-display text-3xl font-light mb-2" style={{ color: "var(--forest)" }}>
          Order received
        </h1>
        <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
          Thank you for your order. A confirmation email will be sent to {contact.email}.
        </p>
        <p className="text-xs mb-8" style={{ color: "var(--stone)" }}>
          256-bit SSL encrypted checkout. Your payment information is secure.
        </p>
        <Link href="/shop" className="btn-brand">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="font-display text-4xl font-light mb-2" style={{ color: "var(--forest)" }}>Checkout</h1>
      <div className="flex items-center gap-2 mb-8 text-sm" style={{ color: "var(--stone)" }}>
        <Lock size={14} />
        <span>256-bit SSL encrypted checkout</span>
      </div>

      {/* Steps indicator */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all"
              style={{
                background: step >= s ? "var(--sage)" : "var(--surface)",
                color: step >= s ? "var(--bone)" : "var(--stone)",
              }}
            >
              {s}
            </div>
            {s < 3 && <div className="w-12 h-px" style={{ background: step > s ? "var(--sage)" : "var(--border)" }} />}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="font-display text-xl font-semibold mb-4" style={{ color: "var(--forest)" }}>Contact information</h2>
                <div className="space-y-3">
                  <input className="input-brand" type="email" placeholder="Email address" required value={contact.email} onChange={e => setContact({...contact, email: e.target.value})} />
                  <div className="grid grid-cols-2 gap-3">
                    <input className="input-brand" placeholder="First name" required value={contact.firstName} onChange={e => setContact({...contact, firstName: e.target.value})} />
                    <input className="input-brand" placeholder="Last name" required value={contact.lastName} onChange={e => setContact({...contact, lastName: e.target.value})} />
                  </div>
                  <input className="input-brand" placeholder="Phone (optional)" value={contact.phone} onChange={e => setContact({...contact, phone: e.target.value})} />
                </div>
                <button type="submit" className="btn-brand mt-4">Continue to Shipping <ChevronRight size={16} /></button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="font-display text-xl font-semibold mb-4" style={{ color: "var(--forest)" }}>Shipping address</h2>
                <div className="space-y-3">
                  <input className="input-brand" placeholder="Street address" required value={shipping.address} onChange={e => setShipping({...shipping, address: e.target.value})} />
                  <div className="grid grid-cols-2 gap-3">
                    <input className="input-brand" placeholder="City" required value={shipping.city} onChange={e => setShipping({...shipping, city: e.target.value})} />
                    <input className="input-brand" placeholder="State" required value={shipping.state} onChange={e => setShipping({...shipping, state: e.target.value})} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input className="input-brand" placeholder="ZIP code" required value={shipping.zip} onChange={e => setShipping({...shipping, zip: e.target.value})} />
                    <input className="input-brand" placeholder="Country" value={shipping.country} onChange={e => setShipping({...shipping, country: e.target.value})} />
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <button type="button" onClick={() => setStep(1)} className="btn-ghost">Back</button>
                  <button type="submit" className="btn-brand">Continue to Payment <ChevronRight size={16} /></button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="font-display text-xl font-semibold mb-4" style={{ color: "var(--forest)" }}>
                  <CreditCard size={20} className="inline mr-2" /> Payment
                </h2>
                {/* Payment icons */}
                <div className="flex gap-1.5 mb-4">
                  {paymentMethods.map(({ name, Icon }) => (
                    <div key={name} className="w-10 h-7 rounded overflow-hidden bg-white flex items-center justify-center">
                      <Icon className="w-full h-full object-contain p-1" aria-hidden="true" />
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  <input className="input-brand" placeholder="Cardholder name" required value={payment.cardName} onChange={e => setPayment({...payment, cardName: e.target.value})} />
                  <input className="input-brand" placeholder="Card number" required maxLength={19} value={payment.cardNumber} onChange={e => setPayment({...payment, cardNumber: formatCardNumber(e.target.value)})} />
                  <div className="grid grid-cols-2 gap-3">
                    <input className="input-brand" placeholder="MM/YY" required maxLength={5} value={payment.expiry} onChange={e => setPayment({...payment, expiry: formatExpiry(e.target.value)})} />
                    <input className="input-brand" placeholder="CVC" required maxLength={4} value={payment.cvc} onChange={e => setPayment({...payment, cvc: e.target.value.replace(/\D/g, "").slice(0,4)})} />
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <button type="button" onClick={() => setStep(2)} className="btn-ghost">Back</button>
                  <button type="submit" className="btn-brand">Place Order</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Order summary */}
        <div>
          <div className="rounded-[24px] p-5 sticky top-24" style={{ background: "var(--surface)" }}>
            <h3 className="font-display text-lg font-semibold mb-4" style={{ color: "var(--forest)" }}>Order summary</h3>
            <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
              {items.map((item) => (
                <div key={item.variantId} className="flex gap-2 text-xs">
                  <img src={item.image} alt="" className="w-12 h-12 rounded-xl object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium line-clamp-1" style={{ color: "var(--forest)" }}>{item.title}</p>
                    <p style={{ color: "var(--stone)" }}>Qty: {item.quantity}</p>
                  </div>
                  <span className="font-medium" style={{ color: "var(--forest)" }}>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="border-t pt-3 space-y-2" style={{ borderColor: "var(--border)" }}>
              <div className="flex justify-between text-sm">
                <span style={{ color: "var(--text-secondary)" }}>Subtotal</span>
                <span style={{ color: "var(--forest)" }}>{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: "var(--text-secondary)" }}>Shipping</span>
                <span style={{ color: "var(--stone)" }}>Calculated next</span>
              </div>
              <div className="flex justify-between pt-2 border-t" style={{ borderColor: "var(--border)" }}>
                <span className="font-semibold" style={{ color: "var(--forest)" }}>Total</span>
                <span className="font-display text-xl font-semibold" style={{ color: "var(--forest)" }}>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
