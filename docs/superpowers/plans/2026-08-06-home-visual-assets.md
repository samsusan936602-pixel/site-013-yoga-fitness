# Pranam Homepage Visual Assets Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a copy-led, centered-text Pranam hero using a generated product-free studio backdrop plus real localized product imagery, then polish the footer payment marks.

**Architecture:** The hero uses three visual layers: a local editorial background, real `/products/` catalog assets at the outside edges, and the existing centered semantic content. New editorial files live in `public/editorial/`; no generated image is ever used as a product photo. Footer payment SVGs remain React components, while a shared CSS container establishes consistent sizing and spacing.

**Tech Stack:** Next.js 15, React 19, Tailwind CSS v4, Framer Motion 11, local raster assets, existing React SVG payment components.

---

## File structure

- Create: `public/editorial/pranam-find-your-ground-hero.png` — selected product-free studio backdrop.
- Create: `public/editorial/pranam-material-morning.png` — product-free supporting promotional background.
- Create: `public/editorial/pranam-recovery-light.png` — product-free supporting promotional background.
- Modify: `app/page.tsx:3-91` — derive a real yoga-mat foreground asset and replace the current catalog-only hero stage.
- Modify: `app/globals.css` — add hero-layer and payment-mark presentation classes.
- Modify: `components/layout/Footer.tsx:132-147` — render payment marks inside the shared presentation container.
- Verify: `package.json` scripts, `node audit.cjs`, `npm run lint`, `npm run build`, and a Node `http.get` home request.

### Task 1: Create and localize promotional artwork

**Files:**
- Create: `public/editorial/pranam-find-your-ground-hero.png`
- Create: `public/editorial/pranam-material-morning.png`
- Create: `public/editorial/pranam-recovery-light.png`

- [ ] **Step 1: Confirm the selected hero source is product-free**

Inspect `C:\Users\app\.codex\generated_images\019fd6cd-f4d8-7b33-b057-4467c1a811db\exec-6a687bdb-89a3-48f3-bf40-c8acfbab5c87.png` and verify it has no logo, product, visible face, text, or watermark. It must retain a clear central field for these live page strings:

```text
Find your ground
Mindful gear for the practice, made to last
```

- [ ] **Step 2: Copy the selected backdrop into the site**

Run:

```powershell
New-Item -ItemType Directory -Force public/editorial
Copy-Item -LiteralPath 'C:\Users\app\.codex\generated_images\019fd6cd-f4d8-7b33-b057-4467c1a811db\exec-6a687bdb-89a3-48f3-bf40-c8acfbab5c87.png' -Destination 'public/editorial/pranam-find-your-ground-hero.png'
```

Expected: `public/editorial/pranam-find-your-ground-hero.png` exists and has non-zero length.

- [ ] **Step 3: Generate the two supporting backgrounds**

Use the built-in image generation tool twice, one image per prompt. Both files are editorial background layers, so the prompts must prohibit all merchandise, product close-ups, labels, logos, text, and watermarks.

```text
Use case: photorealistic-natural
Asset type: product-free website promotional background
Primary request: sunlit natural material study for Pranam's education section
Scene/backdrop: bone-white plaster, muted clay shadow, sage linen, pale oak and a softly out-of-focus botanical silhouette
Composition/framing: wide landscape with generous uncluttered negative space for live copy
Lighting/mood: quiet early-morning natural light, grounded and tactile
Color palette: sage #7A8B6F, clay #C17B5C, bone #F5F1EA, forest #2C3A2E
Text (verbatim): none
Constraints: no products, product likenesses, logos, labels, people, text, watermark, collage
```

```text
Use case: photorealistic-natural
Asset type: product-free website promotional background
Primary request: restorative evening-light studio detail for Pranam's recovery section
Scene/backdrop: warm bone plaster, a low clay bench, soft sage curtain shadow, pale timber floor and calm open space
Composition/framing: wide landscape with a clear dark-enough edge for white live copy, no focal item
Lighting/mood: late-afternoon quiet, restorative, organic
Color palette: sage #7A8B6F, clay #C17B5C, bone #F5F1EA, forest #2C3A2E
Text (verbatim): none
Constraints: no products, product likenesses, logos, labels, people, text, watermark, collage
```

Copy the resulting files to the two planned `public/editorial/` paths.

- [ ] **Step 4: Validate local delivery**

Run:

```powershell
Get-ChildItem public/editorial | Select-Object Name,Length
```

Expected: all three semantic files are present and non-empty. Do not commit: this workspace is not a Git repository.

### Task 2: Replace the hero stage with a copy-led product composition

**Files:**
- Modify: `app/page.tsx:20-91`
- Modify: `app/globals.css`

- [ ] **Step 1: Select real foreground product data**

