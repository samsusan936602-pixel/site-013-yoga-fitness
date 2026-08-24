"use client";

import { useState } from "react";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { siteConfig } from "@/config/site";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <RevealOnScroll>
        <p className="text-sm font-medium tracking-widest uppercase mb-3" style={{ color: "var(--sage-dark)" }}>
          Get in Touch
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-light leading-tight mb-4" style={{ color: "var(--forest)" }}>
          Contact Us
        </h1>
        <p className="text-lg mb-12" style={{ color: "var(--text-secondary)" }}>
          Questions about a product, an order, or a material? We answer every email within one business day.
        </p>
      </RevealOnScroll>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <RevealOnScroll delay={0.1}>
          <div>
            <h2 className="font-display text-2xl font-medium mb-6" style={{ color: "var(--forest)" }}>
              Send a Message
            </h2>
            {submitted ? (
              <div className="card-organic" style={{ background: "var(--sage-light)", borderColor: "var(--sage)" }}>
                <p className="text-base font-medium" style={{ color: "var(--forest)" }}>
                  Thank you for reaching out. We will respond within one business day.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-outline mt-4"
                  style={{ borderColor: "var(--forest)", color: "var(--forest)" }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2" style={{ color: "var(--forest)" }}>
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="input-brand"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2" style={{ color: "var(--forest)" }}>
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="input-brand"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2" style={{ color: "var(--forest)" }}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="input-brand"
                    placeholder="How can we help?"
                    style={{ resize: "vertical" }}
                  />
                </div>
                <button type="submit" className="btn-brand w-full justify-center">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.2}>
          <div>
            <h2 className="font-display text-2xl font-medium mb-6" style={{ color: "var(--forest)" }}>
              Reach Us Directly
            </h2>
            <div className="space-y-6">
              <div className="card-organic">
                <h3 className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: "var(--sage-dark)" }}>
                  Address
                </h3>
                <p style={{ color: "var(--text-secondary)" }}>
                  {siteConfig.address.line1}<br />
                  {siteConfig.address.line2}<br />
                  {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
                </p>
              </div>
              <div className="card-organic">
                <h3 className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: "var(--sage-dark)" }}>
                  Phone
                </h3>
                <a href={`tel:${siteConfig.phone}`} className="link-underline" style={{ color: "var(--text-secondary)" }}>
                  {siteConfig.phone}
                </a>
              </div>
              <div className="card-organic">
                <h3 className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: "var(--sage-dark)" }}>
                  Email
                </h3>
                <a href={`mailto:${siteConfig.email}`} className="link-underline" style={{ color: "var(--text-secondary)" }}>
                  {siteConfig.email}
                </a>
              </div>
              <div className="card-organic">
                <h3 className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: "var(--sage-dark)" }}>
                  Hours
                </h3>
                <p style={{ color: "var(--text-secondary)" }}>
                  Monday – Friday: 9am – 6pm ET<br />
                  Saturday: 10am – 4pm ET<br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}
