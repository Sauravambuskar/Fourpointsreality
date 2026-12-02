"use client";

import { FormEvent, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { submitLead } from "@/lib/lead";
import { LeadConsent } from "./LeadConsent";

export function BrochureGate({ pdfUrl, projectName, className, label = "Download Brochure" }: { pdfUrl: string; projectName: string; className?: string; label?: string }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", close); };
  }, [open]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setLoading(true); setError("");
    const data = new FormData(event.currentTarget);
    try {
      await submitLead({
        name: String(data.get("name") || ""), email: String(data.get("email") || ""), phone: String(data.get("phone") || ""),
        project: projectName, source: "brochure-gate", consent_contact: data.get("consent_contact") === "on", consent_privacy: data.get("consent_privacy") === "on",
      });
      const download = document.createElement("a");
      download.href = pdfUrl;
      download.download = `${projectName.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase()}-brochure.pdf`;
      download.target = "_blank";
      download.rel = "noopener noreferrer";
      document.body.appendChild(download);
      download.click();
      download.remove();
      setOpen(false);
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Please try again."); }
    finally { setLoading(false); }
  };

  return <><button type="button" className={className} onClick={() => setOpen(true)}>{label}</button>{open && createPortal(
    <div className="bnw-gate" onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}><form onSubmit={submit}><div><div><span>Official project brochure</span><h2>Tell us where to reach you.</h2><p>{projectName}</p></div><button type="button" onClick={() => setOpen(false)} aria-label="Close">×</button></div><input name="name" required autoComplete="name" placeholder="Full name" /><input name="email" type="email" required autoComplete="email" placeholder="Email address" /><input name="phone" required autoComplete="tel" placeholder="Phone number" /><LeadConsent dark />{error && <p className="bnw-form-error">{error}</p>}<button className="bnw-btn bnw-btn-primary" disabled={loading}>{loading ? "Preparing…" : "Download Brochure"}</button></form></div>, document.body,
  )}</>;
}
