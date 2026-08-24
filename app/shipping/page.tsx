import { siteConfig } from "@/config/site";

export default function ShippingPage() {
  const address = `${siteConfig.address.line1}, ${siteConfig.address.line2}, ${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}`;

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="prose-legal">
        <h1 className="font-display text-3xl md:text-4xl font-light mb-2" style={{ color: "var(--forest)" }}>
          Shipping Policy
        </h1>
        <p className="text-sm mb-8" style={{ color: "var(--stone)" }}>
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>

        <h2>1. Order Processing</h2>
        <p>
          Orders are processed within 1-2 business days of receipt. Orders placed on weekends or U.S. federal
          holidays begin processing on the next business day. You will receive a confirmation email with tracking
          information once your order has shipped.
        </p>

        <h2>2. Shipping Methods and Timeframes</h2>
        <p>We offer the following shipping methods within the United States:</p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li><strong>Standard Shipping:</strong> 5-7 business days — flat rate $6.95 (free on orders over $50)</li>
          <li><strong>Express Shipping:</strong> 2-3 business days — flat rate $14.95</li>
        </ul>
        <p>
          Delivery timeframes are estimates and are not guaranteed. We are not responsible for delays caused by
          shipping carriers, weather events, or other circumstances beyond our control.
        </p>

        <h2>3. Shipping Destinations</h2>
        <p>
          We ship to all 50 U.S. states, including Alaska and Hawaii, as well as U.S. territories (Puerto Rico,
          Guam, U.S. Virgin Islands). We also ship to APO/FPO/DPO military addresses.
        </p>

        <h2>4. PO Box Shipping</h2>
        <p>
          We ship to PO Boxes via USPS. Some large items (bolsters, long foam rollers) may not fit in a standard
          PO Box and will be held at the post office for pickup. If an item cannot be shipped to a PO Box at all,
          we will contact you to provide an alternative address.
        </p>

        <h2>5. APO/FPO/DPO Military Addresses</h2>
        <p>
          We are proud to ship to military addresses. APO/FPO/DPO shipments are sent via USPS Priority Mail.
          Delivery may take 2-4 weeks depending on the destination. There is no additional surcharge for APO/FPO
          shipping.
        </p>

        <h2>6. Alaska and Hawaii Surcharges</h2>
        <p>
          Orders shipped to Alaska or Hawaii may incur a surcharge of $5-$15 depending on the weight and
          dimensions of the package. This surcharge is calculated at checkout and displayed before you confirm
          your order. Express shipping to AK and HI may take an additional 1-2 business days.
        </p>

        <h2>7. International Shipping</h2>
        <p>
          We do not currently ship outside the United States. We are working on expanding to Canada and Mexico
          in 2026. If you are outside the U.S. and would like to be notified when international shipping becomes
          available, please email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>

        <h2>8. Customs, Duties, and Taxes</h2>
        <p>
          Because we ship only within the United States, customs duties and import taxes do not apply to standard
          orders. If you are shipping to a U.S. territory (Puerto Rico, Guam, U.S. Virgin Islands), local taxes
          may apply at checkout. No additional customs fees will be charged upon delivery.
        </p>

        <h2>9. Order Tracking</h2>
        <p>
          Once your order ships, you will receive an email with a tracking number. You can also view tracking
          information by logging into your account and visiting the Order History page. Tracking updates may
          take 24 hours to appear after shipment.
        </p>

        <h2>10. Lost Packages</h2>
        <p>
          If your tracking information shows &ldquo;delivered&rdquo; but you have not received your package,
          please take the following steps:
        </p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>Check around your property, with neighbors, and with building management</li>
          <li>Wait 24 hours — carriers sometimes mark packages as delivered before they arrive</li>
          <li>Contact the shipping carrier directly with your tracking number</li>
          <li>Contact us at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> if the package is still missing</li>
        </ul>
        <p>
          We will file a lost package claim with the carrier and either reship your order or issue a full refund
          within 5 business days. For orders over $500, we require a signature on delivery (see Section 11).
        </p>

        <h2>11. Signature Requirement for High-Value Orders</h2>
        <p>
          Orders totaling $500 or more require a signature upon delivery. If no one is available to sign, the
          carrier will leave a notice with instructions for redelivery or pickup. This requirement cannot be
          waived. The signature helps protect both you and us from loss and fraud.
        </p>

        <h2>12. Shipping Delays</h2>
        <p>
          Delivery timeframes are estimates and are not guaranteed. Delays may occur due to weather events,
          natural disasters, carrier capacity issues, peak holiday seasons, or other circumstances beyond our
          control. We are not liable for shipping delays caused by third-party carriers. If your order is
          significantly delayed (more than 5 business days beyond the estimated delivery date), please contact
          us and we will investigate.
        </p>

        <h2>13. Incorrect or Incomplete Addresses</h2>
        <p>
          You are responsible for providing an accurate and complete shipping address at checkout. If a package
          is returned to us due to an incorrect or incomplete address, we will contact you to arrange
          reshipment. Additional shipping charges may apply. If you need to change your shipping address after
          placing an order, contact us immediately at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          {" "}or {siteConfig.phone}. We can update the address only if the order has not yet shipped.
        </p>

        <h2>14. Damaged Packages</h2>
        <p>
          If your package arrives damaged, please take photos of the damage and contact us within 48 hours of
          delivery. We will work with the carrier to resolve the claim and send a replacement or issue a refund.
          See our <a href="/returns">Returns Policy</a> for more information on damaged items.
        </p>

        <h2>15. Cross-References</h2>
        <p>
          This Shipping Policy should be read alongside our <a href="/terms">Terms of Service</a>,{" "}
          <a href="/returns">Returns Policy</a>, <a href="/refund">Refund Policy</a>, and{" "}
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
