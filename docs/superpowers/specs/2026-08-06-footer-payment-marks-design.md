# Footer payment marks refresh

## Goal

Make the accepted-payment strip feel credible, quiet, and visually consistent with Pranam's Forest footer, without changing checkout behavior or the supported methods.

## Approved direction

Use a compact, single-line `Secure payments` strip. Six standard brand icon resources — Visa, Mastercard, American Express, Discover, PayPal, and Apple Pay — appear at the same optical size in a warm bone-toned monochrome treatment.

The previous independent white cards are removed. Each mark instead sits on the Forest footer surface with a very subtle shared separator treatment only when needed for focus. This keeps the marks legible while avoiding the chunky, mismatched-card appearance seen in the current footer.

## Component boundaries

- `components/ui/PaymentIcons.tsx` owns the imported standard icon resources and accessible labels. It must not contain hand-drawn or approximate brand SVGs.
- `components/layout/Footer.tsx` owns the semantic payment list and preserves the six existing payment method names.
- `app/globals.css` owns the responsive strip layout, optical sizing, color treatment, and focus state.

## Behavior and accessibility

- Keep the payment group label visible as `Secure payments`.
- Render each payment method as a labelled list item; screen readers receive the full method name.
- Retain keyboard-visible focus if a payment mark is made interactive in the future; the current display stays informational.
- On narrow screens, the label occupies its own line and the icons wrap evenly with no clipping or horizontal scroll.

## Assets

- Use an established icon library's official brand paths, stored and rendered locally through the application bundle.
- Do not create, modify, or approximate payment logos with inline SVG or CSS art.
- No external image or CDN request is introduced.

## Verification

1. Confirm each of the six accessible labels remains present in the footer source.
2. Run lint and production build.
3. Verify the home route with Node `http.get`.
4. Inspect desktop and narrow footer rendering for balanced spacing, contrast, and wrapping.
