"use client";

import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { siteConfig } from "@/config/site";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <RevealOnScroll>
        <p className="text-sm font-medium tracking-widest uppercase mb-3" style={{ color: "var(--sage-dark)" }}>
          Our Story
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-light leading-tight mb-6" style={{ color: "var(--forest)" }}>
          Gear for the practice, not your closet.
        </h1>
      </RevealOnScroll>

      <RevealOnScroll delay={0.1}>
        <p className="text-lg leading-relaxed mb-6" style={{ color: "var(--text-secondary)" }}>
          Pranam was born from a simple frustration: most yoga and fitness gear is plastic, overproduced, and
          designed to be replaced. We set out to curate equipment made from natural materials that actually
          lasts — cork, natural rubber, organic cotton, and sustainably harvested wood.
        </p>
      </RevealOnScroll>

      <RevealOnScroll delay={0.15}>
        <div className="my-12">
          <div className="divider-organic" />
        </div>
      </RevealOnScroll>

      <RevealOnScroll delay={0.1}>
        <h2 className="font-display text-2xl md:text-3xl font-medium mb-4" style={{ color: "var(--forest)" }}>
          Sourcing Natural Materials
        </h2>
        <p className="leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
          We start at the source. Cork harvested from Portuguese oak trees every nine years without felling the tree.
          Natural rubber tapped from Hevea brasiliensis in Vietnam. Organic cotton grown without synthetic pesticides
          in Gujarat, India. These are not marketing claims — they are the baseline materials we require before
          a product enters our catalog.
        </p>
        <p className="leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
          We reject PVC, TPE, and other petroleum-based synthetics that dominate the market. When a natural
          alternative does not yet exist for a product category, we say so — and we do not sell a synthetic
          substitute pretending to be something it is not.
        </p>
      </RevealOnScroll>

      <RevealOnScroll delay={0.1}>
        <div className="section-elevated my-12">
          <h2 className="font-display text-2xl md:text-3xl font-medium mb-6" style={{ color: "var(--forest)" }}>
            Tested by Teachers
          </h2>
          <p className="leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
            Every product in our catalog has been tested by real yoga teachers and fitness instructors in their
            own practice. We send samples to studios across New York City and ask for honest feedback over a
            minimum 30-day period. If a mat loses its grip after two weeks, it does not make the cut.
          </p>
          <p className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Our testers teach vinyasa, yin, restorative, Ashtanga, Iyengar, and power yoga. They teach pilates
            and strength mobility classes. Their feedback shapes which products we carry and which we do not.
          </p>
        </div>
      </RevealOnScroll>

      <RevealOnScroll delay={0.1}>
        <h2 className="font-display text-2xl md:text-3xl font-medium mb-4" style={{ color: "var(--forest)" }}>
          Brands We Curate
        </h2>
        <p className="leading-relaxed mb-6" style={{ color: "var(--text-secondary)" }}>
          We do not private-label or white-label. We partner with manufacturers who have spent years or decades
          perfecting their craft. Our role is to evaluate, curate, and bring you the best from each:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {[
            { name: "Manduka", note: "Premium natural rubber and cork mats engineered for lifetime use." },
            { name: "Gaiam", note: "Accessible yoga props and accessories for beginning and intermediate practice." },
            { name: "Jade Yoga", note: "Natural rubber mats made in the USA with grippy, plant-based surfaces." },
            { name: "YogaDesignLab", note: "Eco-conscious mats and towels blending function with artisan design." },
            { name: "Liforme", note: "Alignment-focused mats with proprietary natural rubber grip technology." },
            { name: "HuggerMugger", note: "Cork blocks, straps, and bolsters from a decades-old family business." },
          ].map((brand, i) => (
            <RevealOnScroll key={brand.name} delay={i * 0.05}>
              <div className="card-organic">
                <h3 className="font-display text-lg font-semibold mb-1" style={{ color: "var(--forest)" }}>
                  {brand.name}
                </h3>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  {brand.note}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </RevealOnScroll>

      <RevealOnScroll delay={0.1}>
        <div className="divider-organic my-12" />
        <h2 className="font-display text-2xl md:text-3xl font-medium mb-4" style={{ color: "var(--forest)" }}>
          What We Believe
        </h2>
        <div className="space-y-4">
          <p className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            A yoga mat is not a fashion accessory. It is a tool you press your face against in child&apos;s pose.
            The materials matter. The construction matters. The company behind it matters.
          </p>
          <p className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            We are a small team operating from {siteConfig.address.line1}, {siteConfig.address.city}, {siteConfig.address.state}.
            We answer our own emails. We ship from a warehouse in New Jersey. We do not have a venture-backed
            marketing budget. What we have is a curated catalog of gear we use ourselves.
          </p>
          <p className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            If you have a question about a product, a material, or a brand we carry, write to us at{" "}
            <a href={`mailto:${siteConfig.email}`} className="link-underline" style={{ color: "var(--sage-dark)" }}>
              {siteConfig.email}
            </a>{" "}
            or call {siteConfig.phone}. We will get back to you within one business day.
          </p>
        </div>
      </RevealOnScroll>
    </div>
  );
}
