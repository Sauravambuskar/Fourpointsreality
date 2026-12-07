import type { Metadata } from "next";
import Script from "next/script";
import "@fontsource-variable/inter";
import "./globals.css";
import "./bnw-projects.css";
import { PageVisitTracker } from "@/components/PageVisitTracker";
import { CookieConsent } from "@/components/CookieConsent";
import { JsonLd } from "@/components/JsonLd";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "FourPoints Realty | Thoughtful spaces. Considered living.",
    template: "%s | FourPoints Realty",
  },
  description:
    "Curated residences, thoughtful spaces and exceptional real estate opportunities.",
  applicationName: SITE_NAME,
  category: "real estate",
  openGraph: {
    title: "FourPoints Realty | Dubai & UAE Property Advisory",
    description:
      "Selected Dubai and UAE residences with clear project information and considered property guidance.",
    url: "/",
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: "FourPoints Realty property advisory",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FourPoints Realty | Dubai & UAE Property Advisory",
    description:
      "Selected Dubai and UAE residences with clear project information and considered property guidance.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/images/fourpoints-header-logo.png",
    apple: "/images/fourpoints-header-logo.png",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/fourpoints-logo.png`,
      },
      description:
        "Property advisory for selected residences in Dubai and Ras Al Khaimah, UAE.",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <JsonLd data={organizationSchema} />
        <PageVisitTracker />
        {children}
        <CookieConsent />
        <Script id="force-site-start" strategy="beforeInteractive">
          {`(function () {
            var resetToStart = function () {
              window.scrollTo(0, 0);
              requestAnimationFrame(function () { window.scrollTo(0, 0); });
            };
            if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
            resetToStart();
            window.addEventListener('load', resetToStart, { once: true });
            window.addEventListener('pageshow', function (event) {
              if (event.persisted) {
                window.location.reload();
                return;
              }
              resetToStart();
            });
          })();`}
        </Script>
      </body>
    </html>
  );
}
