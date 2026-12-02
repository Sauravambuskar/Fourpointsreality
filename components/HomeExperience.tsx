"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { FormEvent, MouseEvent as ReactMouseEvent, useEffect, useRef, useState } from "react";
import VariableFontHoverByLetter from "./fancy/text/variable-font-hover-by-letter";
import { ClientsPanel, DecisionSplit } from "./EditorialInteractions";
import { ArrowIcon } from "./ArrowIcon";
import { projects, type FeaturedProject } from "./siteData";
import { SmoothCursor } from "./ui/smooth-cursor";
import { SiteFooter, SiteHeader } from "./SiteChrome";
import { LeadConsent } from "./LeadConsent";
import { submitLead } from "@/lib/lead";
import { InternationalCollection } from "./InternationalCollection";
import { DubaiInvestmentSection } from "./DubaiInvestmentSection";

function Logo({ light = false, full = false }: { light?: boolean; full?: boolean }) {
  return <a href="#top" className={`logo ${light ? "light" : ""} ${full ? "logo-full" : "logo-compact"}`} aria-label="FourPoints Realty home">
    {full
      ? <span className="logo-full-frame"><Image src="/images/fourpoints-logo.png" alt="" width={2172} height={724} sizes="(max-width: 767px) 88vw, 420px" unoptimized /></span>
      : <span className="logo-header-lockup" aria-hidden="true"><Image src="/images/fourpoints-header-logo.png" alt="" width={2098} height={650} sizes="(max-width: 767px) 170px, 190px" unoptimized /></span>}
  </a>;
}

function Arrow() { return <ArrowIcon className="arrow" />; }

function MagneticLink({ href, children, outline = false }: { href: string; children: React.ReactNode; outline?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const move = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    gsap.to(ref.current, { x: (event.clientX - rect.left - rect.width / 2) * 0.16, y: (event.clientY - rect.top - rect.height / 2) * 0.16, duration: 0.35 });
  };
  return <a ref={ref} href={href} onMouseMove={move} onMouseLeave={() => gsap.to(ref.current, { x: 0, y: 0, duration: 0.55, ease: "power3.out" })} className={`button ${outline ? "outline" : ""}`}>{children}<Arrow /></a>;
}

function Preloader() {
  return <div className="preloader"><div className="preloader-brand"><Logo full /></div><div className="load-line"><i /></div></div>;
}

