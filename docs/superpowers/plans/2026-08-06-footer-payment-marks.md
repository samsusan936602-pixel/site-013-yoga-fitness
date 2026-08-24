# Footer Payment Marks Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the handmade-looking payment badges in Pranam's footer with a compact, accessible `Secure payments` strip built from standard local brand icon components.

**Architecture:** `react-icons/si` provides the maintained brand glyphs as part of the application bundle. `PaymentIcons.tsx` exposes one typed payment-method list, `Footer.tsx` renders that list semantically, and the existing global stylesheet controls the single visual treatment and responsive wrapping.

**Tech Stack:** Next.js 15, React 19, TypeScript, `react-icons`, CSS custom properties, ESLint.

**Asset constraint:** No external image or CDN request is added; all six brand glyphs are bundled with the application.

---

### Task 1: Add and verify the standard icon dependency

**Files:**
- Modify: `D:\site-factory\sites\site-013-yoga-fitness\nextjs\package.json`
- Modify: `D:\site-factory\sites\site-013-yoga-fitness\nextjs\package-lock.json`

- [ ] **Step 1: Write the failing dependency guard**

Run from `D:\site-factory\sites\site-013-yoga-fitness\nextjs`:

```powershell
node -e "const p=require('./package.json'); if (!p.dependencies['react-icons']) { console.error('react-icons missing'); process.exit(1) }"
```

Expected: exits `1` and prints `react-icons missing`.

- [ ] **Step 2: Add the package without changing unrelated dependencies**

```powershell
npm install react-icons@^5.5.0
```

Expected: `package.json` and `package-lock.json` include `react-icons`; no application source files are changed by the command.

- [ ] **Step 3: Verify the dependency guard passes**

```powershell
node -e "const p=require('./package.json'); if (!p.dependencies['react-icons']) process.exit(1); console.log('react-icons present')"
```

Expected: prints `react-icons present` and exits `0`.

- [ ] **Step 4: Record the repository state**

This workspace has no Git metadata. Do not attempt a commit; report the changed files in the final handoff instead.

### Task 2: Replace custom paths with imported brand components

**Files:**
- Modify: `D:\site-factory\sites\site-013-yoga-fitness\nextjs\components\ui\PaymentIcons.tsx`
- Modify: `D:\site-factory\sites\site-013-yoga-fitness\nextjs\components\layout\Footer.tsx`
- Modify: `D:\site-factory\sites\site-013-yoga-fitness\nextjs\app\checkout\page.tsx`

- [ ] **Step 1: Write the failing source guard**

Run from `D:\site-factory\sites\site-013-yoga-fitness\nextjs`:

```powershell
node -e "const fs=require('fs'); const s=fs.readFileSync('components/ui/PaymentIcons.tsx','utf8'); if (!s.includes('react-icons/si') || /<path\b|<circle\b|<rect\b/.test(s)) { console.error('payment icons are not imported brand components'); process.exit(1) }"
```

Expected: exits `1` because the current file contains handmade SVG paths.

- [ ] **Step 2: Implement the typed payment-method registry**

Replace the bespoke SVG components with this import and list:

```tsx
import type { IconType } from "react-icons";
import {
  SiAmericanexpress,
  SiApplepay,
  SiDiscover,
  SiMastercard,
  SiPaypal,
  SiVisa,
} from "react-icons/si";

export type PaymentMethod = {
  name: string;
  Icon: IconType;
};

export const paymentMethods: PaymentMethod[] = [
  { name: "Visa", Icon: SiVisa },
  { name: "Mastercard", Icon: SiMastercard },
  { name: "American Express", Icon: SiAmericanexpress },
  { name: "Discover", Icon: SiDiscover },
  { name: "PayPal", Icon: SiPaypal },
  { name: "Apple Pay", Icon: SiApplepay },
];
```

Update `Footer.tsx` to import `paymentMethods`, render an unordered list with `aria-label="Accepted payment methods"`, keep the visible label `Secure payments`, and give each glyph `aria-hidden="true"` plus an accompanying visually-hidden full name. Do not make the payment marks links or buttons. Update `app/checkout/page.tsx` to import the same registry, so the checkout step keeps the six accepted payment marks without maintaining a separate set of icon exports.

