import { siteConfig } from "@/config/site";

export default function WarrantyPage() {
  const address = `${siteConfig.address.line1}, ${siteConfig.address.line2}, ${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}`;

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="prose-legal">
        <h1 className="font-display text-3xl md:text-4xl font-light mb-2" style={{ color: "var(--forest)" }}>
          Warranty Policy
        </h1>
        <p className="text-sm mb-8" style={{ color: "var(--stone)" }}>
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>

        <h2>1. Warranty Overview</h2>
        <p>
          {siteConfig.legal.companyLegalName} offers warranties on products sold through our website. Warranty
          coverage varies by product category and is provided in addition to any manufacturer warranty that may
          apply. This Warranty Policy does not affect your statutory rights as a consumer under applicable law.
        </p>

        <h2>2. Warranty Periods</h2>
        <p>The following warranty periods apply from the date of delivery:</p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li><strong>1 Year (12 months)</strong> — Yoga mats, cork blocks, bolsters, yoga wheels, and other props</li>
          <li><strong>30 Days</strong> — Resistance bands, foam rollers, massage balls, and straps</li>
          <li><strong>60 Days</strong> — Bags, mat carriers, and towels</li>
          <li><strong>Manufacturer Warranty</strong> — Some brands (Manduka, Liforme) offer extended manufacturer warranties that supersede ours. We will help facilitate claims with the manufacturer.</li>
        </ul>

        <h2>3. What This Warranty Covers</h2>
        <p>This warranty covers manufacturing defects including:</p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>Premature delamination of mat surfaces</li>
          <li>Cork blocks that crack or split under normal use</li>
          <li>Stitching failures on bags, straps, and bolsters</li>
          <li>Resistance bands that snap or lose elasticity within the warranty period</li>
          <li>Foam rollers that deform or crack under normal body weight</li>
          <li>Hardware failures (buckles, D-rings, zippers) on bags and carriers</li>
        </ul>

        <h2>4. What This Warranty Does Not Cover</h2>
        <p>This warranty does not cover damage caused by:</p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>Normal wear and tear from regular use</li>
          <li>Improper care, cleaning, or storage (see our <a href="/practice-guides">Practice Guides</a>)</li>
          <li>Use of abrasive chemicals, essential oils with citrus, or harsh detergents</li>
          <li>Exposure to extreme heat, prolonged direct sunlight, or prolonged moisture</li>
          <li>Modifications, alterations, or repairs made by anyone other than the manufacturer</li>
          <li>Accidental damage, drops, or impacts</li>
          <li>Purchase from unauthorized resellers or third-party marketplaces</li>
        </ul>

        <h2>5. Non-Transferable</h2>
        <p>
          This warranty is non-transferable. It applies only to the original purchaser who bought the product
          directly from {siteConfig.legal.companyLegalName} through our website. Proof of purchase (order number
          or receipt) is required for all warranty claims. Products purchased from third-party retailers,
          resale platforms, or as used items are not covered.
        </p>

        <h2>6. How to File a Warranty Claim</h2>
        <p>To file a warranty claim, follow these steps:</p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>Email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> with the subject line &ldquo;Warranty Claim&rdquo;</li>
          <li>Include your order number, the product name, and a description of the defect</li>
          <li>Attach clear photos showing the defect and the overall condition of the product</li>
          <li>We will review your claim within 3 business days and respond with next steps</li>
        </ul>

        <h2>7. Warranty Remedies</h2>
        <p>
          If your warranty claim is approved, we will, at our discretion:
        </p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>Send a replacement of the same or comparable product at no charge</li>
          <li>Issue a full refund of the original purchase price</li>
          <li>Issue store credit for the original purchase price</li>
        </ul>
        <p>
          If the exact product is no longer available, we will offer a comparable replacement or a refund. You
          may be required to return the defective item. We will provide a prepaid return label if return is
          necessary.
        </p>

        <h2>8. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by law, the remedies described in this Warranty Policy are your sole
          and exclusive remedies for defective products. {siteConfig.legal.companyLegalName} shall not be liable
          for any indirect, incidental, special, consequential, or punitive damages arising from the use of any
          product. Our total liability under this warranty shall not exceed the original purchase price of the
          product.
        </p>

        <h2>9. Manufacturer Warranties</h2>
        <p>
          Some brands we carry offer their own warranties that may extend beyond our coverage:
        </p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li><strong>Manduka:</strong> Lifetime guarantee on PRO series mats</li>
          <li><strong>Liforme:</strong> 1-year warranty on all mats</li>
          <li><strong>Jade Yoga:</strong> 1-year warranty against manufacturing defects</li>
        </ul>
        <p>
          For manufacturer warranty claims, we will help facilitate communication with the brand, but the
          manufacturer&apos;s warranty terms and processing times apply.
        </p>

        <h2>10. Your Statutory Rights</h2>
        <p>
          This Warranty Policy does not affect any statutory rights you may have under applicable state or
          federal consumer protection laws. Some states do not allow limitations on implied warranties or the
          exclusion of consequential damages, so the above limitations may not apply to you.
        </p>

        <h2>11. Cross-References</h2>
        <p>
          This Warranty Policy should be read alongside our <a href="/returns">Returns Policy</a>,{" "}
          <a href="/refund">Refund Policy</a>, <a href="/terms">Terms of Service</a>, and{" "}
          <a href="/privacy">Privacy Policy</a>.
        </p>

        <p className="mt-8 pt-8 border-t" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
          {siteConfig.legal.companyLegalName}<br />
          {address}
        </p>
      </div>
    </div>
  );
}
