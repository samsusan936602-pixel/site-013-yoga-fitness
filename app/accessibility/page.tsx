import { siteConfig } from "@/config/site";

export default function AccessibilityPage() {
  const address = `${siteConfig.address.line1}, ${siteConfig.address.line2}, ${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}`;

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="prose-legal">
        <h1 className="font-display text-3xl md:text-4xl font-light mb-2" style={{ color: "var(--forest)" }}>
          Accessibility Statement
        </h1>
        <p className="text-sm mb-8" style={{ color: "var(--stone)" }}>
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>

        <h2>1. Our Commitment to Accessibility</h2>
        <p>
          {siteConfig.legal.companyLegalName} (&ldquo;Pranam&rdquo;) is committed to making our website accessible
          to everyone, including individuals with disabilities. We believe that access to information and the
          ability to shop online is a right, not a privilege. We continuously work to improve the accessibility
          of our website to ensure it is usable by the widest possible audience.
        </p>

        <h2>2. Conformance Level</h2>
        <p>
          We strive to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA, which define
          requirements for designers and developers to improve accessibility for people with disabilities. WCAG
          2.1 Level AA is the standard referenced by the Americans with Disabilities Act (ADA) for web
          accessibility and is widely recognized as the benchmark for accessible web design.
        </p>

        <h2>3. Accessibility Features</h2>
        <p>Our website incorporates the following accessibility features:</p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>Semantic HTML structure with proper heading hierarchy (h1-h6)</li>
          <li>Descriptive alt text on all product images and informational graphics</li>
          <li>Keyboard navigation support — all interactive elements are reachable and operable via keyboard</li>
          <li>Visible focus indicators on all focusable elements</li>
          <li>Sufficient color contrast ratios (minimum 4.5:1 for normal text, 3:1 for large text)</li>
          <li>Form fields with associated label elements and clear error messaging</li>
          <li>Skip-to-content link for screen reader and keyboard users</li>
          <li>ARIA landmarks and roles where appropriate for enhanced screen reader navigation</li>
          <li>Support for browser zoom up to 200% without loss of content or functionality</li>
          <li>Reduced motion support via the <code>prefers-reduced-motion</code> media query</li>
        </ul>

        <h2>4. Americans with Disabilities Act (ADA)</h2>
        <p>
          We recognize that website accessibility is an important aspect of ADA compliance. While the ADA does
          not explicitly reference technical standards for websites, we align our practices with WCAG 2.1 Level
          AA as the prevailing standard. We monitor legal developments and update our practices accordingly to
          ensure continued compliance.
        </p>

        <h2>5. Third-Party Content</h2>
        <p>
          Some content on our website is provided by third parties, such as product images from our brand
          partners (Manduka, Gaiam, Jade Yoga, YogaDesign Lab, Liforme, HuggerMugger) and payment processing
          forms from Stripe and PayPal. While we require our partners to provide accessible content, we cannot
          guarantee that all third-party content meets WCAG 2.1 Level AA. If you encounter an accessibility
          issue with third-party content, please let us know and we will work with the provider to address it.
        </p>

        <h2>6. Known Limitations</h2>
        <p>
          Despite our efforts, some areas of our website may not yet fully meet WCAG 2.1 Level AA. Known
          limitations include:
        </p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>Some product images from brand partners may lack detailed alt text describing every visual element</li>
          <li>Video content, if present, may not have closed captions (we do not currently host video content)</li>
          <li>Some color combinations in product photography may have lower contrast than our standard text</li>
        </ul>
        <p>
          We are actively working to address these limitations and prioritize accessibility improvements in our
          development roadmap.
        </p>

        <h2>7. Feedback Mechanism</h2>
        <p>
          We welcome your feedback on the accessibility of our website. If you encounter an accessibility
          barrier, have difficulty using any part of our website, or have suggestions for improvement, please
          contact us:
        </p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>Email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
          <li>Phone: {siteConfig.phone}</li>
          <li>Mail: {address}</li>
        </ul>
        <p>
          When reporting an accessibility issue, please include the URL of the page, a description of the
          problem, and the assistive technology you are using (if applicable). We aim to respond to accessibility
          feedback within 2 business days and work to resolve identified issues within 30 days.
        </p>

        <h2>8. Ongoing Efforts</h2>
        <p>
          Accessibility is an ongoing process, not a one-time achievement. We conduct regular accessibility
          audits using both automated tools and manual testing with assistive technologies including screen
          readers (NVDA, VoiceOver), keyboard-only navigation, and voice control software. We incorporate
          accessibility checks into our development workflow and train our team on accessible design and coding
          practices.
        </p>

        <h2>9. Cross-References</h2>
        <p>
          This Accessibility Statement should be read alongside our <a href="/privacy">Privacy Policy</a> and{" "}
          <a href="/terms">Terms of Service</a>.
        </p>

        <p className="mt-8 pt-8 border-t" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
          {siteConfig.legal.companyLegalName}<br />
          {address}
        </p>
      </div>
    </div>
  );
}
