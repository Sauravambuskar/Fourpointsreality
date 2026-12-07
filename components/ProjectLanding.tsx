"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { FeaturedProject } from "./siteData";
import { submitLead } from "@/lib/lead";
import { LeadConsent } from "./LeadConsent";
import { BrochureGate } from "./BrochureGate";

export function BnwHeader() {
  return (
    <nav className="bnw-nav">
      <a href="#main-content" className="bnw-skip-link">Skip to content</a>
      <Link href="/" aria-label="Return to FourPoints Realty">
        <img src="/media/brand/bnw-logo.png" alt="BNW Developments" className="bnw-brand-logo" width="200" height="184" />
      </Link>
      <a href="#contact" className="bnw-nav-action">Get Details</a>
    </nav>
  );
}

export function BnwFooter() {
  return (
    <footer className="bnw-footer">
      <img src="/media/brand/bnw-logo.png" alt="BNW Developments" className="bnw-brand-logo" width="200" height="184" loading="lazy" />
      <p>Featured BNW Developments project information presented through FourPoints Realty.</p>
      <nav className="bnw-footer-links" aria-label="Project footer navigation">
        <Link href="/projects">All projects</Link>
        <Link href="/services">Services</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/privacy-policy">Privacy policy</Link>
        <Link href="/cookie-policy">Cookie policy</Link>
      </nav>
    </footer>
  );
}

