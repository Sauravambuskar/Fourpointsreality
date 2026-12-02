"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { readCookieConsent, saveCookieConsent, type CookieConsentChoice } from "@/lib/cookie-consent";

export function CookieConsent() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(readCookieConsent() === null);
  }, []);

  if (!visible || pathname.startsWith("/admin") || pathname.startsWith("/cms")) return null;

  const choose = (choice: CookieConsentChoice) => {
    saveCookieConsent(choice);
    setVisible(false);
  };

  return (
    <aside className="cookie-notice" aria-label="Cookie preferences">
      <div>
        <strong>Your privacy choices</strong>
        <p>We use essential storage to run the site. With your permission, we also use first-party session storage to understand page visits.</p>
        <Link href="/cookie-policy">Read our cookie policy</Link>
      </div>
      <div className="cookie-notice-actions">
        <button type="button" className="cookie-essential" onClick={() => choose("essential")}>Essential only</button>
        <button type="button" className="cookie-accept" onClick={() => choose("accepted")}>Accept optional</button>
      </div>
    </aside>
  );
}
