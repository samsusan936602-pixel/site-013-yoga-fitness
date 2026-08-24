"use client";

import { useState } from "react";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";

interface FAQItem {
  q: string;
  a: string;
}

interface FAQCategory {
  title: string;
  items: FAQItem[];
}

const faqCategories: FAQCategory[] = [
  {
    title: "Products",
    items: [
      {
        q: "What materials are your yoga mats made from?",
        a: "Our mats are made from natural rubber, cork, or a combination of both. We do not carry PVC or TPE mats. Some mats include an organic cotton surface layer. Each product page lists the exact materials used.",
      },
      {
        q: "Are your products eco-friendly?",
        a: "We curate products from brands that prioritize sustainable sourcing: cork harvested without felling trees, natural rubber from sustainably managed plantations, organic cotton grown without synthetic pesticides, and EVA foam that is free of heavy metals and phthalates.",
      },
      {
        q: "How do I clean my yoga mat?",
        a: "For natural rubber and cork mats, wipe with a damp cloth and a mild soap solution after each practice. Do not submerge in water. Allow to air dry away from direct sunlight. Avoid essential oil sprays with citrus oils, which can degrade natural rubber.",
      },
    ],
  },
  {
    title: "Shipping",
    items: [
      {
        q: "How long does shipping take?",
        a: "Standard shipping takes 5-7 business days within the contiguous United States. Express shipping (2-3 business days) is available at checkout. Orders are processed within 1-2 business days.",
      },
      {
        q: "Do you ship internationally?",
        a: "We currently ship only within the United States, including Alaska, Hawaii, APO/FPO addresses, and PO Boxes. International shipping is not available at this time.",
      },
      {
        q: "Is shipping free?",
        a: "Free standard shipping is available on orders over $50. Orders under $50 ship for a flat rate of $6.95. Express shipping is a flat $14.95 regardless of order total.",
      },
    ],
  },
  {
    title: "Returns",
    items: [
      {
        q: "What is your return window?",
        a: "You have 7 days from the delivery date to initiate a return. Items must be unused and in their original packaging. See our Returns Policy page for full details.",
      },
      {
        q: "Can I exchange an item?",
        a: "Yes. If you need a different size or color, initiate an exchange within the 7-day return window. You will only pay the price difference if the new item costs more. If it costs less, we issue store credit for the difference.",
      },
      {
        q: "Are there restocking fees?",
        a: "Restocking fees range from 15% to 25% depending on the item category. Mats and large props typically have a 15% fee. Specialty items and accessories may carry up to 25%. The exact fee is shown at checkout when you initiate a return.",
      },
    ],
  },
  {
    title: "Materials",
    items: [
      {
        q: "What is cork and why is it used in yoga props?",
        a: "Cork is the bark of the cork oak tree, harvested every 9 years without cutting down the tree. It is naturally antimicrobial, provides excellent grip when wet, and is fully biodegradable. We use Portuguese cork in our blocks and as a surface layer in some mats.",
      },
      {
        q: "Is natural rubber safe for people with latex allergies?",
        a: "Natural rubber is derived from the Hevea brasiliensis tree and contains latex proteins. If you have a known latex allergy, we recommend choosing our cork-based products instead. Consult your physician if you are unsure.",
      },
      {
        q: "What is EVA foam and is it safe?",
        a: "EVA (ethylene-vinyl acetate) is a closed-cell foam used in foam rollers. It is BPA-free, free of heavy metals, and does not contain phthalates. While not biodegradable like cork or rubber, it is recyclable and free of the harmful chemicals found in cheaper PVC foams.",
      },
    ],
  },
  {
    title: "Account",
    items: [
      {
        q: "Do I need an account to place an order?",
        a: "No. You can check out as a guest. Creating an account lets you track orders, save shipping addresses, and view order history, but it is not required.",
      },
      {
        q: "How do I reset my password?",
        a: "Click 'Sign In' in the header, then click 'Forgot Password.' Enter your email and we will send a reset link within a few minutes. The link expires after 30 minutes for security.",
      },
      {
        q: "Can I delete my account?",
        a: "Yes. Go to Account Settings and select 'Delete Account.' This permanently removes your personal data. Order records are retained for 90 days for fraud prevention, then permanently deleted.",
      },
    ],
  },
  {
    title: "General",
    items: [
      {
        q: "Do you have a physical store?",
        a: "We operate from our office at 500 Madison Ave, Suite 20, New York, NY 10022. We are not a retail storefront — all orders ship from our warehouse in New Jersey. Local pickup is not available.",
      },
      {
        q: "Do you offer gift cards?",
        a: "Yes. Digital gift cards are available in amounts of $25, $50, $100, and $200. They are delivered by email and never expire. Gift cards are non-refundable.",
      },
      {
        q: "Can I review products?",
        a: "Yes. If you have an account and have purchased the item, you can leave a review on the product page. We publish all honest reviews, positive or negative, as long as they comply with our content guidelines.",
      },
    ],
  },
];

export default function FAQPage() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <RevealOnScroll>
        <p className="text-sm font-medium tracking-widest uppercase mb-3" style={{ color: "var(--sage-dark)" }}>
          Help Center
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-light leading-tight mb-4" style={{ color: "var(--forest)" }}>
          Frequently Asked Questions
        </h1>
        <p className="text-lg mb-12" style={{ color: "var(--text-secondary)" }}>
          Quick answers to common questions. Can&apos;t find what you need? Email us at{" "}
          <a href="mailto:hello@pranam.co" className="link-underline" style={{ color: "var(--sage-dark)" }}>
            hello@pranam.co
          </a>
          .
        </p>
      </RevealOnScroll>

      <div className="space-y-10">
        {faqCategories.map((category, catIdx) => (
          <RevealOnScroll key={category.title} delay={catIdx * 0.05}>
            <div>
              <h2 className="font-display text-2xl font-medium mb-4" style={{ color: "var(--forest)" }}>
                {category.title}
              </h2>
              <div className="space-y-2">
                {category.items.map((item, itemIdx) => {
                  const id = `${catIdx}-${itemIdx}`;
                  const isOpen = openId === id;
                  return (
                    <div
                      key={id}
                      className="card-organic"
                      style={{ padding: "0", overflow: "hidden" }}
                    >
                      <button
                        onClick={() => toggle(id)}
                        className="w-full text-left flex items-center justify-between gap-4 p-5"
                        style={{ background: "transparent", border: "none", cursor: "pointer" }}
                        aria-expanded={isOpen}
                      >
                        <span className="font-medium text-base" style={{ color: "var(--forest)" }}>
                          {item.q}
                        </span>
                        <span
                          className="flex-shrink-0 text-2xl leading-none transition-transform duration-300"
                          style={{
                            color: "var(--sage-dark)",
                            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                          }}
                        >
                          +
                        </span>
                      </button>
                      <div
                        className="overflow-hidden transition-all duration-400"
                        style={{
                          maxHeight: isOpen ? "500px" : "0px",
                          opacity: isOpen ? 1 : 0,
                          transition: "max-height 0.4s var(--ease-organic), opacity 0.3s var(--ease-organic)",
                        }}
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                          {item.a}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  );
}
