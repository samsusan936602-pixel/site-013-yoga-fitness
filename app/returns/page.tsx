import { siteConfig } from "@/config/site";

export default function ReturnsPage() {
  const address = `${siteConfig.address.line1}, ${siteConfig.address.line2}, ${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}`;

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="prose-legal">
        <h1 className="font-display text-3xl md:text-4xl font-light mb-2" style={{ color: "var(--forest)" }}>
          Returns Policy
        </h1>
        <p className="text-sm mb-8" style={{ color: "var(--stone)" }}>
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>

        <h2>1. Return Window</h2>
        <p>
          You have {siteConfig.legal.returnsWindowDays} days from the date of delivery to initiate a return.
          Items must be unused, unwashed, and in their original packaging with all tags and accessories included.
          Items that show signs of use, sweat, odor, or wear will not be accepted and will be returned to you at
          your expense.
        </p>

        <h2>2. How to Initiate a Return</h2>
        <p>To start a return, follow these steps:</p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>Email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> with your order number and the item(s) you wish to return</li>
          <li>We will respond within 1 business day with a Return Authorization (RA) number and a prepaid return label</li>
          <li>Pack the item(s) securely in their original packaging</li>
          <li>Attach the prepaid return label to the package and drop it off at the designated carrier</li>
          <li>Return shipping costs are deducted from your refund unless the item was damaged or incorrect</li>
        </ul>

        <h2>3. Exchange Process</h2>
        <p>
          To exchange an item for a different size, color, or product, follow the same return process and
          indicate which item you would like instead. Exchanges are subject to availability. If the replacement
          item costs more than the original, you will be charged for the difference. If it costs less, we will
          issue store credit for the difference. See our <a href="/refund">Refund Policy</a> for details.
        </p>

        <h2>4. Return Labels</h2>
        <p>
          We provide prepaid return labels via USPS or UPS. The cost of return shipping ($6.95-$12.95 depending
          on package size) is deducted from your refund. If the return is due to our error (damaged, defective,
          or incorrect item), return shipping is free and will not be deducted from your refund.
        </p>

        <h2>5. High-Value Returns ($500+)</h2>
        <p>
          For orders totaling $500 or more, returns must be shipped with insurance and signature confirmation.
          We will provide a prepaid insured return label at no additional cost to you. The return package must
          be signed for upon delivery to our warehouse. This protects both you and us during the return process.
        </p>

        <h2>6. Damaged or Defective Items</h2>
        <p>
          If you receive a damaged or defective item, contact us within 48 hours of delivery with photos of the
          damage. We will send a replacement at no charge or issue a full refund — your choice. You do not need
          to return the damaged item unless we specifically request it. If we do request it, we will provide a
          prepaid label.
        </p>

        <h2>7. Non-Returnable Items</h2>
        <p>The following items are non-returnable for hygiene and safety reasons:</p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>Opened or used resistance bands (hygiene)</li>
          <li>Worn or washed yoga mat towels</li>
          <li>Items marked &ldquo;Final Sale&rdquo; on the product page</li>
          <li>Gift cards (see our <a href="/terms">Terms of Service</a>)</li>
          <li>Custom or personalized items</li>
        </ul>

        <h2>8. Restocking Fees</h2>
        <p>
          A restocking fee may apply depending on the item category:
        </p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li><strong>15%</strong> — Yoga mats, cork blocks, bolsters, and foam rollers</li>
          <li><strong>20%</strong> — Bags, straps, and accessories</li>
          <li><strong>25%</strong> — Specialty items, limited edition products, and items marked &ldquo;Final Sale&rdquo; (if return is approved as an exception)</li>
        </ul>
        <p>
          Restocking fees are deducted from your refund or store credit. Damaged, defective, or incorrect items
          are exempt from restocking fees.
        </p>

        <h2>9. Refund Processing</h2>
        <p>
          Once we receive and inspect your return, we will process your refund within 5-10 business days.
          Refunds are issued to the original payment method. See our <a href="/refund">Refund Policy</a> for
          complete details on refund timing and methods.
        </p>

        <h2>10. Return Address</h2>
        <p>
          Returns should be shipped to our warehouse, not our office. The return address will be printed on the
          prepaid return label provided with your RA number. Do not send returns to our Madison Avenue office.
        </p>

        <h2>11. Order Cancellations</h2>
        <p>
          Orders can be cancelled free of charge if they have not yet shipped. To cancel an order, email us at{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or call {siteConfig.phone} as soon as
          possible. Once an order has shipped, it cannot be cancelled and must be processed as a return.
        </p>

        <h2>12. Cross-References</h2>
        <p>
          This Returns Policy should be read alongside our <a href="/refund">Refund Policy</a>,{" "}
          <a href="/shipping">Shipping Policy</a>, <a href="/warranty">Warranty Policy</a>, and{" "}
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
