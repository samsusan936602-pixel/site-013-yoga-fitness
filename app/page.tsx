"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Truck, RefreshCw, Leaf, Users } from "lucide-react";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { products } from "@/lib/data/products";
import { categories } from "@/config/site";
import { ProductCard } from "@/components/product/ProductCard";

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const yMid = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const featured = products.filter(p => p.images.length >= 2).slice(0, 4);
  const yogaMats = products.filter(product => product.categorySlug === "yoga-mats" && product.images.length > 0);
  const heroMat = yogaMats.find(product => product.id === "pranam-0030") ?? yogaMats[0];
  const catImages: Record<string, string> = {};
  for (const p of products) {
    if (!catImages[p.categorySlug] && p.images[0]) {
      catImages[p.categorySlug] = p.images[0];
    }
  }

  return (
    <>
      {/* === 1. Parallax Hero === */}
      <section ref={heroRef} className="relative h-[90vh] overflow-hidden">
        <motion.div style={{ y: yBg }} className="hero-editorial-backdrop" aria-hidden="true">
          <img src="/editorial/pranam-find-your-ground-hero.png" alt="" />
          <div className="hero-editorial-wash" />
        </motion.div>

        {heroMat && (
          <motion.div style={{ y: yMid, opacity }} className="hero-product-stage" aria-hidden="true">
            <img src={heroMat.images[0]} alt="" className="hero-product-stage__mat" />
          </motion.div>
        )}

        <motion.div style={{ y: yText, opacity }} className="relative z-20 flex flex-col items-center justify-center h-full px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
            className="font-display text-5xl md:text-7xl font-light italic mb-4"
            style={{ color: "var(--forest)" }}
          >
            Find your ground
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.32, 0.72, 0, 1] }}
            className="text-lg md:text-xl mb-8 max-w-md"
            style={{ color: "var(--text-secondary)" }}
          >
            Mindful gear for the practice, made to last
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.32, 0.72, 0, 1] }}
          >
            <Link href="/shop" className="btn-brand glow-cta text-base px-8 py-3.5">
              Shop the collection <ArrowRight size={18} />
            </Link>
          </motion.div>
          {heroMat && (
            <Link href="/shop?cat=yoga-mats" className="hero-product-cue">
              <span>Yoga Mats</span>
              <span>From ${heroMat.price.toFixed(2)}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          )}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        >
          <div className="w-6 h-10 rounded-full border-2 flex items-start justify-center pt-2" style={{ borderColor: "var(--sage)" }}>
            <div className="w-1 h-2 rounded-full" style={{ background: "var(--sage)" }} />
          </div>
        </motion.div>
      </section>

      {/* === 2. Trust Bar with Breath Wave === */}
      <section className="py-12 px-4" style={{ background: "var(--bone-warm)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <span className="asana-number">01</span>
            <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: "Free Shipping", desc: "On orders $50+" },
              { icon: RefreshCw, title: "7-Day Returns", desc: "No questions asked" },
              { icon: Leaf, title: "Natural Materials", desc: "Cork, rubber, cotton" },
              { icon: Users, title: "10k+ Practitioners", desc: "Trust the practice" },
            ].map((item, i) => (
              <RevealOnScroll key={i} delay={i * 0.1} className="text-center">
                <div className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center" style={{ background: "var(--surface)" }}>
                  <item.icon size={20} style={{ color: "var(--sage-dark)" }} />
                </div>
                <h3 className="text-sm font-semibold mb-1" style={{ color: "var(--forest)" }}>{item.title}</h3>
                <p className="text-xs" style={{ color: "var(--stone)" }}>{item.desc}</p>
              </RevealOnScroll>
            ))}
          </div>
          {/* Breath wave strip */}
          <div className="breath-wave-container mt-8 justify-center" style={{ height: 20 }}>
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={i} className="breath-wave-bar" style={{ height: "100%", animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
        </div>
      </section>

      {/* === 3. Categories — Curved Card Stack === */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-2 mb-8">
            <span className="asana-number">02</span>
            <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
          </div>
          <RevealOnScroll>
            <h2 className="font-display text-4xl md:text-5xl font-light mb-2" style={{ color: "var(--forest)" }}>
              Shop by practice
            </h2>
            <p className="text-sm mb-12" style={{ color: "var(--text-secondary)" }}>
              Five categories, each crafted for a different part of your journey
            </p>
          </RevealOnScroll>

          <div className="space-y-4">
            {categories.map((cat, i) => (
              <RevealOnScroll key={cat.id} delay={i * 0.08}>
                <Link
                  href={`/shop?cat=${cat.slug}`}
                  className="block group relative overflow-hidden rounded-[28px] transition-all duration-500 hover:shadow-xl"
                  style={{ background: i % 2 === 0 ? "var(--surface)" : "var(--bone-warm)" }}
                >
                  <div className="flex flex-col md:flex-row items-stretch">
                    <div className="md:w-1/3 aspect-video md:aspect-auto overflow-hidden">
                      {catImages[cat.slug] && (
                        <img
                          src={catImages[cat.slug]}
                          alt={cat.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="flex-1 p-6 md:p-8 flex flex-col justify-center">
                      <h3 className="font-display text-2xl font-semibold mb-2" style={{ color: "var(--forest)" }}>
                        {cat.name}
                      </h3>
                      <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>
                        {cat.description}
                      </p>
                      <span className="text-sm font-medium flex items-center gap-1" style={{ color: "var(--sage-dark)" }}>
                        Explore <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* === 4. Featured Products — Staggered Offset Grid === */}
      <section className="py-24 px-4" style={{ background: "var(--bone-warm)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-2 mb-8">
            <span className="asana-number">03</span>
            <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
          </div>
          <RevealOnScroll>
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="font-display text-4xl md:text-5xl font-light" style={{ color: "var(--forest)" }}>
                  Featured gear
                </h2>
                <p className="text-sm mt-2" style={{ color: "var(--text-secondary)" }}>
                  Handpicked from our practice-tested collection
                </p>
              </div>
              <Link href="/shop" className="btn-ghost text-sm hidden md:flex">
                View All <ArrowRight size={14} />
              </Link>
            </div>
          </RevealOnScroll>

          {/* Staggered offset — alternating left/right */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featured.map((product, i) => (
              <RevealOnScroll key={product.id} delay={i * 0.1} className={i % 2 === 0 ? "md:mt-0" : "md:mt-12"}>
                <ProductCard product={product} />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* === 5. Brand Story — Sticky Scroll === */}
      <section className="relative overflow-hidden py-24 px-4">
        <div className="section-editorial-image" aria-hidden="true">
          <img src="/editorial/pranam-material-morning.png" alt="" />
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 mb-8">
            <span className="asana-number">04</span>
            <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
          </div>
          <RevealOnScroll>
            <h2 className="font-display text-4xl md:text-5xl font-light mb-12" style={{ color: "var(--forest)" }}>
              The practice behind the gear
            </h2>
          </RevealOnScroll>

          <div className="space-y-16">
            {[
              { title: "It started on a mat in Rishikesh", body: "Hours of practice on a thin, worn mat taught us what matters: grip that holds, cushion that lasts, materials that respect the floor beneath you." },
              { title: "Natural rubber. Cork. Organic cotton.", body: "We source materials that perform better and age gracefully. No PVC, no cheap foam that flattens in a month. Just materials that earn their place on your mat." },
              { title: "Built for your practice, not your closet", body: "Every product is tested by teachers and practitioners before it reaches our shop. If it doesn't hold up to daily use, it doesn't make the cut." },
            ].map((panel, i) => (
              <RevealOnScroll key={i} delay={i * 0.15}>
                <div className="flex gap-6">
                  <span className="font-display text-3xl font-light italic shrink-0" style={{ color: "var(--sage-light)" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-medium mb-3" style={{ color: "var(--forest)" }}>
                      {panel.title}
                    </h3>
                    <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      {panel.body}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* === 6. Recovery Guide === */}
      <section className="relative overflow-hidden py-24 px-4" style={{ background: "var(--forest)" }}>
        <div className="section-editorial-image section-editorial-image--dark" aria-hidden="true">
          <img src="/editorial/pranam-recovery-light.png" alt="" />
        </div>
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-2 mb-8">
            <span className="asana-number" style={{ color: "var(--sage-light)", opacity: 0.3 }}>05</span>
            <div className="flex-1 h-px" style={{ background: "rgba(155,152,136,0.2)" }} />
          </div>
          <RevealOnScroll>
            <h2 className="font-display text-4xl md:text-5xl font-light mb-12" style={{ color: "var(--bone)" }}>
              Practice guides
            </h2>
          </RevealOnScroll>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Post-Practice Recovery", time: "5 min read", desc: "Why the first 10 minutes after practice matter most for muscle recovery and flexibility gains." },
              { title: "Foam Rolling 101", time: "8 min read", desc: "A beginner's guide to foam roller techniques for common tight spots from yoga and fitness." },
              { title: "Breath & Restore", time: "6 min read", desc: "The 4-7-8 breathing pattern explained, with a 5-minute routine you can do anywhere." },
            ].map((guide, i) => (
              <RevealOnScroll key={i} delay={i * 0.1}>
                <div className="card-organic h-full" style={{ background: "rgba(245,241,234,0.05)", borderColor: "rgba(155,152,136,0.15)" }}>
                  <h3 className="font-display text-xl font-medium mb-2" style={{ color: "var(--bone)" }}>
                    {guide.title}
                  </h3>
                  <p className="text-xs mb-3" style={{ color: "var(--sage-light)" }}>{guide.time}</p>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--stone-light)" }}>
                    {guide.desc}
                  </p>
                  <Link href="/practice-guides" className="text-sm font-medium mt-4 inline-flex items-center gap-1" style={{ color: "var(--wheat)" }}>
                    Read more <ArrowRight size={14} />
                  </Link>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* === 7. Community Spotlight === */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-2 mb-8">
            <span className="asana-number">06</span>
            <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
          </div>
          <RevealOnScroll>
            <h2 className="font-display text-4xl md:text-5xl font-light mb-12" style={{ color: "var(--forest)" }}>
              Studios we supply
            </h2>
          </RevealOnScroll>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Manduka", desc: "Studio-grade mats trusted by teachers worldwide" },
              { name: "Gaiam", desc: "Accessible props for every level of practice" },
              { name: "Jade Yoga", desc: "Natural rubber mats made in the USA" },
            ].map((brand, i) => (
              <RevealOnScroll key={i} delay={i * 0.1}>
                <div className="text-center p-8 rounded-[28px]" style={{ background: "var(--surface)" }}>
                  <h3 className="font-display text-xl font-semibold mb-2" style={{ color: "var(--forest)" }}>
                    {brand.name}
                  </h3>
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    {brand.desc}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* === 8. Reviews === */}
      <section className="py-24 px-4" style={{ background: "var(--bone-warm)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-2 mb-8">
            <span className="asana-number">07</span>
            <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
          </div>
          <RevealOnScroll>
            <h2 className="font-display text-4xl md:text-5xl font-light mb-12" style={{ color: "var(--forest)" }}>
              From the community
            </h2>
          </RevealOnScroll>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { product: "Natural Rubber Yoga Mat", location: "Portland, OR", quote: "The grip is unreal. Three months of hot yoga and zero slipping. Worth every penny." },
              { product: "Cork Yoga Block", location: "Austin, TX", quote: "Firm, solid, doesn't compress like foam blocks. The cork surface feels grounded." },
              { product: "8ft Yoga Strap", location: "Brooklyn, NY", quote: "Simple, well-made, the buckle holds tight. Exactly what a strap should be." },
            ].map((review, i) => (
              <RevealOnScroll key={i} delay={i * 0.1}>
                <div className="card-organic h-full">
                  <div className="flex gap-0.5 mb-3">
                    {[1,2,3,4,5].map(s => (
                      <span key={s} style={{ color: "var(--wheat)" }}>★</span>
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text)" }}>
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <div className="pt-3 border-t" style={{ borderColor: "var(--border)" }}>
                    <p className="text-sm font-medium" style={{ color: "var(--forest)" }}>
                      {review.product}
                    </p>
                    <p className="text-xs" style={{ color: "var(--stone)" }}>
                      {review.location}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          {/* Breath wave at bottom */}
          <div className="breath-wave-container mt-12 justify-center" style={{ height: 24 }}>
            {Array.from({ length: 35 }).map((_, i) => (
              <div key={i} className="breath-wave-bar" style={{ height: "100%", animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