In `app/page.tsx`, derive from the local catalog instead of hardcoding a source:

```ts
const yogaMats = products.filter((product) => product.categorySlug === "yoga-mats" && product.images.length > 0);
const heroMat = yogaMats.find((product) => product.id === "pranam-0030") ?? yogaMats[0];
```

The only visible merchandise must use `heroMat.images[0]`, preserving its original local image pixels and alt text from `heroMat.title`.

- [ ] **Step 2: Write the failing static guard**

Run this command before the hero replacement:

```powershell
node -e "const fs=require('fs');const s=fs.readFileSync('app/page.tsx','utf8');if(s.includes('pranam-find-your-ground-hero.png')&&s.includes('heroMat.images[0]'))process.exit(0);console.error('copy-led hero layers are missing');process.exit(1)"
```

Expected: failure with `copy-led hero layers are missing`.

- [ ] **Step 3: Implement the three hero layers**

Replace the current `yMid` centered image wrapper with the following structural pattern, while retaining the existing `motion` transforms and the centered copy block:

```tsx
<motion.div style={{ y: yBg }} className="hero-editorial-backdrop" aria-hidden="true">
  <img src="/editorial/pranam-find-your-ground-hero.png" alt="" />
  <div className="hero-editorial-wash" />
</motion.div>

{heroMat && (
  <motion.div style={{ y: yMid, opacity }} className="hero-product-stage" aria-hidden="true">
    <img src={heroMat.images[0]} alt="" className="hero-product-stage__mat" />
  </motion.div>
)}
```

Add the compact commerce cue below the existing CTA:

```tsx
{heroMat && (
  <Link href="/shop?cat=yoga-mats" className="hero-product-cue">
    <span>Yoga Mats</span>
    <span>From ${heroMat.price.toFixed(2)}</span>
    <ArrowRight size={14} aria-hidden="true" />
  </Link>
)}
```

Keep the primary CTA pointing to `/shop`. The new category cue is the only added shopping path.

- [ ] **Step 4: Add responsive visual rules**

Add these focused classes in `app/globals.css`:

```css
.hero-editorial-backdrop { position:absolute; inset:0; overflow:hidden; background:var(--bone-warm); }
.hero-editorial-backdrop img { width:100%; height:100%; object-fit:cover; object-position:center; }
.hero-editorial-wash { position:absolute; inset:0; background:linear-gradient(90deg,rgba(245,241,234,.32),rgba(245,241,234,.08) 50%,rgba(245,241,234,.26)); }
.hero-product-stage { position:absolute; inset:0; z-index:10; pointer-events:none; display:flex; align-items:flex-end; justify-content:flex-start; padding:clamp(5rem,12vw,11rem) clamp(1rem,7vw,7rem) 2rem; }
.hero-product-stage__mat { width:min(27vw,22rem); max-height:55vh; object-fit:contain; mix-blend-mode:multiply; filter:drop-shadow(0 1.5rem 1.75rem rgba(44,58,46,.18)); transform:rotate(-8deg); }
.hero-product-cue { display:inline-flex; align-items:center; gap:.5rem; margin-top:1rem; padding:.55rem .85rem; border:1px solid rgba(44,58,46,.18); border-radius:999px; background:rgba(245,241,234,.76); color:var(--forest); font-size:.75rem; font-weight:600; backdrop-filter:blur(12px); }
@media (max-width:640px) { .hero-product-stage { justify-content:flex-end; align-items:flex-end; padding:4rem 1rem 1rem; opacity:.72; } .hero-product-stage__mat { width:44vw; max-height:34vh; } }
```

- [ ] **Step 5: Run the static guard again**

Run the Step 2 command.

Expected: exit code 0. Then run `npm run lint`.

Expected: exit code 0 with no lint errors.

### Task 3: Apply supporting editorial imagery without replacing product evidence

**Files:**
- Modify: `app/page.tsx:212-323`
- Modify: `app/globals.css`

- [ ] **Step 1: Write the failing static guard**

```powershell
node -e "const fs=require('fs');const s=fs.readFileSync('app/page.tsx','utf8');if(s.includes('pranam-material-morning.png')&&s.includes('pranam-recovery-light.png'))process.exit(0);console.error('supporting editorial layers are missing');process.exit(1)"
```

Expected: failure with `supporting editorial layers are missing`.

- [ ] **Step 2: Add decorative background layers only**

Add `aria-hidden="true"` wrappers to the Brand Story and Recovery Guide sections using the two local `/editorial/` files. Use empty `alt` values. Do not replace product cards, category images, category counts, or any `ProductCard` images.

```tsx
<div className="section-editorial-image" aria-hidden="true">
  <img src="/editorial/pranam-material-morning.png" alt="" />
</div>
```

