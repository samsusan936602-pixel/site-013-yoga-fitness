import { siteConfig } from "@/config/site";

export default function PrivacyPage() {
  const address = `${siteConfig.address.line1}, ${siteConfig.address.line2}, ${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}`;

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="prose-legal">
        <h1 className="font-display text-3xl md:text-4xl font-light mb-2" style={{ color: "var(--forest)" }}>
          Privacy Policy
        </h1>
        <p className="text-sm mb-8" style={{ color: "var(--stone)" }}>
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>

        <h2>1. Information We Collect</h2>
        <p>
          {siteConfig.legal.companyLegalName} (&ldquo;we,&rdquo; &ldquo;us,&rdquo; &ldquo;our,&rdquo; or &ldquo;Pranam&rdquo;)
          collects information you provide directly to us when you create an account, place an order, subscribe
          to our newsletter, or contact customer support. This includes:
        </p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>Full name, email address, shipping address, billing address, and phone number</li>
          <li>Payment information (credit card number, expiration date, and CVV) — processed securely through our payment providers and never stored on our servers</li>
          <li>Account credentials (email and hashed password)</li>
          <li>Product reviews, ratings, and other content you submit</li>
          <li>Communications you send to us via email, contact forms, or customer support channels</li>
        </ul>

        <h2>2. How We Use Your Information</h2>
        <p>We use the information we collect for the following purposes:</p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>Processing and fulfilling your orders, including shipping notifications and delivery updates</li>
          <li>Sending order confirmations, receipts, and customer support communications</li>
          <li>Managing your account and providing personalized shopping experiences</li>
          <li>Detecting and preventing fraud, unauthorized transactions, and abuse of our services</li>
          <li>Improving our website, product selection, and customer service through analytics and feedback</li>
          <li>Complying with our legal obligations under federal, state, and local laws</li>
          <li>Sending promotional emails — only if you have explicitly opted in. You may unsubscribe at any time.</li>
        </ul>

        <h2>3. Information Sharing and Third-Party Processors</h2>
        <p>
          We do not sell, rent, or trade your personal information. We share your information only with the
          following categories of third-party service providers who help us operate our business:
        </p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li><strong>Payment processors</strong> (Stripe, PayPal) — to process and secure payment transactions. Payment data is transmitted directly to these providers via encrypted channels and is never stored on our servers.</li>
          <li><strong>Shipping carriers</strong> (USPS, UPS, FedEx) — to deliver your orders. We share your name, shipping address, and order contents as needed for customs and delivery.</li>
          <li><strong>Email service providers</strong> — to send transactional and promotional emails on our behalf.</li>
          <li><strong>Cloud hosting providers</strong> — to host our website and store non-payment data.</li>
          <li><strong>Legal and financial professionals</strong> — as required for tax, accounting, or legal compliance.</li>
        </ul>
        <p>
          Each third-party processor is bound by contractual obligations to protect your data and is prohibited
          from using it for any purpose other than providing services to us.
        </p>

        <h2>4. Data Retention</h2>
        <p>
          We retain your personal information for as long as your account is active or as necessary to provide
          our services. Order records, including transaction data, are retained for 7 years to comply with tax
          and financial regulations. If you request account deletion, we permanently remove your personal data
          within 90 days, except where retention is required by law.
        </p>

        <h2>5. Data Security</h2>
        <p>
          We implement industry-standard security measures to protect your personal information, including:
        </p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>SSL/TLS encryption for all data transmitted between your browser and our servers</li>
          <li>PCI DSS compliance for all payment processing — we never store credit card numbers</li>
          <li>Regular security audits and vulnerability assessments</li>
          <li>Restricted access to personal data on a need-to-know basis within our organization</li>
          <li>Secure deletion procedures for data that is no longer needed</li>
        </ul>
        <p>
          However, no method of transmission over the Internet or electronic storage is 100% secure. While we
          strive to use commercially acceptable means to protect your data, we cannot guarantee absolute security.
        </p>

        <h2>6. Cookies and Tracking Technologies</h2>
        <p>
          We use only essential cookies necessary for the operation of our website, such as maintaining your
          shopping cart and session state. We do not use analytics cookies, advertising cookies, or third-party
          tracking pixels. For more information, see our{" "}
          <a href="/cookie-policy">Cookie Policy</a>.
        </p>

        <h2>7. Your Rights Under CCPA and CPRA</h2>
        <p>
          If you are a California resident, the California Consumer Privacy Act (CCPA) and the California Privacy
          Rights Act (CPRA) grant you the following rights:
        </p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li><strong>The right to know</strong> — what personal information we collect, how we use it, and with whom we share it</li>
          <li><strong>The right to delete</strong> — request deletion of your personal information, subject to certain exceptions</li>
          <li><strong>The right to correct</strong> — request correction of inaccurate personal information</li>
          <li><strong>The right to opt out of sale</strong> — we do not sell your personal information. See the definition of &ldquo;sale&rdquo; below.</li>
          <li><strong>The right to limit use of sensitive personal information</strong> — we do not collect or use sensitive personal information as defined by CPRA</li>
          <li><strong>The right to non-discrimination</strong> — we will not discriminate against you for exercising any of these rights</li>
        </ul>
        <div id="ccpa">
          <p>
            To exercise any of these rights, submit a request to{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> with the subject line
            &ldquo;CCPA Request.&rdquo; We will verify your identity before processing your request and respond
            within 45 days, as required by law.
          </p>
        </div>

        <h2>8. Definition of &ldquo;Sale&rdquo; of Personal Information</h2>
        <p>
          Under CCPA, a &ldquo;sale&rdquo; is defined as the exchange of personal information for monetary or
          other valuable consideration. {siteConfig.legal.companyLegalName} does not sell your personal
          information to any third party for any purpose. We do not engage in the sale of personal information
          as defined by CCPA, CPRA, or any similar state law. You do not need to opt out, because there is
          nothing to opt out of.
        </p>

        <h2>9. Do Not Sell My Personal Information</h2>
        <p>
          As stated above, we do not sell your personal information. There is no &ldquo;Do Not Sell&rdquo; toggle
          required on our site because we do not engage in this practice. If our policy changes in the future,
          we will provide a clear opt-out mechanism and notify you on this page.
        </p>

        <h2>10. Children&apos;s Privacy (COPPA)</h2>
        <p>
          Our website and services are not directed to children under 13 years of age. We do not knowingly
          collect personal information from children under 13 in compliance with the Children&apos;s Online
          Privacy Protection Act (COPPA). If you believe a child under 13 has provided us with personal
          information, please contact us immediately at{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>, and we will promptly delete it.
        </p>

        <h2>11. Data Breach Notification</h2>
        <p>
          In the event of a data breach involving your personal information, we will notify affected users
          within 72 hours of confirming the breach, in accordance with applicable state laws. Notifications
          will include: the nature of the breach, the types of information involved, steps we are taking to
          secure your data, and recommended actions you can take to protect yourself. Notifications will be
          sent via email to the address on file and, if the breach affects 500 or more California residents,
          to the California Attorney General.
        </p>

        <h2>12. CAN-SPAM Compliance</h2>
        <p>
          We comply with the CAN-SPAM Act in all commercial email communications. Our promotional emails
          include a clear subject line, our physical postal address, and a prominent unsubscribe link. You
          may unsubscribe at any time by clicking the link in any promotional email or by contacting us at{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. We process unsubscribe requests
          within 10 business days.
        </p>

        <h2>13. Your Rights Under Other State Laws</h2>
        <p>
          If you are a resident of a state with its own privacy laws (such as Virginia&apos;s VCDPA, Colorado&apos;s
          CPA, Connecticut&apos;s CTDPA, or Utah&apos;s UCPA), you may have additional rights similar to those
          described above. To exercise these rights, contact us at{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>

        <h2>14. International Users</h2>
        <p>
          We currently ship only within the United States and do not intentionally target users outside the U.S.
          If you access our website from outside the U.S., your information will be transferred to and processed
          in the United States, where our servers are located.
        </p>

        <h2>15. Analytics</h2>
        <p>
          We do not use third-party analytics services such as Google Analytics. We use only first-party server
          logs to understand basic traffic patterns and diagnose technical issues. Server logs are retained for
          30 days and then automatically deleted.
        </p>

        <h2>16. PCI Compliance</h2>
        <p>
          We are PCI DSS compliant. All payment card processing is handled by Stripe and PayPal, both of which
          are Level 1 PCI-certified service providers. Credit card data never touches our servers — it is
          transmitted directly from your browser to the payment processor via encrypted channels. We receive
          only a tokenized reference to confirm your payment.
        </p>

        <h2>17. Changes to This Privacy Policy</h2>
        <p>
          We may update this Privacy Policy from time to time to reflect changes in our practices, technology,
          legal requirements, or other factors. We will post the updated policy on this page with a revised
          &ldquo;Last updated&rdquo; date. If we make material changes that affect your rights, we will provide
          a more prominent notice, such as via email or a banner on our homepage.
        </p>

        <h2>18. How to Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy or our data practices, please contact us:
        </p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>Email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
          <li>Phone: {siteConfig.phone}</li>
          <li>Address: {address}</li>
        </ul>

        <h2>19. Cross-References</h2>
        <p>
          This Privacy Policy should be read alongside our{" "}
          <a href="/terms">Terms of Service</a>,{" "}
          <a href="/cookie-policy">Cookie Policy</a>,{" "}
          <a href="/shipping">Shipping Policy</a>, and{" "}
          <a href="/returns">Returns Policy</a>. Each document governs a specific aspect of your relationship
          with us.
        </p>

        <p className="mt-8 pt-8 border-t" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
          {siteConfig.legal.companyLegalName}<br />
          {address}
        </p>
      </div>
    </div>
  );
}