function LeadPanel({ project }: { project: FeaturedProject }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    const data = new FormData(event.currentTarget);
    try {
      await submitLead({
        name: String(data.get("name") || ""),
        email: String(data.get("email") || ""),
        phone: String(data.get("phone") || ""),
        project: project.name,
        message: [data.get("interest"), data.get("message")].filter(Boolean).join(" — ") || null,
        source: "bnw-project-form",
        consent_contact: data.get("consent_contact") === "on",
        consent_privacy: data.get("consent_privacy") === "on",
        website: String(data.get("website") || ""),
      });
      setSubmitted(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bnw-lead-panel" id="contact">
      <div className="bnw-form-card">
        {submitted ? (
          <div className="bnw-form-success" role="status" aria-live="polite">
            <span>✓</span>
            <h2>Thank you.</h2>
            <p>Your request for {project.name} has been received.</p>
            <button type="button" className="bnw-btn bnw-btn-secondary" onClick={() => setSubmitted(false)}>Send another enquiry</button>
          </div>
        ) : (
          <>
            <h2>Request {project.name} availability</h2>
            <p>Receive current prices, floor plans, payment options and residence availability.</p>
            <form className="bnw-lead-form" onSubmit={submit}>
              <input required name="name" aria-label="Full name" placeholder="Full name" autoComplete="name" />
              <input required type="email" name="email" aria-label="Email address" placeholder="Email address" autoComplete="email" spellCheck={false} />
              <input required type="tel" name="phone" aria-label="Phone number" placeholder="Phone number" autoComplete="tel" />
              <select required name="interest" aria-label="Residence type" defaultValue="">
                <option value="" disabled>Residence type</option>
                {project.residenceTypes.map((item) => <option key={item}>{item}</option>)}
              </select>
              <textarea name="message" aria-label="Enquiry details" placeholder="Tell us what you are looking for" />
              <LeadConsent dark />
              {error && <p className="bnw-form-error" role="alert">{error}</p>}
              <button type="submit" className="bnw-btn bnw-btn-primary" disabled={submitting}>{submitting ? "Sending…" : "Request Details"}</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default function ProjectLanding({ project }: { project: FeaturedProject }) {
  return (
    <div className="bnw-site">
      <BnwHeader />
      <main id="main-content">
        <section className="bnw-project-hero">
          <div className="bnw-hero-visual">
            <Image
              className="bnw-hero-backdrop"
              src={project.heroImage || project.image}
              alt={`${project.name} in ${project.area}`}
              fill
              priority
              sizes="(max-width: 760px) 100vw, 42vw"
              style={{ objectPosition: project.heroPosition || "center" }}
            />
          </div>
          <div className="bnw-hero-copy">
            <nav className="bnw-breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/projects">Projects</Link><span aria-hidden="true">/</span><span aria-current="page">{project.name}</span>
            </nav>
            <div className="bnw-eyebrow">{project.area}</div>
            <h1>{project.name}</h1>
            {project.brand && <p className="bnw-brand-line">{project.brand} · {project.tagline}</p>}
            <p className="bnw-hero-text">{project.description}</p>
            <div className="bnw-hero-actions">
              <BrochureGate pdfUrl={project.brochure} projectName={project.name} className="bnw-btn bnw-btn-secondary" />
              <a href="#contact" className="bnw-btn bnw-btn-primary">Request Details</a>
            </div>
            <div className="bnw-hero-facts" aria-label="Project highlights">
              <div><span>Starting from</span><strong>{project.price.replace("From ", "")}</strong></div>
              <div><span>Residences</span><strong>{project.residences}</strong></div>
              <div><span>Completion</span><strong>{project.completion}</strong></div>
            </div>
          </div>
          <LeadPanel project={project} />
        </section>

        <section className="bnw-section bnw-section-alt">
          <div className="bnw-section-head">
            <div><div className="bnw-label">Project Details</div><h2>{project.name}</h2></div>
            <p>{project.description}</p>
          </div>
          <div className="bnw-facts">
            <div><span>Starting price</span><strong>{project.price.replace("From ", "")}</strong></div>
            <div><span>Collection</span><strong>{project.residences}</strong></div>
            <div><span>Expected completion</span><strong>{project.completion}</strong></div>
          </div>
          <p className="bnw-disclaimer">Prices, returns and completion dates are indicative and not guaranteed. Buyers should independently verify all commercial and legal information.</p>
        </section>

        <section className="bnw-section" id="overview">
          <div className="bnw-overview-grid">
            <div>
              <div className="bnw-label">Project Overview</div>
              <h2>{project.name}</h2>
              <p className="bnw-overview-copy">{project.overview}</p>
            </div>
            <div className="bnw-detail-panels">
              <div className="bnw-detail-panel"><h3>Residence Types</h3><ul>{project.residenceTypes.map((item) => <li key={item}>{item}</li>)}</ul></div>
              <div className="bnw-detail-panel"><h3>Amenities</h3><ul>{project.amenities.map((item) => <li key={item}>{item}</li>)}</ul></div>
              <div className="bnw-detail-panel bnw-detail-wide"><h3>Location &amp; Connectivity</h3><ul>{project.locationHighlights.map((item) => <li key={item}>{item}</li>)}</ul></div>
            </div>
          </div>
        </section>

        <section className="bnw-section bnw-section-alt">
          <div className="bnw-section-head">
            <div><div className="bnw-label">Buyer due diligence</div><h2>Before you reserve.</h2></div>
            <p>Project material is informative, not a substitute for current documents and independent professional advice.</p>
          </div>
          <div className="bnw-guidance-grid">
            <article><span>01</span><h3>Confirm availability</h3><p>Request the current unit list, final price, payment schedule, service-charge position and any applicable fees.</p></article>
            <article><span>02</span><h3>Review the documents</h3><p>Read the reservation and sale agreements and verify the project, developer and escrow details with qualified advisers.</p></article>
            <article><span>03</span><h3>Assess the full decision</h3><p>Consider intended use, financing, ongoing costs, completion risk and exit assumptions before committing funds.</p></article>
          </div>
        </section>

        <section className="bnw-section bnw-section-alt">
          <div className="bnw-section-head">
            <div><div className="bnw-label">Project Gallery</div><h2>Inside {project.name}.</h2></div>
            <p>Architecture, amenities, interiors and residence details from the official project material.</p>
          </div>
          <div className={`bnw-gallery${project.gallery.length <= 2 ? " bnw-gallery-compact" : ""}`}>
            {project.gallery.map((image) => (
              <a key={image.src} href={image.src} target="_blank" rel="noreferrer" className="bnw-gallery-item">
                <img src={image.src} alt={image.alt} width="1600" height="1000" loading="lazy" />
              </a>
            ))}
          </div>
        </section>

        <section className="bnw-brochure-band">
          <div><div className="bnw-label">Official Project Brochure</div><h2>Review complete project details and availability.</h2><p>Open the official brochure or send an enquiry for current prices, floor plans and payment options.</p></div>
          <div className="bnw-brochure-actions">
            <BrochureGate pdfUrl={project.brochure} projectName={project.name} className="bnw-btn bnw-btn-secondary" />
            <a href="#contact" className="bnw-btn bnw-btn-primary">Request Details</a>
          </div>
        </section>
      </main>
      <BnwFooter />
    </div>
  );
}
