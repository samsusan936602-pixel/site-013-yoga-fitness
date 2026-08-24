# Pranam homepage visual asset refresh

## Goal

Improve the homepage's first-impression quality and product clarity without changing the catalog or inventing product photography. The hero keeps centered copy and converts the visual from a single catalog image into a composed campaign scene with real catalog products visibly supporting the shopping action.

## Copy-led visual direction

The existing centered hero copy remains live HTML, not embedded into any generated image:

- Headline: `Find your ground`
- Supporting line: `Mindful gear for the practice, made to last`

The campaign art must therefore communicate grounded practice through the tactile floor plane, quiet early light, natural materials, and a stable upright pose. It must leave the horizontal center clear enough that these exact lines and the CTA remain readable at every breakpoint.

## Visual direction

- **Backdrop:** use a 16:9 AI-generated, product-free morning studio scene that expresses the copy-led grounding concept: warm bone light on a visible floor plane, clay architecture, sage linen, and a soft central low-detail field.
- **Product truth:** use existing files under `public/products/` only for visible merchandise. Do not generate, retouch, or synthesize product details.
- **Hero composition:** retain the centered headline, subheading, and CTA. Place real yoga-mat product imagery at the outside lower edges with restrained blending and an organic shadow; the center remains clear at desktop and mobile widths.
- **Commerce cue:** add one concise, accessible product path beneath the CTA (category label, entry price, and a link to Yoga Mats) so the scene immediately offers a purchasable next step.
- **Support imagery:** replace only non-product promotional backdrops in the homepage story, guide, and community/review areas. Use generated product-free studio details as environmental background layers; use existing catalog images wherever a product is visible.
- **Payment marks:** retain the six existing payment methods, but give each a consistent optical container: matching dimensions, warm off-white surface, subtle clay-tinted outline, resilient SVG sizing, and no uneven padding.

## Asset plan

1. Copy the selected generated hero image into `public/editorial/` with a stable semantic filename.
2. Generate two compatible product-free editorial companion images: a sunlit material/detail scene and a recovery/rest scene. Both must avoid products, logos, text, and people with visible faces.
3. Use the current localized yoga-mat images as foreground commerce assets, not generated substitutes. Select only images whose aspect ratio and crop work at the hero edge.
4. Keep all product URLs local. New editorial imagery also stays in `public/editorial/`.

## Component changes

### `app/page.tsx`

- Replace the existing central catalog-only hero image with a three-layer composition: studio backdrop, product foreground, and centered copy.
- Preserve current Framer Motion parallax and `cubic-bezier(0.32, 0.72, 0, 1)` motion behavior.
- Add the compact Yoga Mats commerce cue and retain the existing scroll indicator.
- Apply companion imagery only to promotional sections that do not represent a particular SKU.

### `app/globals.css`

- Add narrowly scoped hero editorial and product-stage classes.
- Provide responsive crop, contrast, and reduced-motion rules. Do not change site tokens or signature visual elements.

### `components/ui/PaymentIcons.tsx` and `components/layout/Footer.tsx`

- Preserve SVG payment marks and semantic names.
- Normalize each mark's viewBox use, container geometry, padding, borders, and color handling.
- Use a labeled payment group that wraps cleanly from desktop to mobile.

## Data and behavior

- Hero product links point to the Yoga Mats category and do not introduce new pricing claims beyond catalog-derived display data.
- Images load locally from `/editorial/` and `/products/`; no CDN or external image request is added.
- All images receive descriptive alt text. Decorative atmosphere layers use empty alt text and remain ignored by assistive technologies.
- On narrow viewports, product foreground shifts below and away from the centered copy rather than being hidden behind it.

## Failure handling

- If an editorial image fails, the hero keeps the existing bone-to-clay gradient and remains fully readable.
- If a foreground product asset fails, its image hides without collapsing hero copy or the product link.
- Payment SVGs remain inside fixed-size containers so a malformed viewBox cannot change footer layout.

## Verification

1. Run TypeScript/lint/build checks appropriate to existing scripts.
2. Start the Next dev server without terminating unrelated processes; verify the home route with the supplied Node `http.get` method.
3. Check desktop and 375px mobile visual states: centered copy legibility, product visibility, no horizontal overflow, and clean payment-icon wrapping.
4. Run `node audit.cjs` and confirm no CDN image references or product-data regressions.
5. Inspect the rendered hero against the selected editorial asset and verify that real products are never represented by AI-generated pixels.
