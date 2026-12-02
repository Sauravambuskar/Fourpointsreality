export interface LeadPayload {
  name: string;
  email: string;
  phone: string;
  project?: string | null;
  message?: string | null;
  source?: string;
  consent_contact: boolean;
  consent_privacy: boolean;
  website?: string;
}

function attribution() {
  const query = new URLSearchParams(window.location.search);
  return {
    utm_source: query.get("utm_source"),
    utm_medium: query.get("utm_medium"),
    utm_campaign: query.get("utm_campaign"),
    utm_term: query.get("utm_term"),
    utm_content: query.get("utm_content"),
    referrer: document.referrer || null,
    landing_page: `${window.location.pathname}${window.location.search}`,
  };
}

export async function submitLead(payload: LeadPayload) {
  try {
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...payload, ...attribution() }),
      cache: "no-store",
    });
    const result = await response.json().catch(() => ({})) as { ok?: boolean; error?: string };
    if (!response.ok || result.ok !== true) {
      throw new Error(result.error || "We could not send your enquiry. Please try again.");
    }
    return result;
  } catch (reason) {
    if (reason instanceof Error && reason.message !== "Failed to fetch") throw reason;
    throw new Error("We could not connect. Check your internet connection and try again.");
  }
}
