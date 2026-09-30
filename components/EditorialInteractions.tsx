"use client";

import Image from "next/image";
import { ArrowIcon } from "@/components/ArrowIcon";
import StackingCards, { StackingCardItem } from "@/components/fancy/blocks/stacking-cards";
import { ScrollChoreography } from "@/components/ui/scroll-choreography";
import { ScrollSplitCard } from "@/components/ui/scroll-split-card";
import { SplitImageCompare } from "@/components/ui/split-image-compare";
import styles from "./EditorialInteractions.module.css";

type DecisionIconKind = "architecture" | "location" | "value";

function DecisionIcon({ kind }: { kind: DecisionIconKind }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-current/20 bg-current/5"
    >
      {kind === "architecture" && (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M5 26h22M8 26V11l8-5 8 5v15M12 26v-6h8v6M12 13h2M18 13h2M12 17h2M18 17h2" />
        </svg>
      )}
      {kind === "location" && (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="m4 23 7-3 10 3 7-3v7l-7 3-10-3-7 3v-7Z" />
          <path d="M21 18s5-4.7 5-9a5 5 0 0 0-10 0c0 4.3 5 9 5 9Z" />
          <circle cx="21" cy="9" r="1.7" />
        </svg>
      )}
      {kind === "value" && (
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M5 26h22M7 26v-7h5v7M14 26V14h5v12M21 26V9h5v17M7 14l7-5 5 2 7-6" />
          <path d="M22 5h4v4" />
        </svg>
      )}
    </span>
  );
}

const advisoryCards = [
  {
    title: "Land Plotting Development",
    text: "End-to-end plotted development, from site planning and infrastructure to a market-ready layout.",
    image: "/images/aria-residence.png",
    alt: "Planned residential development with landscaped open spaces",
    tone: "cream",
  },
  {
    title: "NA Plotting",
    text: "Thoughtfully planned non-agricultural plots backed by clear development strategy and execution.",
    image: "/images/decision-location.png",
    alt: "Land planning model representing non-agricultural plots",
    tone: "sand",
  },
  {
    title: "Land Building Development & Construction",
    text: "Integrated building development and construction with attention to quality, timelines and long-term value.",
    image: "/images/decision-architecture.png",
    alt: "Contemporary building architecture under development",
    tone: "sage",
  },
  {
    title: "Commercial Leasing",
    text: "Strategic leasing support that connects commercial spaces with the right businesses and occupiers.",
    image: "/images/advisory-lifestyle.png",
    alt: "Commercial property advisors discussing a leasing opportunity",
    tone: "dark",
  },
  {
    title: "Land Development",
    text: "Practical development solutions that unlock a site's potential through planning, coordination and delivery.",
    image: "/images/oakline-villa.png",
    alt: "Developed land with completed residential infrastructure",
    tone: "clay",
  },
];

const decisionCards = [
  {
    title: "Architecture",
    description: "Light, proportion, material and the way a home works every day.",
    bgColor: "#faf7f0",
    textColor: "#1d1d19",
    image: "/images/decision-architecture.png",
    imageAlt: "Warm limestone and glass residential architecture",
    icon: <DecisionIcon kind="architecture" />,
  },
  {
    title: "Location",
    description: "The street, neighbourhood and connections that shape long-term liveability.",
    bgColor: "#b69a68",
    textColor: "#1d1d19",
    image: "/images/decision-location.png",
    imageAlt: "Architectural city model with a highlighted location",
    icon: <DecisionIcon kind="location" />,
  },
  {
    title: "Value",
    description: "A clear view of quality, pricing and future potential before you decide.",
    bgColor: "#20211d",
    textColor: "#fffdf8",
    image: "/images/decision-value.png",
    imageAlt: "Architectural materials arranged to represent lasting value",
    icon: <DecisionIcon kind="value" />,
  },
];

export function AdvisoryStack() {
  return (
    <section className={styles.stackSection} id="services">
      <div className={styles.stackHeading}>
        <h2>Real estate solutions,<br /><span>built around the land.</span></h2>
        <p>Five connected capabilities spanning plotting, development, construction and commercial leasing.</p>
      </div>

      <StackingCards totalCards={advisoryCards.length} scaleMultiplier={0.018} className={styles.stackDeck}>
        {advisoryCards.map((card, index) => (
          <StackingCardItem
            index={index}
            topPosition={`${72 + index * 14}px`}
            className={styles.stackItem}
            key={card.title}
          >
            <article className={`${styles.stackCard} ${styles[card.tone]}`}>
              <div className={styles.stackCopy}>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <a href="#contact">Start a conversation <ArrowIcon /></a>
              </div>
              <div className={styles.stackImage}>
                <Image src={card.image} alt={card.alt} fill sizes="(max-width: 767px) 100vw, 48vw" />
              </div>
            </article>
          </StackingCardItem>
        ))}
      </StackingCards>
    </section>
  );
}