- [ ] **Step 3: Verify imported icons and six method names**

```powershell
node -e "const fs=require('fs'); const s=fs.readFileSync('components/ui/PaymentIcons.tsx','utf8'); const names=['Visa','Mastercard','American Express','Discover','PayPal','Apple Pay']; if (!s.includes('react-icons/si') || /<path\b|<circle\b|<rect\b/.test(s) || !names.every(n=>s.includes(n))) process.exit(1); console.log('payment icon registry: PASS')"
```

Expected: prints `payment icon registry: PASS` and exits `0`.

### Task 3: Apply the compact, monochrome footer treatment

**Files:**
- Modify: `D:\site-factory\sites\site-013-yoga-fitness\nextjs\app\globals.css`

- [ ] **Step 1: Write the failing visual-style source guard**

Run from `D:\site-factory\sites\site-013-yoga-fitness\nextjs`:

```powershell
node -e "const fs=require('fs'); const s=fs.readFileSync('app/globals.css','utf8'); if (!s.includes('.payment-marks__list') || !s.includes('color: var(--bone)')) { console.error('compact payment strip styles missing'); process.exit(1) }"
```

Expected: exits `1` because the list and monochrome styling do not exist yet.

- [ ] **Step 2: Implement the strip styles**

Replace the old fixed white-card rules with these component rules:

```css
.payment-marks { display: flex; align-items: center; gap: 0.8rem; margin-bottom: 1.5rem; color: var(--bone); }
.payment-marks__label { color: var(--stone-light); font-size: 0.72rem; letter-spacing: 0.08em; text-transform: uppercase; white-space: nowrap; }
.payment-marks__list { display: flex; flex-wrap: wrap; align-items: center; gap: 0.95rem; margin: 0; padding: 0; list-style: none; }
.payment-mark { display: grid; place-items: center; min-width: 1.8rem; height: 1.35rem; color: var(--bone); opacity: 0.9; transition: opacity 180ms var(--ease-organic); }
.payment-mark:hover { opacity: 1; }
.payment-mark__icon { width: 1.75rem; height: 1.15rem; }
@media (max-width: 640px) { .payment-marks { align-items: flex-start; flex-direction: column; gap: 0.55rem; } .payment-marks__list { gap: 0.8rem 1rem; } }
```

Keep all non-payment footer styles unchanged. The visible glyphs inherit `var(--bone)` so no competitor brand colors disrupt the Sage/Forest palette.

- [ ] **Step 3: Verify the styling guard passes**

```powershell
node -e "const fs=require('fs'); const s=fs.readFileSync('app/globals.css','utf8'); if (!s.includes('.payment-marks__list') || !s.includes('color: var(--bone)') || s.includes('width: 3.25rem')) process.exit(1); console.log('payment strip styles: PASS')"
```

Expected: prints `payment strip styles: PASS` and exits `0`.

### Task 4: Validate application integration

**Files:**
- Verify: `D:\site-factory\sites\site-013-yoga-fitness\nextjs\components\layout\Footer.tsx`
- Verify: `D:\site-factory\sites\site-013-yoga-fitness\nextjs\app\globals.css`

- [ ] **Step 1: Run lint**

```powershell
npm run lint
```

Expected: exits `0`; report any pre-existing warnings separately.

- [ ] **Step 2: Run the production build**

```powershell
npm run build
```

Expected: production build exits `0`.

- [ ] **Step 3: Verify the home route through Node HTTP**

```powershell
node -e "const http=require('http');const req=http.get({hostname:'127.0.0.1',port:3213,path:'/',timeout:120000},res=>{console.log('HOME:',res.statusCode);process.exit(res.statusCode===200?0:1)});req.on('timeout',()=>{req.destroy();process.exit(1)});req.on('error',()=>process.exit(1));"
```

Expected: prints `HOME: 200` and exits `0`.

- [ ] **Step 4: Visually inspect the local preview**

At desktop width and a 375px viewport, verify the `Secure payments` label is legible, each of six glyphs is equally weighted, no old white cards remain, and no horizontal overflow occurs.

- [ ] **Step 5: Record the repository state**

This workspace has no Git metadata. Do not attempt a commit; state that fact in the handoff.
