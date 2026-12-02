import type { Metadata } from "next";
import Script from "next/script";
import "@fontsource-variable/inter";
import "./globals.css";
import "./bnw-projects.css";
import { PageVisitTracker } from "@/components/PageVisitTracker";
import { CookieConsent } from "@/components/CookieConsent";

export const metadata: Metadata = {
  title: {
    default: "FourPoints Realty | Thoughtful spaces. Considered living.",
    template: "%s | FourPoints Realty",
  },
  description:
    "Curated residences, thoughtful spaces and exceptional real estate opportunities.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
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
            if (window.location.pathname === '/') {
              document.documentElement.classList.add('is-loading');
            }
            resetToStart();
            window.setTimeout(function () {
              document.documentElement.classList.remove('is-loading');
            }, 5000);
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
