import { siteConfig } from "@/config/site";

export default function CookiePolicyPage() {
  const address = `${siteConfig.address.line1}, ${siteConfig.address.line2}, ${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}`;

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="prose-legal">
        <h1 className="font-display text-3xl md:text-4xl font-light mb-2" style={{ color: "var(--forest)" }}>
          Cookie Policy
        </h1>
        <p className="text-sm mb-8" style={{ color: "var(--stone)" }}>
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>

        <h2>1. Overview</h2>
        <p>
          This Cookie Policy explains how {siteConfig.legal.companyLegalName} (&ldquo;we&rdquo; or
          &ldquo;Pranam&rdquo;) uses cookies and similar technologies on our website at {siteConfig.url}. This
          policy should be read alongside our <a href="/privacy">Privacy Policy</a>.
        </p>

        <h2>2. What Are Cookies</h2>
        <p>
          Cookies are small text files placed on your device by websites you visit. They are widely used to make
          websites work efficiently and to provide information to site owners. Cookies allow websites to remember
          your actions and preferences over a period of time.
        </p>

        <h2>3. Types of Cookies We Use</h2>
        <p>
          We use only <strong>essential cookies</strong> — cookies that are necessary for the website to function
          correctly. We do not use analytics cookies, advertising cookies, social media cookies, or third-party
          tracking cookies.
        </p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li><strong>Session cookies:</strong> Maintain your shopping cart and login state during your visit. Deleted when you close your browser.</li>
          <li><strong>Authentication cookies:</strong> Remember that you are logged in if you have an account. Deleted when you log out.</li>
          <li><strong>Security cookies:</strong> Protect against CSRF attacks and fraudulent activity. Essential for safe checkout.</li>
          <li><strong>Preference cookies:</strong> Remember choices like your preferred shipping method or recently viewed products. Deleted after 30 days.</li>
        </ul>

        <h2>4. No Analytics Cookies</h2>
        <p>
          We do not use Google Analytics, Facebook Pixel, or any other analytics or advertising tracking
          technology. We use only first-party server logs to understand basic traffic patterns and diagnose
          technical issues. Server logs are retained for 30 days and then automatically deleted.
        </p>

        <h2>5. Third-Party Cookies</h2>
        <p>
          Our payment processors (Stripe, PayPal) may set essential cookies during the checkout process to
          ensure secure payment processing. These cookies are governed by the respective provider&apos;s privacy
          policy and are deleted after the transaction is complete. We do not control these cookies and cannot
          disable them without breaking the checkout process.
        </p>

        <h2>6. Managing Cookies</h2>
        <p>
          Because we use only essential cookies, there is nothing to opt out of. However, you can control and
          delete cookies through your browser settings. Disabling essential cookies will affect website
          functionality — you may not be able to add items to your cart, log in, or complete checkout.
        </p>
        <p>For instructions on managing cookies in your browser:</p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">Google Chrome</a></li>
          <li><a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a></li>
          <li><a href="https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac" target="_blank" rel="noopener noreferrer">Apple Safari</a></li>
          <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947706-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
        </ul>

        <h2>7. CCPA and Cookies</h2>
        <p>
          Under the California Consumer Privacy Act (CCPA), cookies that collect personal information are
          considered a form of personal information. Because we use only essential cookies that do not collect
          personal information for advertising or analytics purposes, there is nothing to opt out of. See our{" "}
          <a href="/privacy">Privacy Policy</a> for full details on your CCPA rights.
        </p>

        <h2>8. Cookie Banner</h2>
        <p>
          Because we use only essential cookies, our cookie banner informs you of this and does not require
          consent — essential cookies do not require consent under the EU ePrivacy Directive or the California
          Consumer Privacy Act. You can dismiss the banner and continue browsing.
        </p>

        <h2>9. Changes to This Cookie Policy</h2>
        <p>
          If we add non-essential cookies in the future, we will update this policy, display a consent-based
          cookie banner, and provide clear opt-out instructions. Any material change will be communicated via
          email or a prominent notice on our homepage.
        </p>

        <h2>10. Contact Us</h2>
        <p>
          If you have questions about our use of cookies, contact us at{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or {siteConfig.phone}.
        </p>

        <p className="mt-8 pt-8 border-t" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
          {siteConfig.legal.companyLegalName}<br />
          {address}
        </p>
      </div>
    </div>
  );
}
