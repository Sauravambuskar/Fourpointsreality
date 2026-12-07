"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { ArrowIcon } from "./ArrowIcon";
import { SiteFooter, SiteHeader } from "./SiteChrome";
import { projects as featuredProjects, type FeaturedProject } from "./siteData";
import { LeadConsent } from "./LeadConsent";
import { submitLead } from "@/lib/lead";

function PageFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="fp-inner-page">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

function InnerHero({
  label,
  title,
  introduction,
  image,
  imageAlt,
}: {
  label: string;
  title: React.ReactNode;
  introduction: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="fp-page-hero shell">
      <div className="fp-page-hero-copy">
        <p className="fp-page-label">{label}</p>
        <h1>{title}</h1>
        <p>{introduction}</p>
      </div>
      <div className="fp-page-hero-image">
        <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 767px) 100vw, 52vw" />
      </div>
    </section>
  );
}

function PageCta({ title, copy = "Tell us what you are considering and we will help you see the next step clearly." }: { title: string; copy?: string }) {
  return (
    <section className="fp-page-cta">
      <div className="shell">
        <div><h2>{title}</h2><p>{copy}</p></div>
        <div className="fp-page-cta-actions"><Link href="/projects#brochures" className="button outline">Project brochures</Link><Link href="/contact" className="button">Start a conversation <ArrowIcon className="arrow" /></Link></div>
      </div>
    </section>
  );
}

export function AboutPageView({ content = {} }: { content?: Record<string, unknown> }) {
  return (
    <PageFrame>
      <InnerHero
        label={String(content.label || "About FourPoints")}
        title={String(content.title || "Dubai property advice, guided by a clear point of view.")}
        introduction={String(content.introduction || "FourPoints Realty brings local knowledge, architectural understanding and thoughtful advice to every property decision.")}
        image="/images/story-interior.png"
        imageAlt="Warm contemporary home interior with a garden court"
      />
      <section className="fp-story shell">
        <div><p className="fp-page-label">Our story</p><h2>{String(content.storyHeading || "Real estate guidance should feel considered, not complicated.")}</h2></div>
        <div className="fp-story-copy"><p>{String(content.storyParagraphOne || "We work with homebuyers, investors, landowners and businesses who want more than a list of available properties. They want context, judgement and a partner who understands what makes an address work over time.")}</p><p>{String(content.storyParagraphTwo || "We listen closely, research deeply and recommend only what we would stand behind ourselves. That means fewer, better-fit options and a process that remains clear from the first conversation to the final decision.")}</p></div>
      </section>
      <section className="fp-about-image-band"><Image src="/images/material-detail.png" alt="Premium architectural material detail" fill sizes="100vw" /></section>
      <section className="fp-principles shell">
        <div className="fp-principles-heading"><p className="fp-page-label">How we work</p><h2>Care in the details.<br />Clarity in the decision.</h2></div>
        <div className="fp-principles-list">
          <article><span>Listen first</span><p>We begin with how you want to live, invest or build—not with what is easiest to sell.</p></article>
          <article><span>Research deeply</span><p>Location, planning, developer quality and long-term demand are examined together.</p></article>
          <article><span>Advise honestly</span><p>We make trade-offs visible, communicate clearly and stay aligned with your priorities.</p></article>
        </div>
      </section>
      <section className="fp-page-stats shell">
        <div><strong>Dubai</strong><span>Residential advisory</span></div><div><strong>RAK</strong><span>Selected residences</span></div><div><strong>Land</strong><span>Development guidance</span></div><div><strong>Work</strong><span>Commercial leasing</span></div>
      </section>
      <PageCta title="Let’s make the next move a considered one." />
    </PageFrame>
  );
}

const services = [
  { title: "Residential advisory", copy: "A focused search for apartments, villas and plotted developments that match how you want to live.", detail: "Briefing · Shortlist · Site visits · Negotiation" },
  { title: "Investment advisory", copy: "Opportunity screening grounded in realistic demand, rental potential, infrastructure and developer quality.", detail: "Market context · Risk review · Portfolio fit" },
  { title: "Land development", copy: "Site understanding, positioning and development guidance for landowners seeking the right market fit.", detail: "Feasibility · Positioning · Partner search" },
  { title: "Commercial leasing", copy: "Workspaces assessed around access, operations, team experience and the next stage of your business.", detail: "Requirement mapping · Search · Commercial terms" },
  { title: "Development and construction", copy: "A considered path from land and product thinking to delivery, with the right specialists around the table.", detail: "Planning · Coordination · Delivery guidance" },
];

