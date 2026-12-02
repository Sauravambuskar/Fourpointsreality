export interface LeadPayload {
  name: string;
  email: string;
  phone: string;
  project?: string | null;
  message?: string | null;
  source?: string;
  consent_contact: boolean;
  consent_privacy: boolean;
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
  const response = await fetch("/api/leads", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ...payload, ...attribution() }),
  });
  const result = (await response.json()) as { ok?: boolean; error?: string };
  if (!response.ok) throw new Error(result.error || "We could not send your enquiry.");
  return result;
}
