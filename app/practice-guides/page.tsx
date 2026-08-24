"use client";

import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import Link from "next/link";

interface Guide {
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
}

const guides: Guide[] = [
  {
    title: "How to Choose Your First Yoga Mat",
    excerpt: "Material, thickness, grip, and size — a practical guide to selecting a mat that fits your practice style and budget without compromising on natural materials.",
    category: "Beginner",
    readTime: "3 min read",
  },
  {
    title: "Cork vs. Natural Rubber: Which Surface Is Right for You?",
    excerpt: "Both are natural, both grip well, but they behave differently in hot, humid, and restorative practices. We break down the trade-offs honestly.",
    category: "Materials",
    readTime: "3 min read",
  },
  {
    title: "Using Blocks to Deepen Your Practice",
    excerpt: "Blocks are not just for beginners. From supported backbends to half-moon alignment, learn how cork blocks can transform your asana practice.",
    category: "Props",
    readTime: "3 min read",
  },
  {
    title: "Resistance Band Routine for Mobility",
    excerpt: "A 15-minute natural latex band routine targeting hips, shoulders, and thoracic spine. Suitable for rest days or as a warm-up before practice.",
    category: "Fitness",
    readTime: "3 min read",
  },
  {
    title: "Post-Practice Recovery with Foam Rollers",
    excerpt: "When and how to use EVA foam rollers for myofascial release after yoga or strength training. Technique matters more than pressure.",
    category: "Recovery",
    readTime: "3 min read",
  },
  {
    title: "Caring for Natural Material Gear",
    excerpt: "Cleaning, storing, and extending the life of cork, rubber, and organic cotton products. Simple habits that add years to your gear.",
    category: "Care",
    readTime: "3 min read",
  },
];

export default function PracticeGuidesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <RevealOnScroll>
        <p className="text-sm font-medium tracking-widest uppercase mb-3" style={{ color: "var(--sage-dark)" }}>
          Learn
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-light leading-tight mb-4" style={{ color: "var(--forest)" }}>
          Practice Guides
        </h1>
        <p className="text-lg mb-12" style={{ color: "var(--text-secondary)" }}>
          Short, practical reads to help you choose, use, and care for your gear.
        </p>
      </RevealOnScroll>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {guides.map((guide, i) => (
          <RevealOnScroll key={guide.title} delay={Math.min(i * 0.08, 0.4)}>
            <Link href="/practice-guides" className="block">
              <div className="card-organic h-full flex flex-col">
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase"
                    style={{ background: "var(--surface)", color: "var(--sage-dark)" }}
                  >
                    {guide.category}
                  </span>
                  <span className="text-xs" style={{ color: "var(--stone)" }}>
                    {guide.readTime}
                  </span>
                </div>
                <h2 className="font-display text-xl font-medium mb-2" style={{ color: "var(--forest)" }}>
                  {guide.title}
                </h2>
                <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--text-secondary)" }}>
                  {guide.excerpt}
                </p>
                <span className="mt-4 text-sm font-medium link-underline" style={{ color: "var(--sage-dark)" }}>
                  Read guide →
                </span>
              </div>
            </Link>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  );
}