export function ServicesPageView() {
  return (
    <PageFrame>
      <InnerHero
        label="What we do"
        title={<>Property advisory for<br />Dubai and the UAE.</>}
        introduction="From finding a home to understanding land or commercial opportunity, our work starts with the question you actually need answered."
        image="/images/advisory-lifestyle.png"
        imageAlt="FourPoints advisors reviewing property plans"
      />
      <section className="fp-services shell">
        <div className="fp-services-intro"><p className="fp-page-label">Our services</p><h2>One point of view.<br />Every part of property.</h2></div>
        <div className="fp-service-rows">
          {services.map((service, index) => (
            <article key={service.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{service.title}</h3>
              <div><p>{service.copy}</p><small>{service.detail}</small></div>
            </article>
          ))}
        </div>
      </section>
      <section className="fp-service-visual shell">
        <div><Image src="/images/decision-location.png" alt="Property location study" fill sizes="(max-width: 767px) 100vw, 48vw" /></div>
        <blockquote>“The right property decision brings location, use, timing and long-term value into one clear picture.”</blockquote>
      </section>
      <section className="fp-principles shell">
        <div className="fp-principles-heading"><p className="fp-page-label">How advisory works</p><h2>A clear process.<br />A considered choice.</h2></div>
        <div className="fp-principles-list">
          <article><span>Define the brief</span><p>We clarify your intended use, budget, timing and non-negotiables before reviewing opportunities.</p></article>
          <article><span>Compare the evidence</span><p>Shortlisted properties are considered across location, developer, plan, payment terms and relevant risks.</p></article>
          <article><span>Decide with context</span><p>We make the trade-offs visible and help you identify the checks still needed before a commitment.</p></article>
        </div>
      </section>
      <PageCta title="Bring us the requirement. We’ll bring it into focus." />
    </PageFrame>
  );
}

export function ContactPageView({
  content = {},
  projects = featuredProjects,
}: {
  content?: Record<string, unknown>;
  projects?: readonly FeaturedProject[];
}) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const configuredEmail = String(content.email || "").trim();
  const configuredPhone = String(content.phone || "").trim();
  const email = configuredEmail.endsWith(".example") ? "" : configuredEmail;
  const phone = configuredPhone.replace(/\D/g, "").endsWith("9000000000") ? "" : configuredPhone;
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
        project: String(data.get("interest") || "General FourPoints enquiry"),
        message: String(data.get("message") || "") || null,
        source: "fourpoints-contact",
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
    <PageFrame>
      <section className="fp-contact-hero shell">
        <div><p className="fp-page-label">{String(content.label || "Contact FourPoints")}</p><h1>{String(content.title || "Speak with a Dubai property advisor.")}</h1><p>{String(content.introduction || "Tell us what you are considering. We will listen, ask the right questions and help you see the next step clearly.")}</p><Link href="/projects#brochures" className="fp-contact-brochure-link">Project brochures</Link></div>
        <div className="fp-contact-details">
          <div><span>Visit</span><p>{String(content.address || "Consultations by appointment")}</p></div>
          <div><span>Email</span>{email ? <a href={`mailto:${email}`}>{email}</a> : <a href="#enquiry">Use the enquiry form</a>}</div>
          <div><span>Call</span>{phone ? <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a> : <a href="#enquiry">Request a call</a>}</div>
        </div>
      </section>
      <section className="fp-contact-body" id="enquiry">
        <div className="shell">
          <div className="fp-contact-image"><Image src="/images/advisory-lifestyle.png" alt="A FourPoints property consultation" fill sizes="(max-width: 767px) 100vw, 48vw" /></div>
          <form className="fp-contact-page-form" onSubmit={submit}>
            {submitted ? <div className="fp-contact-success"><span>✓</span><h2>Thank you.</h2><p>We’ll be in touch shortly.</p><button type="button" onClick={() => setSubmitted(false)}>Send another enquiry</button></div> : <>
              <h2>{String(content.formTitle || "Start a conversation.")}</h2>
              <label><span>Name</span><input required name="name" autoComplete="name" /></label>
              <label><span>Email</span><input required type="email" name="email" autoComplete="email" /></label>
              <label><span>Phone</span><input required type="tel" name="phone" autoComplete="tel" /></label>
              <label><span>Project of interest</span><select required name="interest" defaultValue=""><option value="" disabled>Select a BNW project</option>{projects.map((project) => <option key={project.slug} value={project.name}>{project.name}</option>)}</select></label>
              <label className="fp-message-field"><span>Requirement</span><textarea name="message" rows={4} /></label>
              <LeadConsent />
              {error && <p className="lead-form-error" role="alert">{error}</p>}
              <button className="submit-button" type="submit" disabled={submitting}>{submitting ? "Sending…" : <>Send enquiry <ArrowIcon className="arrow" /></>}</button>
            </>}
          </form>
        </div>
      </section>
    </PageFrame>
  );
}
