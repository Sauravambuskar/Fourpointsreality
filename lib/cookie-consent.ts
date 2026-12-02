export const COOKIE_CONSENT_STORAGE_KEY = "fp-cookie-consent";
export const COOKIE_CONSENT_EVENT = "fourpoints:cookie-consent";

export type CookieConsentChoice = "accepted" | "essential";

export function readCookieConsent(): CookieConsentChoice | null {
  if (typeof window === "undefined") return null;
  const value = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
  return value === "accepted" || value === "essential" ? value : null;
}

export function saveCookieConsent(choice: CookieConsentChoice) {
  window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, choice);
  window.dispatchEvent(new CustomEvent<CookieConsentChoice>(COOKIE_CONSENT_EVENT, { detail: choice }));
}
