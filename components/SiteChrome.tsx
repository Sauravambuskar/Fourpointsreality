"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowIcon } from "./ArrowIcon";
import { projects } from "./siteData";

export function BrandLogo({ full = false }: { full?: boolean }) {
  return (
    <Link
      href="/"
      className={`logo ${full ? "logo-full" : "logo-compact"}`}
      aria-label="FourPoints Realty home"
    >
      {full ? (
        <span className="logo-full-frame">
          <Image
            src="/images/fourpoints-logo.png"
            alt="FourPoints Realty"
            width={2172}
            height={724}
            sizes="(max-width: 767px) 88vw, 420px"
            unoptimized
          />
        </span>
      ) : (
        <span className="logo-header-lockup" aria-hidden="true">
          <Image
            src="/images/fourpoints-header-logo.png"
            alt=""
            width={2098}
            height={650}
            sizes="(max-width: 767px) 170px, 190px"
            unoptimized
          />
        </span>
      )}
    </Link>
  );
}

const primaryLinks = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [navProjects, setNavProjects] = useState(projects.map(({ slug, name, area }) => ({ slug, name, area })));

  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-header");
    const syncHeader = () => header?.classList.toggle("scrolled", window.scrollY > 60);
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
    return () => window.removeEventListener("scroll", syncHeader);
  }, []);

  useEffect(() => {
    fetch("/api/cms/public?kind=project")
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((result: { entries?: Array<{ slug: string; title: string; content?: { area?: string } }> }) => {
        if (result.entries?.length) setNavProjects(result.entries.map((entry) => ({ slug: entry.slug, name: entry.title, area: entry.content?.area || "Featured project" })));
      })
      .catch(() => undefined);
  }, []);

  return (
    <>
      <header className="site-header">
        <BrandLogo />
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <div className="nav-projects">
            <Link href="/projects" aria-haspopup="true">
              Projects
            </Link>
            <div className="projects-dropdown" aria-label="Featured projects">
              <Link href="/projects" className="projects-dropdown-all">
                View all projects
              </Link>
              {navProjects.map((project) => (
                <Link href={`/projects/${project.slug}`} key={project.slug}>
                  <span>{project.name}</span>
                  <small>{project.area}</small>
                </Link>
              ))}
            </div>
          </div>
          {primaryLinks.map((item) => (
            <Link key={item.label} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link className="header-brochure" href="/projects#brochures">Project brochures</Link>
          <Link className="header-cta" href="/contact">Schedule a visit <ArrowIcon className="arrow" /></Link>
        </div>
        <button
          className="menu-button"
          onClick={() => setOpen(true)}
          aria-label="Open navigation"
          aria-expanded={open}
        >
          <span />
          <span />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mobile-menu-top">
              <BrandLogo />
              <button onClick={() => setOpen(false)} aria-label="Close navigation">
                Close
              </button>
            </div>
            <nav aria-label="Mobile navigation">
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.12 }}
              >
                <Link href="/" onClick={() => setOpen(false)}>
                  Home
                </Link>
              </motion.div>
              <motion.div
                className="mobile-project-links"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.16 }}
              >
                <Link className="mobile-main-link" href="/projects" onClick={() => setOpen(false)}>
                  Projects
                </Link>
                <div>
                  {navProjects.map((project) => (
                    <Link
                      href={`/projects/${project.slug}`}
                      key={project.slug}
                      onClick={() => setOpen(false)}
                    >
                      {project.name}
                    </Link>
                  ))}
                </div>
              </motion.div>
              {primaryLinks.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.22 + index * 0.06 }}
                >
                  <Link href={item.href} onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}>
                <Link href="/projects#brochures" onClick={() => setOpen(false)}>Project brochures</Link>
              </motion.div>
            </nav>
            <p>India · Dubai and Ras Al Khaimah, UAE</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-top">
          <BrandLogo full />
          <div className="footer-address">
            <p>India · United Arab Emirates</p>
            <a href="mailto:hello@fourpointsrealty.example">hello@fourpointsrealty.example</a>
            <a href="tel:+919000000000">+91 90000 00000</a>
          </div>
          <div className="footer-links">
            <Link href="/projects">Projects</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/projects#brochures">Project brochures</Link>
            <Link href="/cookie-policy">Cookie policy</Link>
          </div>
          <div className="footer-social">
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
            <a href="#">YouTube</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 FourPoints Realty</span>
          <span><Link href="/cookie-policy">Cookie policy</Link> · Thoughtful spaces. Considered living.</span>
        </div>
      </div>
    </footer>
  );
}
