import { siteConfig } from "@/config/site";

export default function TermsPage() {
  const address = `${siteConfig.address.line1}, ${siteConfig.address.line2}, ${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}`;

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="prose-legal">
        <h1 className="font-display text-3xl md:text-4xl font-light mb-2" style={{ color: "var(--forest)" }}>
          Terms of Service
        </h1>
        <p className="text-sm mb-8" style={{ color: "var(--stone)" }}>
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>

        <h2>1. Acceptance of Terms</h2>
        <p>
          These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of the website operated by
          {" "}{siteConfig.legal.companyLegalName} (&ldquo;Pranam,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
          &ldquo;our&rdquo;) at {siteConfig.url}. By accessing or using our website, you agree to be bound by
          these Terms. If you do not agree to these Terms, you may not access or use our website.
        </p>

        <h2>2. Eligibility</h2>
        <p>
          You must be at least 18 years of age and legally capable of entering into binding contracts to use our
          services. By using our website, you represent and warrant that you meet these requirements. If you are
          using our services on behalf of a business, you represent that you have authority to bind that business
          to these Terms.
        </p>

        <h2>3. Products and Pricing</h2>
        <p>
          We strive to display accurate product descriptions, images, and specifications. However, we do not
          warrant that product descriptions or other content is accurate, complete, reliable, current, or
          error-free. Colors may vary due to monitor settings. Natural materials such as cork and rubber may
          exhibit variations in texture and appearance.
        </p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>All prices are displayed in U.S. Dollars (USD) and are subject to change without notice</li>
          <li>We reserve the right to limit order quantities or refuse any order</li>
          <li>Product availability is subject to change without notice</li>
          <li>Pricing errors will be corrected, and affected orders may be cancelled with a full refund</li>
        </ul>

        <h2>4. Orders and Payment</h2>
        <p>
          By placing an order through our website, you are making an offer to purchase the selected products. We
          may accept or decline any order at our discretion. An order is not confirmed until we send an order
          confirmation email. Payment must be received in full before we ship your order.
        </p>
        <p>
          We accept major credit cards (Visa, Mastercard, American Express, Discover), PayPal, and Apple Pay.
          All payments are processed securely through Stripe and PayPal. We do not store your credit card
          information. See our <a href="/privacy">Privacy Policy</a> for details.
        </p>

        <h2>5. Shipping</h2>
        <p>
          We ship to addresses within the United States, including Alaska, Hawaii, APO/FPO addresses, and PO
          Boxes. Orders are processed within 1-2 business days. Standard shipping takes 5-7 business days.
          Express shipping takes 2-3 business days. Free standard shipping is available on orders over $50.
          See our <a href="/shipping">Shipping Policy</a> for complete details.
        </p>

        <h2>6. Returns and Refunds</h2>
        <p>
          We accept returns within {siteConfig.legal.returnsWindowDays} days of delivery. Items must be unused
          and in their original packaging. Restocking fees may apply. For full details, see our{" "}
          <a href="/returns">Returns Policy</a> and <a href="/refund">Refund Policy</a>.
        </p>

        <h2>7. Warranty</h2>
        <p>
          Products sold through our website are covered by manufacturer warranties. Mats and props typically
          carry a 1-year warranty; resistance bands and foam rollers carry a 30-day warranty. See our{" "}
          <a href="/warranty">Warranty Policy</a> for details.
        </p>

        <h2>8. Intellectual Property</h2>
        <p>
          All content on this website — including text, graphics, logos, images, product photographs, software,
          and design elements — is the property of {siteConfig.legal.companyLegalName} or its licensors and is
          protected by U.S. and international copyright, trademark, and other intellectual property laws. You
          may not reproduce, distribute, modify, create derivative works of, publicly display, or commercially
          exploit any content from this website without our prior written consent.
        </p>

        <h2>9. User-Generated Content</h2>
        <p>
          If you submit a product review, rating, or other content to our website, you grant us a non-exclusive,
          royalty-free, worldwide, perpetual, and transferable license to use, reproduce, modify, display,
          distribute, and otherwise exploit that content in connection with our business. You represent that you
          own or have the necessary rights to submit the content, and that it does not violate the rights of any
          third party. We reserve the right to remove any content at our discretion.
        </p>

        <h2>10. Prohibited Conduct</h2>
        <p>You agree not to:</p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>Use our website for any unlawful purpose or in violation of these Terms</li>
          <li>Attempt to gain unauthorized access to our systems, user accounts, or data</li>
          <li>Interfere with the proper functioning of our website, including introducing viruses or malware</li>
          <li>Scrape, crawl, or use automated tools to extract data from our website without permission</li>
          <li>Submit false or misleading information, including fake reviews</li>
          <li>Use our website to send unsolicited communications or advertising</li>
        </ul>

        <h2>11. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by applicable law, {siteConfig.legal.companyLegalName}, its officers,
          directors, employees, affiliates, agents, and suppliers shall not be liable for any indirect,
          incidental, special, consequential, or punitive damages, including but not limited to loss of profits,
          data, use, goodwill, or other intangible losses, arising out of or in connection with your access to
          or use of our website or products.
        </p>
        <p>
          Our total aggregate liability for any claim arising out of or relating to these Terms or your use of
          our website or products shall not exceed the amount you paid to us for the product(s) giving rise to
          the claim, or $100, whichever is greater.
        </p>

        <h2>12. Indemnification</h2>
        <p>
          You agree to indemnify, defend, and hold harmless {siteConfig.legal.companyLegalName}, its officers,
          directors, employees, and affiliates from and against any claims, damages, losses, liabilities,
          costs, and expenses (including reasonable attorneys&apos; fees) arising out of or relating to your
          violation of these Terms, your misuse of our website, or your violation of any law or the rights of
          any third party.
        </p>

        <h2>13. Dispute Resolution — Binding Arbitration</h2>
        <p>
          Any dispute, claim, or controversy arising out of or relating to these Terms, your use of our website,
          or any product purchased from us (&ldquo;Dispute&rdquo;) shall be resolved by binding arbitration
          administered by JAMS (Judicial Arbitration and Mediation Services) in accordance with its then-current
          Streamlined Arbitration Rules and Procedures. The arbitration shall be conducted in New York, New York.
          The arbitrator&apos;s award shall be final and binding, and judgment may be entered on it in any court
          of competent jurisdiction.
        </p>

        <h2>14. Governing Law and FAA</h2>
        <p>
          These Terms and any dispute shall be governed by the laws of the State of New York, without regard to
          its conflict of law principles. The Federal Arbitration Act (FAA), 9 U.S.C. &sect; 1 et seq., shall
          govern the interpretation and enforcement of the arbitration provision in Section 13.
        </p>

        <h2>15. Class Action Waiver</h2>
        <p>
          You and we agree that each party may bring claims against the other only on an individual basis and
          not as a plaintiff or class member in any purported class, consolidated, or representative action.
          The arbitrator may not consolidate more than one person&apos;s claims and may not otherwise preside
          over any form of a representative or class proceeding.
        </p>

        <h2>16. Force Majeure</h2>
        <p>
          We shall not be liable for any failure or delay in performance caused by circumstances beyond our
          reasonable control, including but not limited to acts of God, natural disasters, pandemics, war,
          terrorism, civil unrest, government actions, labor disputes, supply chain disruptions, transportation
          failures, power outages, or internet or telecommunications failures.
        </p>

        <h2>17. Account Registration</h2>
        <p>
          To access certain features of our website, you may need to create an account. You are responsible for
          maintaining the confidentiality of your account credentials and for all activities that occur under
          your account. You agree to notify us immediately of any unauthorized use of your account.
        </p>

        <h2>18. Product Reviews and Ratings</h2>
        <p>
          You may submit reviews and ratings for products you have purchased. We reserve the right to moderate,
          edit, or remove reviews that are offensive, misleading, fraudulent, or otherwise violate our content
          guidelines. We may display your first name and last initial with your review.
        </p>

        <h2>19. Promotions and Discounts</h2>
        <p>
          From time to time, we may offer promotional discounts or coupon codes. Promotions are subject to
          specific terms displayed at the time of the offer. We reserve the right to modify or cancel promotions
          at any time. Coupons cannot be applied to previous purchases or combined with other offers unless
          explicitly stated.
        </p>

        <h2>20. Gift Cards</h2>
        <p>
          Digital gift cards are delivered by email and carry no expiration date. Gift cards are non-refundable
          and cannot be redeemed for cash, except where required by law. If a gift card is lost or stolen, we
          are not responsible for replacing it.
        </p>

        <h2>21. Third-Party Links</h2>
        <p>
          Our website may contain links to third-party websites or services that we do not own or control. We
          are not responsible for the content, privacy practices, or policies of these third-party sites. You
          access them at your own risk.
        </p>

        <h2>22. Disclaimer of Warranties</h2>
        <p>
          Our website and products are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without
          warranties of any kind, either express or implied, including but not limited to implied warranties of
          merchantability, fitness for a particular purpose, or non-infringement. We do not warrant that our
          website will be uninterrupted, error-free, or free of harmful components.
        </p>

        <h2>23. Severability</h2>
        <p>
          If any provision of these Terms is found to be unenforceable or invalid by a court or arbitrator, that
          provision shall be limited or eliminated to the minimum extent necessary, and the remaining provisions
          shall remain in full force and effect.
        </p>

        <h2>24. Waiver</h2>
        <p>
          Our failure to enforce any right or provision of these Terms shall not be considered a waiver of that
          right or provision. No waiver shall be effective unless in writing and signed by an authorized
          representative of {siteConfig.legal.companyLegalName}.
        </p>

        <h2>25. Entire Agreement</h2>
        <p>
          These Terms, together with our <a href="/privacy">Privacy Policy</a>,{" "}
          <a href="/shipping">Shipping Policy</a>, <a href="/returns">Returns Policy</a>,{" "}
          <a href="/refund">Refund Policy</a>, <a href="/warranty">Warranty Policy</a>, and{" "}
          <a href="/cookie-policy">Cookie Policy</a>, constitute the entire agreement between you and{" "}
          {siteConfig.legal.companyLegalName} regarding your use of our website and services, and supersede all
          prior agreements and understandings, whether written or oral.
        </p>

        <h2>26. Survival</h2>
        <p>
          Sections of these Terms that by their nature should survive termination — including but not limited to
          Sections on intellectual property, limitation of liability, indemnification, dispute resolution, and
          governing law — shall survive any termination of these Terms.
        </p>

        <h2>27. Assignment</h2>
        <p>
          You may not assign, transfer, or sublicense these Terms or your rights hereunder without our prior
          written consent. We may assign these Terms at any time without notice, including in connection with a
          merger, acquisition, or sale of all or substantially all of our assets.
        </p>

        <h2>28. Changes to These Terms</h2>
        <p>
          We reserve the right to modify these Terms at any time. Changes will be effective immediately upon
          posting the updated Terms on this page with a revised &ldquo;Last updated&rdquo; date. Your continued
          use of our website after any changes constitutes acceptance of the revised Terms.
        </p>

        <h2>29. Contact Information</h2>
        <p>
          If you have any questions about these Terms of Service, please contact us:
        </p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>Email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
          <li>Phone: {siteConfig.phone}</li>
          <li>Address: {address}</li>
        </ul>

        <p className="mt-8 pt-8 border-t" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
          {siteConfig.legal.companyLegalName}<br />
          {address}
        </p>
      </div>
    </div>
  );
}
