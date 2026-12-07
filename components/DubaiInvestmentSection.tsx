import Link from "next/link";
import { ArrowIcon } from "./ArrowIcon";
import styles from "./DubaiInvestmentSection.module.css";

type IconName =
  | "momentum"
  | "tax"
  | "shield"
  | "infrastructure"
  | "lifestyle"
  | "residency"
  | "location"
  | "tourism"
  | "sun";

const benefits: ReadonlyArray<{
  title: string;
  copy: string;
  icon: IconName;
  source?: { label: string; href: string };
}> = [
  {
    title: "Strong market momentum",
    copy: "Dubai Land Department recorded 270,328 real estate transactions in 2025, with transaction value reaching AED 917 billion.",
    icon: "momentum",
    source: { label: "Dubai Land Department, 2025 annual review", href: "https://dubailand.gov.ae/en/open-data/research/dubai-real-estate-market-annual-data-review-2025" },
  },
  {
    title: "No personal income tax",
    copy: "The UAE Government states that the country does not levy income tax on individuals. Other taxes and transaction costs can still apply.",
    icon: "tax",
    source: { label: "UAE Government taxation guidance", href: "https://u.ae/en/information-and-services/finance-and-investment/taxation" },
  },
  {
    title: "Regulated and transparent",
    copy: "Dubai Land Department records property transactions, while RERA rules cover developers, brokers, escrow accounts and real estate advertising.",
    icon: "shield",
    source: { label: "Dubai Land Department rules and regulations", href: "https://dubailand.gov.ae/en/about-dubai-land-department/rules-regulations/" },
  },
  {
    title: "World-class infrastructure",
    copy: "Dubai's transport network connects established districts, airports and emerging communities through metro, tram, bus and road infrastructure.",
    icon: "infrastructure",
    source: { label: "Dubai RTA metro and tram network", href: "https://rta.ae/wps/portal/rta/ae/public-transport/metro-stations-map?lang=en" },
  },
  {
    title: "Premium lifestyle",
    copy: "Hospitality, dining, retail, beaches and leisure experiences support Dubai's appeal as a place to live and visit.",
    icon: "lifestyle",
  },
  {
    title: "Residency pathways",
    copy: "The UAE Government lists qualifying real estate investors among Golden Visa categories, subject to current investment and eligibility requirements.",
    icon: "residency",
    source: { label: "UAE Government Golden Visa guidance", href: "https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/golden-visa" },
  },
  {
    title: "Global location",
    copy: "Dubai sits between major markets across Asia, Europe and Africa, supported by extensive international air connectivity.",
    icon: "location",
    source: { label: "Visit Dubai destination overview", href: "https://www.visitdubai.com/en/explore-dubai/about-dubai" },
  },
  {
    title: "Tourism-led demand",
    copy: "Dubai's visitor economy and international airport traffic support hospitality, short-stay and lifestyle-led property segments.",
    icon: "tourism",
    source: { label: "Visit Dubai essential guide", href: "https://www.visitdubai.com/en/articles/essential-guide-to-dubai" },
  },
  {
    title: "A city for every season",
    copy: "Sunshine, indoor attractions and an evolving calendar of experiences keep Dubai active throughout the year.",
    icon: "sun",
  },
];

function BenefitIcon({ name }: { name: IconName }) {
  return (
    <span className={styles.icon} aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
        {name === "momentum" && <><path d="M5 25h22" /><path d="M7 21l6-7 5 4 8-11" /><path d="M21 7h5v5" /></>}
        {name === "tax" && <><rect x="6" y="5" width="20" height="22" rx="2" /><path d="M10 11h5M10 16h3M10 21h4" /><path d="m18 20 2.5 2.5L25 17" /></>}
        {name === "shield" && <><path d="M16 4 26 8v7c0 6.2-4.2 10.5-10 13-5.8-2.5-10-6.8-10-13V8l10-4Z" /><path d="m11.5 15.5 3 3 6-6" /></>}
        {name === "infrastructure" && <><path d="M4 27h24M7 27V13h7v14M18 27V6h7v21" /><path d="M10 17h1M10 21h1M21 11h1M21 15h1M21 19h1" /></>}
        {name === "lifestyle" && <><path d="M5 22c4-3 7-3 11 0s7 3 11 0" /><circle cx="11" cy="10" r="4" /><path d="M20 7h7M23.5 3.5v7" /></>}
        {name === "residency" && <><rect x="4" y="7" width="24" height="18" rx="2.5" /><circle cx="11" cy="15" r="3" /><path d="M7 22c.8-2.8 2.1-4 4-4s3.2 1.2 4 4M18 13h6M18 17h6" /></>}
        {name === "location" && <><path d="M16 28s8-7.4 8-15a8 8 0 1 0-16 0c0 7.6 8 15 8 15Z" /><circle cx="16" cy="13" r="3" /></>}
        {name === "tourism" && <><path d="M5 27h22M7 27V15h7v12M18 27V10h7v17" /><path d="m5 8 10 3 8-6 4 1-9 8-6-1-3 3-2-.5 2-4-4-2Z" /></>}
        {name === "sun" && <><circle cx="16" cy="16" r="6" /><path d="M16 3v4M16 25v4M3 16h4M25 16h4M6.8 6.8l2.8 2.8M22.4 22.4l2.8 2.8M25.2 6.8l-2.8 2.8M9.6 22.4l-2.8 2.8" /></>}
      </svg>
    </span>
  );
}

export function DubaiInvestmentSection() {
  return (
    <section className={styles.section} aria-labelledby="dubai-investment-title">
      <div className={`shell ${styles.inner}`}>
        <header className={styles.header}>
          <h2 id="dubai-investment-title">Why invest<br />in Dubai?</h2>
          <div className={styles.introduction}>
            <p>Dubai brings global connectivity, clear market infrastructure and a high-quality lifestyle into one compelling property destination.</p>
            <Link href="/projects">Explore Dubai projects <ArrowIcon className="arrow" /></Link>
          </div>
        </header>

        <div className={styles.grid}>
          {benefits.map((benefit, index) => (
            <article className={`${styles.card} ${index === 0 ? styles.featured : ""}`} key={benefit.title}>
              <BenefitIcon name={benefit.icon} />
              <div>
                <h3>{benefit.title}</h3>
                <p>{benefit.copy}</p>
                {benefit.source && <a className={styles.sourceLink} href={benefit.source.href} target="_blank" rel="noreferrer">Source: {benefit.source.label}</a>}
              </div>
            </article>
          ))}
        </div>

        <p className={styles.disclaimer}>Official sources checked 8 December 2026. Information is general and does not constitute tax, legal or investment advice. Eligibility, taxation and regulations may change.</p>
      </div>
    </section>
  );
}
