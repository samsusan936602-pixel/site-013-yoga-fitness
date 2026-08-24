# SITE-013 — Yoga & Fitness Accessories

## Brand
- **Name**: Pranam
- **Tagline**: Gear for the practice
- **Domain**: pranam.co
- **Target**: 25-45yr, wellness-focused, $40k-120k income, values sustainability + mindful movement
- **Tone**: Grounded, warm, intentional, quietly confident
- **Competitors**: Manduka, Alo Yoga, Liforme, B Yoga

## Categories (5)
| # | Slug | Name | Target | Keywords |
|---|------|------|--------|----------|
| 1 | yoga-mats | Yoga Mats | 30 | yoga mat, travel mat, mat towel |
| 2 | props-blocks | Props & Blocks | 25 | yoga block, strap, bolster, wheel |
| 3 | resistance-bands | Resistance Bands | 25 | resistance band, loop band, tube band |
| 4 | foam-rollers | Foam Rollers & Recovery | 20 | foam roller, massage ball, recovery tool |
| 5 | bags-accessories | Bags & Accessories | 20 | yoga bag, mat strap, water bottle, towel |

## Design Direction: Natural Organic

### Palette
- **Primary**: Sage Green #7A8B6F (grounding, natural)
- **Secondary**: Warm Clay #C17B5C (earthy warmth)
- **Background**: Bone White #F5F1EA (warm, organic)
- **Ink**: Deep Forest #2C3A2E (dark text, not pure black)
- **Accent**: Golden Wheat #D4A84B (highlights, CTAs)
- **Muted**: Stone Gray #9B9888 (secondary text)

### Typography
- **Display**: Fraunces (variable serif, organic curves, editorial weight)
- **Body**: General Sans (clean, warm geometric sans, pairs with serif)
- Not in existing 22 fonts used

### Layout Features (from htmlrev.com research + original)
Extracted from browsing htmlrev.com templates:
1. **Curved Section Dividers** — organic SVG wave/curve transitions between sections (not straight lines)
2. **Sticky Scroll Storytelling** — brand story section uses scroll-pinned content that unfolds as you scroll
3. **Asymmetric Product Showcase** — products displayed in staggered offset grid, not uniform columns
4. **Floating Navigation Pill** — header uses floating rounded pill nav that sits below top edge (not flush to top)
5. **Practice Timer Strip** — signature visual: thin animated progress bar at top of page showing "breath rhythm" (4-7-8 breathing pattern animation)

### Signature Visual Elements (2 unique, appearing across pages)
1. **Breath Wave** — subtle animated SVG wave at bottom of every page footer, syncs to 4-7-8 breathing rhythm (inhale 4s, hold 7s, exhale 8s). Visual identity of the brand.
2. **Asana Number System** — each product section/page numbered with Sanskrit-inspired numerals (01/02/03) in large Fraunces italic, referencing traditional yoga sequence numbering

### Differentiation vs All 12 Existing Sites

| Dimension | Previous Sites | SITE-013 |
|-----------|---------------|----------|
| Hero | Left-right / Full-width / Z-stack / Diagonal / Grid Collage / Minimal Editorial / Text-Driven / Full-width dynamic | **Scroll-Driven Parallax Hero** — layered image planes that move at different speeds on scroll, with text that fades through |
| Categories | Bento / Horizontal scroll / List / Feature cards / Accordion / Tag Cloud / Grid Collage | **Curved Card Stack** — overlapping rounded cards with curved SVG dividers, each category a different earth tone |
| Product Display | 4-col grid / Masonry / Carousel / List+Thumb / Asymmetric | **Staggered Offset Grid** — products alternate left/right offset with curved connecting lines |
| Header | Sticky top bar (all 12) | **Floating Pill Nav** — rounded pill floating 12px below viewport top, blurs background |
| ProductCard | Image+title+price+quick-add (all 12) | **Material Badge + Curved Price Tag** — price in curved tab attached to bottom-right, material badge as small pill on image |
| CartDrawer | Centered modal (all 12) | **Bottom Sheet Drawer** — slides up from bottom on desktop, centered modal on mobile |
| Section Order | Varies but similar | Hero → Practice Timer intro → Categories (curved stack) → Featured (staggered) → Brand Story (sticky scroll) → Recovery Guide → Community Spotlight → Reviews |
| Animation | RevealOnScroll / Magnetic / RGB pulse / liquid-morph | **Scroll-Linked Parallax** + **Breath Wave Animation** + **Curve Reveal** (content reveals behind curved dividers) |
| Color | 12 palettes | Sage + Clay + Bone — natural earth tones, never used |
| Card Radius | Mixed sharp/pill (012) / uniform 12px (most) | **Organic Radii** — varying large radii (24px-32px), no sharp corners, soft and organic |

