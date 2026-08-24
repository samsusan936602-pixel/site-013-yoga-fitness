export const siteConfig = {
  name: "Pranam",
  tagline: "Gear for the practice",
  description: "Mindful yoga and fitness accessories crafted from natural materials. Built for your practice, not your closet.",
  url: "https://pranam.co",
  email: "hello@pranam.co",
  phone: "(212) 555-0140",
  address: {
    line1: "500 Madison Ave",
    line2: "Suite 20",
    city: "New York",
    state: "NY",
    zip: "10022",
    country: "United States",
  },
  shipping: {
    freeShippingThreshold: 50,
    standardShipping: "5-7 business days",
    expressShipping: "2-3 business days",
  },
  legal: {
    returnsWindowDays: 7,
    companyLegalName: "Pranam Wellness Inc.",
    jurisdiction: "New York, NY",
  },
  social: {
    none: true,
  },
};

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
}

export const categories: Category[] = [
  {
    id: "cat-1",
    slug: "yoga-mats",
    name: "Yoga Mats",
    description: "Natural rubber and cork mats designed for grip, cushion, and longevity.",
  },
  {
    id: "cat-2",
    slug: "props-blocks",
    name: "Props & Blocks",
    description: "Cork blocks, straps, bolsters, and wheels to deepen your practice.",
  },
  {
    id: "cat-3",
    slug: "resistance-bands",
    name: "Resistance Bands",
    description: "Natural latex bands for strength training and mobility work.",
  },
  {
    id: "cat-4",
    slug: "foam-rollers",
    name: "Foam Rollers & Recovery",
    description: "EVA foam rollers and massage tools for post-practice recovery.",
  },
  {
    id: "cat-5",
    slug: "bags-accessories",
    name: "Bags & Accessories",
    description: "Mat carriers, towels, and grip accessories for the studio and beyond.",
  },
];

export const navLinks = [
  { label: "Shop All", href: "/shop" },
  { label: "Yoga Mats", href: "/shop?cat=yoga-mats" },
  { label: "Props", href: "/shop?cat=props-blocks" },
  { label: "Bands", href: "/shop?cat=resistance-bands" },
  { label: "Recovery", href: "/shop?cat=foam-rollers" },
  { label: "About", href: "/about" },
];
