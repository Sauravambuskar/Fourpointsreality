"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { COOKIE_CONSENT_EVENT, readCookieConsent } from "@/lib/cookie-consent";

export function PageVisitTracker() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname.startsWith("/admin") || pathname.startsWith("/cms")) return;

    const trackVisit = () => {
      if (readCookieConsent() !== "accepted") return;
      const query = new URLSearchParams(window.location.search);
      const key = `fp-visit:${pathname}?${query}`;
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
      void fetch("/api/visits", {
        method: "POST",
        headers: { "content-type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          landing_page: `${pathname}${query.size ? `?${query}` : ""}`,
          referrer: document.referrer || null,
          utm_source: query.get("utm_source"),
          utm_medium: query.get("utm_medium"),
          utm_campaign: query.get("utm_campaign"),
          utm_term: query.get("utm_term"),
          utm_content: query.get("utm_content"),
        }),
      });
    };

    trackVisit();
    window.addEventListener(COOKIE_CONSENT_EVENT, trackVisit);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, trackVisit);
  }, [pathname]);

  return null;
}