### Anti-AI-Slop Checklist
1. No blue-purple gradient — sage green + warm clay
2. No uniform card grids — staggered offset
3. No centered-everything hero — parallax layered hero
4. No Inter/Roboto — Fraunces + General Sans
5. No opacity:0.8 hover — curve-lift + shadow grow
6. No box-shadow:0 4px 6px — soft organic shadows with color tint
7. Non-uniform sections — curved dividers create rhythm
8. No border-radius:12px — organic radii 24-32px
9. No stock photos — all Shopify CDN
10. No AI default palette — sage + clay + bone

## Section Plan (8 sections, unique order)

### 1. Parallax Hero
- Layered images: yoga mat foreground (moves slow), person in pose midground (medium), studio background (fast)
- Headline fades in on scroll: "Find your ground"
- Subtitle: "Mindful gear for the practice, made to last"
- CTA: "Shop the collection" (curved pill button)
- Scroll indicator: animated lotus/petal

### 2. Practice Timer Intro (Trust Bar alternative)
- 4 trust signals with icons: Free Shipping $50+ / 7-Day Returns / Sustainable Materials / 10k+ Practitioners
- Background: subtle breath-wave animation strip
- Asana number "01" large in corner

### 3. Categories — Curved Card Stack
- 5 category cards overlapping with curved SVG dividers between them
- Each card: product image + category name + count + curved "explore" link
- Staggered vertical scroll reveal
- Asana number "02"

### 4. Featured Products — Staggered Offset Grid
- 4 products in alternating left/right offset pattern
- ProductCard with material badge + curved price tag
- Curved connecting lines between cards
- Asana number "03"

### 5. Brand Story — Sticky Scroll Storytelling
- Content pinned while scrolling through 3 panels:
  Panel 1: "It started on a mat in Rishikesh"
  Panel 2: "Natural rubber. Cork. Organic cotton."
  Panel 3: "Built for your practice, not your closet."
- Background images change per panel
- Asana number "04"

### 6. Recovery Guide (Educational)
- 3 guide cards: "Post-Practice Recovery" / "Foam Rolling 101" / "Breath & Restore"
- Each with reading time + curved card design
- Asana number "05"

### 7. Community Spotlight (Brand Proof)
- 3 community features: yoga studios we supply / retreat partners / teacher program
- Each with real brand names from product sources
- Asana number "06"

### 8. Reviews
- 3 reviews with specific product names + locations
- No fabricated ratings (reviewCount === reviews.length, all 0 initially)
- Section uses breath-wave as decorative element
- Asana number "07"

## Functional Requirements
- Header: Floating pill nav with search expand + user icon + cart badge
- Search: /search page with real-time results
- Checkout: 3-step with bank card form (cardholder, number, expiry, CVC)
- Login/Register/Account: full auth flow
- CartDrawer: Bottom sheet on desktop, centered modal on mobile
- Policy pages: 9 pages with physical address
- No social media buttons

## Technical Stack
- Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11
- next/font/google: Fraunces + General Sans
- cubic-bezier(0.32, 0.72, 0, 1)
- postcss.config.mjs required
- No output: 'export'

## Physical Address
500 Madison Ave, Suite 20, New York, NY 10022
