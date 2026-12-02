"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { submitLead } from "@/lib/lead";
import { LeadConsent } from "./LeadConsent";

interface BrochureGateProps {
  pdfUrl: string;
  projectName: string;
  className?: string;
  label?: string;
}

export function BrochureGate({ pdfUrl, projectName, className, label = "Download Brochure" }: BrochureGateProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const titleId = useId();
  const nameInput = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  const close = () => {
    setOpen(false);
    setError("");
    window.setTimeout(() => trigger.current?.focus(), 0);
  };

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    nameInput.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    const data = new FormData(event.currentTarget);
    try {
      await submitLead({
        name: String(data.get("name") || ""),
        email: String(data.get("email") || ""),
        phone: String(data.get("phone") || ""),
        project: projectName,
        source: "brochure-gate",
        consent_contact: data.get("consent_contact") === "on",
        consent_privacy: data.get("consent_privacy") === "on",
        website: String(data.get("website") || ""),
      });
      const download = document.createElement("a");
      download.href = pdfUrl;
      download.download = `${projectName.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase()}-brochure.pdf`;
      download.target = "_blank";
      download.rel = "noopener noreferrer";
      document.body.appendChild(download);
      download.click();
      download.remove();
      close();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button ref={trigger} type="button" className={className} onClick={() => { setError(""); setOpen(true); }}>
        {label}
      </button>
      {open && createPortal(
        <div className="bnw-gate" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && close()}>
          <form onSubmit={submit} role="dialog" aria-modal="true" aria-labelledby={titleId}>
            <div className="bnw-gate-head">
              <div>
                <span>Official project brochure</span>
                <h2 id={titleId}>Tell us where to reach you.</h2>
                <p>{projectName}</p>
              </div>
              <button className="bnw-gate-close" type="button" onClick={close} aria-label="Close brochure form">×</button>
            </div>
            <p className="bnw-gate-note">Complete the three fields and consent options. Your brochure will download immediately.</p>
            <div className="bnw-gate-field">
              <label htmlFor={nameId}>Full name</label>
              <input ref={nameInput} id={nameId} name="name" required autoComplete="name" placeholder="Enter your full name" />
            </div>
            <div className="bnw-gate-field">
              <label htmlFor={emailId}>Email address</label>
              <input id={emailId} name="email" type="email" required autoComplete="email" placeholder="name@example.com" />
            </div>
            <div className="bnw-gate-field">
              <label htmlFor={phoneId}>Phone number</label>
              <input id={phoneId} name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="Enter your phone number" />
            </div>
            <LeadConsent dark />
            {error && <p className="bnw-form-error" role="alert">{error}</p>}
            <button className="bnw-btn bnw-btn-primary bnw-gate-submit" disabled={loading} aria-busy={loading}>
              {loading ? "Preparing brochure…" : "Download brochure"}
            </button>
          </form>
        </div>,
        document.body,
      )}
    </>
  );
}