export default function HomeExperience({
  initialProjects = projects,
  pageContent = {},
}: {
  initialProjects?: readonly FeaturedProject[];
  pageContent?: Record<string, unknown>;
}) {
  const root = useRef<HTMLDivElement>(null);
  const legacyText = (key: string, legacy: string, replacement: string) => {
    const value = String(pageContent[key] || "").trim();
    return !value || value === legacy ? replacement : value;
  };
  const heroTitle = legacyText("heroTitle", "Spaces that shape the way you live.", "Dubai residences, selected with clarity.");
  const heroLines = heroTitle === "Dubai residences, selected with clarity."
    ? ["Dubai residences,", "selected with", "clarity."]
    : [heroTitle];
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      document.documentElement.classList.remove("is-loading");
      document.querySelector(".preloader")?.remove();
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      duration: 1.35,
      easing: (time) => Math.min(1, 1.001 - Math.pow(2, -9 * time)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });
    lenis.on("scroll", ScrollTrigger.update);
    lenis.scrollTo(0, { immediate: true, force: true });
    const header = document.querySelector(".site-header");
    const syncHeader = () => header?.classList.toggle("scrolled", window.scrollY > 60);
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
    let raf = 0;
    const loop = (time: number) => { lenis.raf(time); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);

    const context = gsap.context(() => {
      const load = gsap.timeline({ defaults: { ease: "power3.out" } });
      load.to(".load-line i", { scaleX: 1, duration: 0.9 }).to(".preloader-brand", { y: -12, opacity: 0, duration: 0.55 }, ">-.12").to(".preloader", { yPercent: -100, duration: 0.85, ease: "power4.inOut", onComplete: () => { lenis.scrollTo(0, { immediate: true, force: true }); document.documentElement.classList.remove("is-loading"); } }).from(".hero-media", { scale: 1.18, duration: 1.4 }, "-=.55").from(".hero-word", { yPercent: 115, rotate: 3, stagger: 0.08, duration: 1 }, "-=1").from(".hero-intro > *", { y: 22, opacity: 0, stagger: 0.08, duration: 0.7 }, "-=.7");
      gsap.to(".hero-media img", { yPercent: 10, scale: 1.06, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".hero-content", { yPercent: 24, opacity: 0.25, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => gsap.from(el, { y: 60, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 86%" } }));
      gsap.utils.toArray<HTMLElement>(".image-reveal").forEach((el) => gsap.from(el, { clipPath: "inset(0 0 100% 0)", duration: 1.35, ease: "power4.inOut", scrollTrigger: { trigger: el, start: "top 82%" } }));
      gsap.utils.toArray<HTMLElement>(".stat strong").forEach((el) => {
        const end = Number(el.dataset.value || 0); const obj = { value: 0 };
        gsap.to(obj, { value: end, duration: 1.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 84%", once: true }, onUpdate: () => { el.textContent = Math.floor(obj.value) + (el.dataset.suffix || ""); } });
      });
      ScrollTrigger.create({ start: 60, onUpdate: (self) => document.querySelector(".site-header")?.classList.toggle("scrolled", self.scroll() > 60) });
    }, root);
    return () => { context.revert(); cancelAnimationFrame(raf); window.removeEventListener("scroll", syncHeader); document.documentElement.classList.remove("is-loading"); lenis.destroy(); };
  }, []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setFormError("");
    const data = new FormData(event.currentTarget);
    try {
      await submitLead({
        name: String(data.get("name") || ""),
        email: String(data.get("email") || ""),
        phone: String(data.get("phone") || ""),
        project: String(data.get("preference") || "General FourPoints enquiry"),
        source: "fourpoints-home",
        consent_contact: data.get("consent_contact") === "on",
        consent_privacy: data.get("consent_privacy") === "on",
        website: String(data.get("website") || ""),
      });
      setSubmitted(true);
    } catch (reason) {
      setFormError(reason instanceof Error ? reason.message : "Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return <div ref={root} id="top">
    <SmoothCursor /><Preloader /><SiteHeader />
    <main>
      <section className="hero">
        <div className="hero-media"><Image src="/media/projects/orvessa-v3.png" alt="Orvessa Residences in Al Furjan, Dubai at sunset" fill priority sizes="100vw" /></div>
        <div className="hero-shade" />
        <div className="hero-content shell">
          <h1>
            {heroLines.map((line, index) => <span className="line" key={line}><VariableFontHoverByLetter label={line} className="hero-word" fromFontVariationSettings="'wght' 760" toFontVariationSettings="'wght' 900" staggerFrom={index === 1 ? "center" : index === 2 ? "last" : undefined} /></span>)}
          </h1>
          <div className="hero-intro"><p>{legacyText("heroIntro", "Curated residences, thoughtful spaces and exceptional real estate opportunities.", "Curated Dubai residences, clear market context and personal guidance from first shortlist to final decision.")}</p><div className="hero-actions"><MagneticLink href="/projects">Explore Dubai projects</MagneticLink><MagneticLink href="/contact" outline>Schedule a visit</MagneticLink></div></div>
        </div>
      </section>

      <section className="intro-section shell" id="approach">
        <div className="intro-grid">
          <div><h2 className="display reveal">{legacyText("approachTitle", "The FourPoints approach to real estate.", "A clearer way to discover Dubai property.")}</h2><p className="lede reveal">{legacyText("approachCopy", "We bring architecture, light, location and long-term value together to offer property guidance with a clear point of view.", "We compare location, developer quality, design, payment structure and long-term potential so every Dubai property decision begins with the full picture.")}</p></div>
        </div>
        <div className="intro-media image-reveal" data-cursor="VIEW"><Image src="/media/projects/orvessa-residences/02-residences.webp" alt="Rooftop pool and Dubai skyline at Orvessa Residences in Al Furjan" fill sizes="(max-width: 768px) 100vw, 78vw" style={{ objectPosition: "center top" }} /></div>
      </section>

      <InternationalCollection projects={initialProjects} />

      <DubaiInvestmentSection />

      <section className="about-section shell" id="about">
        <div className="about-grid"><div><h2 className="display reveal">Dubai property expertise.<br /><span className="heading-accent">Clear insight and thoughtful advice.</span></h2></div><div className="about-copy reveal"><p>FourPoints Realty combines UAE market understanding with a modern approach to property discovery, advisory and investment.</p><p>We listen closely, research deeply and recommend only the Dubai and UAE opportunities we would stand behind ourselves.</p></div></div>
        <div className="stats">{[[12,"+","Years of experience"],[250,"+","Properties assessed"],[4,"","Featured projects"],[96,"%","Client referrals"]].map(([value,suffix,label]) => <div className="stat" key={String(label)}><strong data-value={value} data-suffix={suffix}>{value}{suffix}</strong><span>{label}</span></div>)}</div>
      </section>

      <ClientsPanel />

      <DecisionSplit />

      <section className="contact-section" id="contact"><div className="shell contact-grid"><div><h2 className="display reveal">{legacyText("contactTitle", "A private introduction to your next address.", "A private introduction to your next Dubai address.")}</h2><p className="reveal">{legacyText("contactCopy", "Tell us what you are looking for and we will help you discover the right property.", "Tell us what you are looking for and we will help you compare the right Dubai residences.")}</p></div>
        <form onSubmit={submit} className="contact-form reveal">{submitted ? <motion.div className="form-success" initial={{ opacity: 0 }} animate={{ opacity: 1 }}><span>✓</span><h3>Thank you.</h3><p>We’ll be in touch shortly.</p><button type="button" onClick={() => setSubmitted(false)}>Send another enquiry</button></motion.div> : <><label><span>Name</span><input required name="name" autoComplete="name" /></label><label><span>Email</span><input required type="email" name="email" autoComplete="email" /></label><label><span>Phone</span><input required type="tel" name="phone" autoComplete="tel" /></label><label><span>Project of interest</span><select required name="preference" defaultValue=""><option value="" disabled>Select a BNW project</option>{initialProjects.map((project) => <option key={project.slug} value={project.name}>{project.name}</option>)}</select></label><LeadConsent />{formError && <p className="lead-form-error" role="alert">{formError}</p>}<button className="submit-button" type="submit" disabled={submitting}>{submitting ? "Sending…" : <>Start a conversation <Arrow /></>}</button></>}</form></div></section>

      <section className="final-cta"><div className="final-orbit" aria-hidden="true"><span /><span /><i /></div><div className="shell"><h2>Let’s find<br /><span className="heading-accent">your place in Dubai.</span></h2><div className="final-cta-actions"><MagneticLink href="/projects#brochures" outline>Project brochures</MagneticLink><MagneticLink href="/contact" outline>Schedule a private consultation</MagneticLink></div></div></section>
    </main>
    <SiteFooter />
  </div>;
}