For the Recovery Guide use `/editorial/pranam-recovery-light.png`. Preserve existing section text and the Breath Wave.

- [ ] **Step 3: Add contained layer styling**

```css
.section-editorial-image { position:absolute; inset:0; overflow:hidden; pointer-events:none; opacity:.16; }
.section-editorial-image img { width:100%; height:100%; object-fit:cover; }
.section-editorial-image + * { position:relative; z-index:1; }
```

Ensure each altered section has `relative overflow-hidden` so the decorative image does not escape.

- [ ] **Step 4: Verify the static guard and accessibility surface**

Run the Step 1 command again, followed by:

```powershell
npm run lint
```

Expected: both commands exit 0; visual backgrounds remain decorative and product imagery remains local catalog imagery.

### Task 4: Normalize footer payment marks

**Files:**
- Modify: `components/layout/Footer.tsx:132-147`
- Modify: `app/globals.css`

- [ ] **Step 1: Write the failing static guard**

```powershell
node -e "const fs=require('fs');const s=fs.readFileSync('components/layout/Footer.tsx','utf8');if(s.includes('payment-mark')&&s.includes('payment-mark__icon'))process.exit(0);console.error('payment mark presentation classes are missing');process.exit(1)"
```

Expected: failure with `payment mark presentation classes are missing`.

- [ ] **Step 2: Implement shared footer markup**

Replace the current 48×32 tile markup with:

```tsx
<div className="payment-marks" aria-label="Accepted payment methods">
  <span className="payment-marks__label">We accept</span>
  {[
    { name: "Visa", Icon: VisaIcon }, { name: "Mastercard", Icon: MastercardIcon },
    { name: "AMEX", Icon: AmexIcon }, { name: "Discover", Icon: DiscoverIcon },
    { name: "PayPal", Icon: PayPalIcon }, { name: "Apple Pay", Icon: ApplePayIcon },
  ].map(({ name, Icon }) => (
    <span key={name} className="payment-mark" title={name}>
      <Icon className="payment-mark__icon" />
    </span>
  ))}
</div>
```

- [ ] **Step 3: Add optical-size CSS**

```css
.payment-marks { display:flex; flex-wrap:wrap; align-items:center; gap:.5rem; margin-bottom:1.5rem; }
.payment-marks__label { margin-right:.25rem; color:var(--stone-light); font-size:.75rem; }
.payment-mark { display:grid; place-items:center; width:3.25rem; height:2.2rem; padding:.22rem; border:1px solid rgba(245,241,234,.22); border-radius:.7rem; background:rgba(245,241,234,.96); box-shadow:0 .4rem 1.2rem rgba(0,0,0,.1); }
.payment-mark__icon { display:block; width:100%; height:100%; }
@media (max-width:640px) { .payment-marks { gap:.4rem; } .payment-marks__label { width:100%; margin-bottom:.2rem; } }
```

- [ ] **Step 4: Verify footer code**

Run the Step 1 command again, then `npm run lint`.

Expected: both commands exit 0; the six methods remain Visa, Mastercard, AMEX, Discover, PayPal, and Apple Pay.

### Task 5: Full verification

**Files:**
- Verify: `app/page.tsx`, `app/globals.css`, `components/layout/Footer.tsx`, `public/editorial/`

- [ ] **Step 1: Build the production bundle**

Run:

```powershell
npm run build
```

Expected: exit code 0.

- [ ] **Step 2: Run the data audit**

Run:

```powershell
node audit.cjs
```

Expected: `ALL PASS`; the new editorial image paths must not introduce CDN references into product data.

- [ ] **Step 3: Run the local home check**

Start the provided development server only when port 3213 is not already serving this project. Then run:

```powershell
node -e "const http=require('http');const req=http.get({hostname:'127.0.0.1',port:3213,path:'/',timeout:120000},res=>{let d='';res.on('data',c=>d+=c);res.on('end',()=>{console.log('HOME:',res.statusCode);process.exit(res.statusCode===200?0:1);})});req.on('timeout',()=>{console.log('TIMEOUT');req.destroy();process.exit(1);});req.on('error',e=>{console.log('ERROR:',e.message);process.exit(1);});"
```

Expected: `HOME: 200`.

- [ ] **Step 4: Visual acceptance check**

At desktop and 375px width verify: the text remains centered and readable; a real yoga mat is visibly present but outside the text zone; Hero CTA and category cue are keyboard reachable; no horizontal scroll appears; all payment marks have equal optical size; and the Footer Breath Wave remains visible.

- [ ] **Step 5: Record delivery state**

Document the three new local editorial assets and checks run in `HANDOFF.md`. Do not commit because this directory has no `.git` repository.
