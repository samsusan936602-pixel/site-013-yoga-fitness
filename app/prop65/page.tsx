import { siteConfig } from "@/config/site";

export default function Prop65Page() {
  const address = `${siteConfig.address.line1}, ${siteConfig.address.line2}, ${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}`;

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="prose-legal">
        <h1 className="font-display text-3xl md:text-4xl font-light mb-2" style={{ color: "var(--forest)" }}>
          Proposition 65 Warning
        </h1>
        <p className="text-sm mb-8" style={{ color: "var(--stone)" }}>
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>

        <h2>1. What Is Proposition 65</h2>
        <p>
          Proposition 65 is a California law formally known as the Safe Drinking Water and Toxic Enforcement Act
          of 1986. It requires businesses to provide warnings to California residents about exposures to
          chemicals that cause cancer, birth defects, or other reproductive harm. The law is administered by the
          California Office of Environmental Health Hazard Assessment (OEHHA).
        </p>

        <h2>2. Pranam&apos;s Commitment to Natural Materials</h2>
        <p>
          We curate products made from natural materials including cork, natural rubber, organic cotton, and
          sustainably harvested wood. We do not carry PVC or TPE products. However, some products may contain
          trace amounts of chemicals listed under Proposition 65 due to manufacturing processes, dyes, adhesives,
          or environmental contamination.
        </p>

        <h2>3. Lead and Cadmium</h2>
        <p>
          Some products with metal hardware (buckles, D-rings, zippers on bags and carriers) may contain trace
          amounts of lead or cadmium. While our brands test their products to comply with federal safety
          standards, California&apos;s Proposition 65 sets significantly stricter thresholds than federal law.
          We cannot guarantee that every product meets Proposition 65 thresholds for lead and cadmium in all
          components.
        </p>

        <h2>4. Phthalates</h2>
        <p>
          Phthalates are a group of chemicals used to make plastics more flexible and durable. While our mats
          and props are made from natural rubber and cork (not PVC), some synthetic components such as printing
          inks on product labels or adhesives in layered materials may contain trace phthalates. We require our
          brand partners to disclose phthalate content, but trace amounts below reporting thresholds may still
          be present.
        </p>

        <h2>5. Proposition 65 Warning</h2>
        <div className="p-4 rounded-lg mb-4" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <p className="font-semibold mb-1" style={{ color: "var(--forest)" }}>
            WARNING: This product can expose you to chemicals including lead, cadmium, and phthalates, which are
            known to the State of California to cause cancer and birth defects or other reproductive harm. For
            more information, visit <a href="https://www.p65warnings.ca.gov" target="_blank" rel="noopener noreferrer">www.P65Warnings.ca.gov</a>.
          </p>
        </div>

        <h2>6. Which Products Carry This Warning</h2>
        <p>
          We display a Proposition 65 warning on product pages where the manufacturer has disclosed the presence
          of a listed chemical, or where we have determined that a warning is appropriate based on the product
          materials. Products made entirely from untreated cork, natural rubber, and organic cotton without
          metal hardware, dyes, or adhesives typically do not carry a Proposition 65 warning.
        </p>

        <h2>7. OEHHA and Additional Information</h2>
        <p>
          The Office of Environmental Health Hazard Assessment (OEHHA) administers the Proposition 65 program.
          For more information about Proposition 65, the list of regulated chemicals, and your rights, visit the
          OEHHA website at{" "}
          <a href="https://www.p65warnings.ca.gov" target="_blank" rel="noopener noreferrer">
            www.P65Warnings.ca.gov
          </a>{" "}
          or contact OEHHA at:
        </p>
        <ul className="list-disc pl-5 mb-4 space-y-1">
          <li>OEHHA, Proposition 65 Implementation</li>
          <li>P.O. Box 4010, Sacramento, CA 95812</li>
          <li>Phone: (916) 445-6900</li>
          <li>Email: <a href="mailto:p65.qa@oehha.ca.gov">p65.qa@oehha.ca.gov</a></li>
        </ul>

        <h2>8. Your Rights</h2>
        <p>
          If you are a California resident and have questions about Proposition 65 warnings on our products,
          contact us at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or {siteConfig.phone}. We
          will provide available information about specific chemicals in specific products to the extent that
          our brand partners have disclosed it to us.
        </p>

        <h2>9. Cross-References</h2>
        <p>
          This Proposition 65 warning should be read alongside our <a href="/privacy">Privacy Policy</a>,{" "}
          <a href="/terms">Terms of Service</a>, and <a href="/warranty">Warranty Policy</a>.
        </p>

        <p className="mt-8 pt-8 border-t" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
          {siteConfig.legal.companyLegalName}<br />
          {address}
        </p>
      </div>
    </div>
  );
}
