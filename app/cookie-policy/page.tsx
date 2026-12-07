import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Cookie Policy",
  description:
    "How FourPoints Realty uses essential browser storage, optional first-party visit measurement and consent preferences.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${SITE_URL}/cookie-policy#webpage`,
          url: `${SITE_URL}/cookie-policy`,
          name: "Cookie Policy",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          dateModified: "2026-12-02",
          inLanguage: "en",
        }}
      />
      <div className="fp-inner-page">
        <SiteHeader />
        <main className="policy-page">
        <header className="policy-hero shell">
          <p className="fp-page-label">Privacy and storage</p>
          <h1>Cookie policy</h1>
          <p>This policy explains how FourPoints Realty uses cookies and similar browser storage on this website.</p>
          <span>Last updated 2 December 2026</span>
        </header>

        <div className="policy-layout shell">
          <aside aria-label="Policy contents">
            <a href="#what-we-use">What we use</a>
            <a href="#storage-list">Storage list</a>
            <a href="#choices">Your choices</a>
            <a href="#changes">Changes and contact</a>
          </aside>

          <article className="policy-content">
            <section id="what-we-use">
              <h2>What cookies and browser storage are</h2>
              <p>Cookies are small text files saved by a website in your browser. Similar technologies, including local storage and session storage, can remember a preference or help a website understand how it is used.</p>
              <p>We use essential storage for site operation and, only when you choose “Accept optional”, first-party session storage for basic visit measurement. We do not currently use advertising cookies.</p>
            </section>

            <section id="storage-list">
              <h2>Storage used on this site</h2>
              <div className="policy-table-wrap">
                <table>
                  <thead><tr><th>Name</th><th>Type</th><th>Purpose</th><th>Duration</th></tr></thead>
                  <tbody>
                    <tr><td>fp-cookie-consent</td><td>Essential local storage</td><td>Remembers whether you accepted optional measurement or selected essential storage only.</td><td>Until you clear this site’s browser storage.</td></tr>
                    <tr><td>fp-visit:*</td><td>Optional session storage</td><td>Prevents the same page visit from being counted more than once during a browser session.</td><td>Until the browser session ends.</td></tr>
                    <tr><td>Authentication cookies</td><td>Essential cookie</td><td>Protects signed-in administration and content-management areas. These cookies are not used for public-site advertising.</td><td>For the authentication session or as configured by the authentication service.</td></tr>
                  </tbody>
                </table>
              </div>
              <p>When optional measurement is accepted, we may record the page visited, referral page and campaign parameters included in the page address. The public-site visit tracker does not set an advertising identifier.</p>
            </section>

            <section id="choices">
              <h2>Your choices</h2>
              <p>You can choose “Essential only” in the cookie notice and continue using the public website. You can also clear this website’s cookies and storage in your browser settings; the preference notice will appear again on your next visit.</p>
              <p>Blocking essential storage may affect protected administration features, but it will not prevent you from viewing the public property pages.</p>
            </section>

            <section id="changes">
              <h2>Changes and contact</h2>
              <p>We may update this policy when the website’s technology or measurement practices change. The date at the top of this page shows the latest revision.</p>
              <p>Questions about this policy can be sent through our <a href="/contact">contact page</a>.</p>
            </section>
          </article>
        </div>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
