import { siteConfig } from "@/config/site";

export default function RefundPage() {
  const address = `${siteConfig.address.line1}, ${siteConfig.address.line2}, ${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}`;

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="prose-legal">
        <h1 className="font-display text-3xl md:text-4xl font-light mb-2" style={{ color: "var(--forest)" }}>
          Refund Policy
        </h1>
        <p className="text-sm mb-8" style={{ color: "var(--stone)" }}>
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>

        <h2>1. Refund Eligibility</h2>
        <p>
          Refunds are issued for items returned within {siteConfig.legal.returnsWindowDays} days of delivery that
          meet the criteria in our <a href="/returns">Returns Policy</a>. Items must be unused and in their
          original packaging. Damaged or defective items are eligible for a full refund regardless of the return
          window, provided they are reported within 48 hours of delivery.
        </p>

        <h2>2. Original Payment Method</h2>
        <p>
          All refunds are issued to the original payment method used for the purchase. If you paid by credit card,
          the refund will appear on the same card. If you paid via PayPal or Apple Pay, the refund will be
          credited to your PayPal balance or original card, respectively. We cannot refund to a different payment
          method.
        </p>

        <h2>3. Refund Timing</h2>
        <p>
          Once we receive and inspect your returned item, we process the refund within 5-10 business days. The
          time it takes for the refund to appear in your account depends on your bank or payment provider:
        </p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>Credit/debit cards: 3-5 business days after processing</li>
          <li>PayPal: 1-3 business days after processing</li>
          <li>Apple Pay: 3-5 business days after processing (appears on the underlying card)</li>
        </ul>

        <h2>4. Partial Refunds</h2>
        <p>
          Partial refunds may be issued in the following circumstances:
        </p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>Items returned with missing accessories or original packaging (15-25% deduction)</li>
          <li>Items with minor signs of use that we accept at our discretion (up to 50% deduction)</li>
          <li>Orders where a restocking fee applies (see our <a href="/returns">Returns Policy</a>)</li>
          <li>Returns where return shipping costs are deducted from the refund</li>
        </ul>

        <h2>5. Exchange Price Difference</h2>
        <p>
          If you exchange an item for a different product and the new item costs more, you will be charged for
          the difference at the time the exchange is processed. If the new item costs less, we will issue store
          credit for the difference. Cash refunds for the price difference on exchanges are not available.
        </p>

        <h2>6. Order Cancellation Refunds</h2>
        <p>
          If you cancel an order before it ships, we issue a full refund within 1-2 business days. No restocking
          fee or shipping charge applies. If the order has already shipped, it must be processed as a return
          under our <a href="/returns">Returns Policy</a>.
        </p>

        <h2>7. Store Credit</h2>
        <p>
          In certain circumstances, we may offer store credit instead of a cash refund:
        </p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>When the price difference on an exchange favors you</li>
          <li>When you request store credit instead of a cash refund (we can accommodate this)</li>
          <li>When a return is approved as an exception outside the standard return window</li>
        </ul>
        <p>
          Store credit is issued as a digital code valid for 12 months from the date of issue. It can be used
          toward any product on our website and carries no minimum purchase requirement.
        </p>

        <h2>8. Damaged or Defective Item Refunds</h2>
        <p>
          If you receive a damaged or defective item, you are entitled to a full refund or a replacement — your
          choice. Damaged items must be reported within 48 hours of delivery with photos. No restocking fee or
          return shipping fee applies. See our <a href="/returns">Returns Policy</a> for details.
        </p>

        <h2>9. Sale and Promotional Items</h2>
        <p>
          Items purchased on sale are eligible for refunds unless marked &ldquo;Final Sale.&rdquo; The refund
          amount will be the price you paid, not the current retail price. Promotional discount values are not
          refundable as cash.
        </p>

        <h2>10. Gift Card Refunds</h2>
        <p>
          Gift cards are non-refundable and cannot be redeemed for cash. If you return an item purchased with a
          gift card, the refund will be issued as store credit (a new gift card code) for the purchase amount.
        </p>

        <h2>11. Shipping Fee Refunds</h2>
        <p>
          Original shipping fees are non-refundable except in cases where the return is due to our error
          (damaged, defective, or incorrect item). In such cases, we refund the full order amount including
          shipping. Return shipping costs are deducted from refunds unless the return is due to our error.
        </p>

        <h2>12. How to Check Refund Status</h2>
        <p>
          To check the status of your refund, email us at{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> with your order number and RA number.
          We will confirm when the refund has been processed and provide an estimated date for when it will
          appear in your account.
        </p>

        <h2>13. Cross-References</h2>
        <p>
          This Refund Policy should be read alongside our <a href="/returns">Returns Policy</a>,{" "}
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
