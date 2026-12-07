"use client";

import Link from "next/link";
import Image from "next/image";
import { FormEvent, useState } from "react";
import { BnwFooter, BnwHeader } from "./ProjectLanding";
import { BrochureGate } from "./BrochureGate";
import { LeadConsent } from "./LeadConsent";
import type { FeaturedProject } from "./siteData";
import { submitLead } from "@/lib/lead";

export default function BnwProjectsIndex({ projects }: { projects: readonly FeaturedProject[] }) {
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
        project: String(data.get("project") || "All featured projects"),
        message: String(data.get("message") || "") || null,
        source: "featured-projects-page",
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
    <div className="bnw-site">
      <BnwHeader />
      <main id="main-content">
        <section className="bnw-index-hero">
          <div className="bnw-index-hero-copy">
            <div className="bnw-eyebrow">Featured Portfolio</div>
            <h1>Dubai and Ras Al Khaimah<br /><span>residences.</span></h1>
            <p>Explore selected BNW Developments residences across Dubai and Ras Al Khaimah.</p>
            <div className="bnw-index-hero-actions"><a href="#brochures" className="bnw-btn bnw-btn-secondary">Download Brochures</a><a href="#contact" className="bnw-btn bnw-btn-primary">Get Details</a></div>
          </div>
          <div className="bnw-index-hero-visual" aria-hidden="true">
            {projects.slice(0, 3).map((project, index) => (
              <span key={project.slug}>
                <Image src={project.image} alt="" fill priority={index === 0} sizes="(max-width: 980px) 92vw, 48vw" />
              </span>
            ))}
          </div>
        </section>
        <section className="bnw-section bnw-section-alt" id="brochures">
          <div className="bnw-project-list">
            {projects.map((project, index) => (
              <article className="bnw-project-card" key={project.slug}>
                <Link href={`/projects/${project.slug}`} className="bnw-project-card-media" aria-label={`View ${project.name}`}>
                  <Image
                    src={project.image}
                    alt={`${project.name} in ${project.area}`}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 760px) 100vw, 50vw"
                    style={{ objectFit: project.imageFit ?? "cover" }}
                  />
                </Link>
                <div className="bnw-project-card-copy">
                  <span className="bnw-project-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="bnw-project-tag">{project.area}</span>
                  <h2><Link href={`/projects/${project.slug}`}>{project.name}</Link></h2>
                  <p>{project.description}</p>
                  <div className="bnw-project-meta"><span>{project.price}</span><span>{project.residences}</span><span>{project.completion}</span></div>
                  <div className="bnw-project-actions"><Link href={`/projects/${project.slug}`}>View Project</Link><BrochureGate pdfUrl={project.brochure} projectName={project.name} className="bnw-project-brochure" label="Download Brochure" /><Link href={`/projects/${project.slug}#contact`} className="bnw-reserve">Request Details</Link></div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="bnw-section bnw-comparison-guide">
          <div className="bnw-section-head">
            <div><div className="bnw-label">Compare with context</div><h2>What to review before you shortlist.</h2></div>
            <p>Use the published details as a starting point, then confirm the current commercial and legal position before making a reservation.</p>
          </div>
          <div className="bnw-guidance-grid">
            <article><span>01</span><h3>Residence and use</h3><p>Compare the plan, intended use, service model and amenities against how you expect to occupy or operate the property.</p></article>
            <article><span>02</span><h3>Price and payment</h3><p>Request current availability, payment milestones, service charges and every cost relevant to the purchase.</p></article>
            <article><span>03</span><h3>Documents and delivery</h3><p>Review reservation and sale documents, the developer record and the latest stated completion position with qualified advisers.</p></article>
          </div>
        </section>
        <section className="bnw-index-contact" id="contact">
          <div className="bnw-index-contact-copy">
            <span>Private project briefing</span>
            <h2>Choose the address.<br />We’ll share the details.</h2>
            <p>Request current prices, residence availability, floor plans and payment options for any featured project.</p>
          </div>
          <div className="bnw-form-card">
            {submitted ? (
              <div className="bnw-form-success" role="status" aria-live="polite">
                <span>✓</span>
                <h2>Request received.</h2>
                <p>A FourPoints advisor will contact you with the relevant project information.</p>
                <button type="button" className="bnw-btn bnw-btn-secondary" onClick={() => setSubmitted(false)}>Send another enquiry</button>
              </div>
            ) : (
              <form className="bnw-lead-form" onSubmit={submit}>
                <input required name="name" aria-label="Full name" placeholder="Full name" autoComplete="name" />
                <input required type="email" name="email" aria-label="Email address" placeholder="Email address" autoComplete="email" spellCheck={false} />
                <input required type="tel" name="phone" aria-label="Phone number" placeholder="Phone number" autoComplete="tel" />
                <select required name="project" aria-label="Project of interest" defaultValue="">
                  <option value="" disabled>Project of interest</option>
                  {projects.map((project) => <option key={project.slug} value={project.name}>{project.name}</option>)}
                  <option value="All featured projects">Compare all projects</option>
                </select>
                <textarea name="message" aria-label="Enquiry details" placeholder="Tell us what you would like to know" />
                <LeadConsent dark />
                {error && <p className="bnw-form-error" role="alert">{error}</p>}
                <button type="submit" className="bnw-btn bnw-btn-primary" disabled={submitting}>{submitting ? "Sending…" : "Request Project Details"}</button>
              </form>
            )}
          </div>
        </section>
      </main>
      <BnwFooter />
    </div>
  );
}