const clients = [
  { name: "Panchshil Realty", logo: "/images/clients/panchshil.png", logoClass: "panchshilLogo" },
  { name: "ABIL Group", logo: "/images/clients/abil.webp", logoClass: "abilLogo" },
  { name: "Malpani Group", logo: "/images/clients/malpani.png", logoClass: "malpaniLogo" },
  { name: "Kirloskar Group", logo: "/images/clients/kirloskar.jpg", logoClass: "kirloskarLogo" },
];

export function ClientsPanel() {
  return (
    <section className={styles.clientsSection} id="clients" aria-labelledby="clients-title">
      <div className={styles.clientsInner}>
        <div className={styles.clientsHeading}>
          <p>Selected clients</p>
          <h2 id="clients-title">Trusted by names<br /><span>that shape the region.</span></h2>
        </div>
        <div className={styles.clientGrid}>
          {clients.map((client, index) => (
            <div className={styles.clientName} key={client.name}>
              <span>0{index + 1}</span>
              <div className={`${styles.clientLogo} ${styles[client.logoClass]}`}>
                <Image src={client.logo} alt={client.name} fill sizes="(max-width: 767px) 180px, 220px" unoptimized />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ArchitectureChoreography() {
  return (
    <section className={styles.choreographySection}>
      <div className={styles.choreographyIntro}>
        <h2>Four details become<br /><span>one complete place.</span></h2>
        <p>Scroll as architecture, material, landscape and light resolve into the full experience of a home.</p>
      </div>

      <ScrollChoreography
        scrollHeight="240vh"
        images={{
          topLeft: "/images/material-detail.png",
          topRight: "/images/story-interior.png",
          bottomLeft: "/images/oakline-villa.png",
          bottomRight: "/images/aria-residence.png",
        }}
        imageAlts={{
          topLeft: "Natural stone and wood architectural detail",
          topRight: "Warm contemporary residence interior",
          bottomLeft: "Landscaped private villa",
          bottomRight: "Contemporary Pune apartment architecture",
        }}
      >
        <div className={styles.choreographyCaption}>
          <div>
            <h2>Beyond the brochure,<br />every property has a story.</h2>
            <p>We look for the details that make an address meaningful, from morning light to the way rooms bring people together.</p>
          </div>
        </div>
      </ScrollChoreography>
    </section>
  );
}

export function DevelopmentCompare() {
  return (
    <section className={styles.compareSection} aria-labelledby="development-compare-title" data-native-cursor>
      <div className={styles.compareInner}>
        <div className={styles.compareHeading}>
          <p>Before / After</p>
          <div>
            <h2 id="development-compare-title">From unfinished<br /><span>to unforgettable.</span></h2>
            <p>Thoughtful planning turns a raw shell into a place with warmth, function and character. Drag each divider to explore the transformation.</p>
          </div>
        </div>

        <div className={styles.compareGrid}>
          <div className={styles.compareFrameMain}>
            <SplitImageCompare
              beforeImage="/images/compare/living-before.png"
              afterImage="/images/compare/living-after.png"
              beforeAlt="Unfinished open-plan living room before interior development"
              afterAlt="Completed warm open-plan living and dining room"
              beforeLabel="Before"
              afterLabel="After"
              initial={58}
            />
          </div>
          <div className={styles.compareFrameSecondary}>
            <SplitImageCompare
              beforeImage="/images/compare/reading-before.png"
              afterImage="/images/compare/reading-after.png"
              beforeAlt="Unfinished room before interior development"
              afterAlt="Completed reading room with illuminated shelving and warm finishes"
              beforeLabel="Before"
              afterLabel="After"
              direction="vertical"
              initial={48}
            />
          </div>
        </div>

        <div className={styles.compareFooter}>
          <span>Drag to reveal</span>
          <p>Every detail is considered, from spatial planning and material choices to light, comfort and everyday use.</p>
        </div>
      </div>
    </section>
  );
}

export function DecisionSplit() {
  return (
    <section className={styles.splitSection}>
      <div className={styles.splitHeading}>
        <h2>One property.<br /><span>Three essential questions.</span></h2>
        <p>Our advice brings the complete decision into view before you move forward.</p>
      </div>

      <div className={styles.splitDesktop}>
        <ScrollSplitCard
          imageSrc="/images/advisory-lifestyle.png"
          imageAlt="Clients reviewing a residence with a FourPoints property advisor"
          cards={decisionCards}
          scrollHeight="315vh"
          startLabel="Look beyond the first impression"
          endTitle="A clearer decision starts here."
        />
      </div>

      <div className={styles.splitMobile}>
        <div className={styles.splitMobileImage}>
          <Image
            src="/images/advisory-lifestyle.png"
            alt="Clients reviewing a residence with a FourPoints property advisor"
            fill
            sizes="100vw"
          />
        </div>
        <div className={styles.splitMobileCards}>
          {decisionCards.map((card, index) => (
            <article key={card.title} style={{ backgroundColor: card.bgColor, color: card.textColor }}>
              <div className={styles.splitMobileCardImage}>
                <Image src={card.image} alt={card.imageAlt} fill sizes="calc(100vw - 92px)" />
              </div>
              <div className={styles.splitMobileCardMeta}>
                {card.icon}
                <span>0{index + 1}</span>
              </div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
