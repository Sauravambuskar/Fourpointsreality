import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "How FourPoints Realty collects, uses, protects and handles personal information submitted through this website.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${SITE_URL}/privacy-policy#webpage`,
          url: `${SITE_URL}/privacy-policy`,
          name: "Privacy Policy",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          dateModified: "2026-12-08",
          inLanguage: "en",
        }}
      />
      <div className="fp-inner-page">
        <SiteHeader />
        <main className="policy-page">
          <header className="policy-hero shell">
            <p className="fp-page-label">Personal information</p>
            <h1>Privacy policy</h1>
            <p>This policy explains how FourPoints Realty handles information submitted through this website and its property enquiry forms.</p>
            <span>Last updated 8 December 2026</span>
          </header>

          <div className="policy-layout shell">
            <aside aria-label="Policy contents">
              <a href="#information">Information we collect</a>
              <a href="#use">How we use it</a>
              <a href="#sharing">Sharing and security</a>
              <a href="#choices">Your choices</a>
              <a href="#contact">Contact</a>
            </aside>

            <article className="policy-content">
              <section id="information">
                <h2>Information we collect</h2>
                <p>When you submit an enquiry or request a brochure, we collect the details you provide, such as your name, email address, phone number, project or residence interest and message.</p>
                <p>We may also record limited technical and attribution information connected with an enquiry, including the landing page, referring page and campaign parameters in the page address. Optional visit measurement is used only according to the choice described in our <a href="/cookie-policy">cookie policy</a>.</p>
              </section>

              <section id="use">
                <h2>How we use information</h2>
                <p>We use enquiry information to respond to your request, share relevant project material, arrange a consultation or visit, understand the source of an enquiry and maintain the security and reliability of the website.</p>
                <p>We contact you about an enquiry only after you provide the required contact and privacy consents on the form. We do not sell personal information.</p>
              </section>

              <section id="sharing">
                <h2>Sharing, storage and security</h2>
                <p>Information may be processed by service providers that host the website, store enquiry records or support its operation. Access is limited to people and providers who need the information for those purposes.</p>
                <p>We use reasonable technical and organisational safeguards, but no internet transmission or storage system is completely secure. We retain personal information only for as long as reasonably needed to handle the enquiry, meet legal obligations or resolve disputes.</p>
              </section>

              <section id="choices">
                <h2>Your choices and rights</h2>
                <p>You may ask us to provide, correct or delete personal information associated with your enquiry, or ask us to stop contacting you. Some information may need to be retained where required by law or for legitimate record-keeping.</p>
              </section>

              <section id="contact">
                <h2>Changes and contact</h2>
                <p>We may update this policy when our website or information practices change. The revision date above identifies the latest version.</p>
                <p>To make a privacy request or ask a question, use our <a href="/contact">contact page</a> and identify the request as privacy-related.</p>
              </section>
            </article>
          </div>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
