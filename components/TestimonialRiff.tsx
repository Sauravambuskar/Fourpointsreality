"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { ArrowIcon } from "./ArrowIcon";
import { testimonials } from "./siteData";
import styles from "./TestimonialRiff.module.css";

const LOOP = true;
const CARD_WIDTH = 460;
const CARD_HEIGHT = 390;
const MOBILE_HEIGHT = 370;
const SPREAD = 0.83;

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function wrap(value: number, count: number) {
  return ((value % count) + count) % count;
}

function initials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0] || "").join("");
}

function HighlightedQuote({ quote, phrase }: { quote: string; phrase?: string }) {
  const position = phrase ? quote.toLowerCase().indexOf(phrase.toLowerCase()) : -1;
  if (position < 0 || !phrase) return <>{quote}</>;
  return <>{quote.slice(0, position)}<mark>{quote.slice(position, position + phrase.length)}</mark>{quote.slice(position + phrase.length)}</>;
}

type PointerState = {
  id: number;
  x: number;
  y: number;
  dx: number;
  time: number;
  axis: "pending" | "x" | "y";
};

export default function TestimonialRiff() {
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const pointer = useRef<PointerState | null>(null);
  const activeRef = useRef(0);
  const [width, setWidth] = useState(1064);
  const [railHeight, setRailHeight] = useState(560);
  const [active, setActive] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const count = testimonials.length;
  const { scrollYProgress } = useScroll({
    target: root,
    offset: ["start start", "end end"],
  });

  useLayoutEffect(() => {
    const node = rail.current;
    if (!node) return;
    const measure = () => {
      setWidth(Math.min(node.clientWidth || 1064, window.innerWidth || 1064));
      setRailHeight(node.clientHeight || 560);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const select = useCallback((target: number) => {
    if (count < 2) return;
    const next = LOOP ? wrap(target, count) : clamp(target, 0, count - 1);
    activeRef.current = next;
    setActive(next);
  }, [count]);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (pointer.current) return;
    const next = clamp(Math.round(progress * (count - 1)), 0, count - 1);
    if (next === activeRef.current) return;
    activeRef.current = next;
    setActive(next);
  });

  const navigate = useCallback((target: number) => {
    const section = root.current;
    if (!section || count < 2) return;
    const next = LOOP ? wrap(target, count) : clamp(target, 0, count - 1);
    select(next);
    const sectionTop = window.scrollY + section.getBoundingClientRect().top;
    const scrollRoom = section.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: sectionTop + (next / (count - 1)) * scrollRoom,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [count, reducedMotion, select]);

  useEffect(() => {
    const node = rail.current;
    if (!node || count < 2) return;
    let accumulated = 0;
    let previousTime = 0;
    let lockedUntil = 0;

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || pointer.current) return;
      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      if (!horizontal && !event.shiftKey) return;
      let delta = horizontal ? event.deltaX : event.deltaY;
      if (event.deltaMode === 1) delta *= 16;
      if (event.deltaMode === 2) delta *= node.clientWidth;
      if (!delta) return;
      event.preventDefault();
      const direction = Math.sign(delta);
      const now = performance.now();
      if (now - previousTime > 160 || Math.sign(accumulated) !== direction) accumulated = 0;
      previousTime = now;
      if (now < lockedUntil) return;
      accumulated += delta;
      if (Math.abs(accumulated) >= 45) {
        navigate(activeRef.current + direction);
        accumulated = 0;
        lockedUntil = now + 550;
      }
    };

    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, [count, navigate]);

  const mobile = width < 650;
  const cardWidth = Math.min(CARD_WIDTH, Math.max(160, mobile ? width * 0.8 : width - 40));
  const baseHeight = mobile ? MOBILE_HEIGHT : CARD_HEIGHT;
  const cardHeight = clamp(railHeight - (mobile ? 64 : 84), 180, baseHeight);
  const cardTop = Math.max(4, (railHeight - cardHeight - 36) / 2);
  const spread = cardWidth * SPREAD;
  const current = count ? wrap(active, count) : 0;

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (count < 2 || event.button !== 0 || !event.isPrimary) return;
    pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dx: 0, time: performance.now(), axis: "pending" };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const state = pointer.current;
    if (!state || state.id !== event.pointerId) return;
    const dx = event.clientX - state.x;
    const dy = event.clientY - state.y;
    if (state.axis === "pending" && Math.max(Math.abs(dx), Math.abs(dy)) > 7) {
      state.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    }
    if (state.axis !== "x") return;
    state.dx = dx;
    setDragging(true);
    setDragX(clamp(dx, -spread, spread));
  };

  const finishPointer = (event: ReactPointerEvent<HTMLDivElement>, cancelled = false) => {
    const state = pointer.current;
    if (!state || state.id !== event.pointerId) return;
    pointer.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    if (!cancelled && state.axis === "x") {
      const elapsed = Math.max(1, performance.now() - state.time);
      const flick = Math.abs(state.dx) > 24 && Math.abs(state.dx) / elapsed > 0.45;
      if (Math.abs(state.dx) > Math.min(80, cardWidth * 0.18) || flick) navigate(activeRef.current + (state.dx < 0 ? 1 : -1));
    }
    setDragging(false);
    setDragX(0);
  };

  const slots: number[] = [];
  if (count === 1) slots.push(0);
  if (count > 1) for (let slot = active - 3; slot <= active + 3; slot += 1) slots.push(slot);

  return (
    <section
      id="testimonials"
      ref={root}
      className={styles.section}
      aria-label="Customer reviews"
      aria-roledescription="carousel"
      style={{ "--testimonial-scroll-height": `${100 + Math.max(count - 1, 1) * 62}vh` } as CSSProperties}
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            <div className={styles.eyebrow}>A few words from our clients</div>
            <h2>Good work gets<br /><span>people talking.</span></h2>
          </div>
          <div className={styles.nav} role="group" aria-label="Review navigation">
            <button type="button" className={styles.previous} aria-label="Previous review" onClick={() => navigate(activeRef.current - 1)}><ArrowIcon /></button>
            <button type="button" aria-label="Next review" onClick={() => navigate(activeRef.current + 1)}><ArrowIcon /></button>
          </div>
        </header>

        <div
          ref={rail}
          className={`${styles.rail} ${dragging ? styles.dragging : ""}`}
          tabIndex={count > 1 ? 0 : -1}
          aria-label="Drag, scroll horizontally, or use arrow keys to explore reviews"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={(event) => finishPointer(event)}
          onPointerCancel={(event) => finishPointer(event, true)}
          onLostPointerCapture={(event) => finishPointer(event, true)}
          onKeyDown={(event) => {
            if (event.ctrlKey || event.metaKey || event.altKey) return;
            if (event.key === "ArrowRight") { event.preventDefault(); navigate(activeRef.current + 1); }
            if (event.key === "ArrowLeft") { event.preventDefault(); navigate(activeRef.current - 1); }
            if (event.key === "Home") { event.preventDefault(); navigate(0); }
            if (event.key === "End") { event.preventDefault(); navigate(count - 1); }
          }}
          style={{ cursor: dragging ? "grabbing" : "grab" }}
        >
          {slots.map((slot) => {
            const itemIndex = wrap(slot, count);
            const review = testimonials[itemIndex];
            const relative = slot - active;
            const distance = Math.abs(relative);
            const selected = distance === 0;
            const side = Math.sign(relative);
            const scale = selected ? 1 : 0.86 * Math.pow(0.94, distance - 1);
            const x = relative * spread + dragX;
            const y = cardTop + Math.min(distance, 2) * 18;
            const angle = selected ? 0 : side * 7;
            const style = {
              height: cardHeight,
              zIndex: 10 - distance,
              opacity: selected ? 1 : distance === 1 ? 0.7 : 0.38,
              transform: `translate3d(calc(-50% + ${x}px), ${y}px, 0) rotate(${angle}deg) scale(${scale})`,
              transitionDuration: reducedMotion ? "0s" : undefined,
              "--card-background": review.background,
              "--card-text": review.textColor,
              "--card-highlight": review.highlightColor,
            } as CSSProperties;

            return (
              <article className={styles.card} style={style} aria-hidden={distance > 1} aria-label={`Review ${itemIndex + 1} of ${count}, ${review.name}`} key={slot}>
                <div className={styles.cardTop}><span>{review.company}</span><span className={styles.stars} role="img" aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: 5 }, (_, star) => <span aria-hidden="true" style={{ opacity: star < review.rating ? 1 : 0.22 }} key={star}>★</span>)}</span></div>
                <blockquote className={styles.quote} data-riff-quote>“<HighlightedQuote quote={review.quote} phrase={review.highlight} />”</blockquote>
                <div className={styles.author}><span className={styles.avatar} aria-hidden="true">{initials(review.name)}</span><div><strong>{review.name}</strong><span>{review.role}</span></div></div>
                {!selected && distance === 1 && <button type="button" className={styles.sideCardButton} aria-label={`Read review from ${review.name}`} onClick={() => navigate(itemIndex)} />}
              </article>
            );
          })}
        </div>

        <footer className={styles.footer}>
          <span>{String(current + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
          <div className={styles.dots} role="group" aria-label="Choose a review">
            {testimonials.map((review, index) => <button type="button" className={`${styles.dot} ${index === current ? styles.dotActive : ""}`} aria-label={`Show review ${index + 1}`} aria-pressed={index === current} onClick={() => navigate(index)} key={review.name} />)}
          </div>
        </footer>
        <span className={styles.srOnly} aria-live="polite" aria-atomic="true">Review {current + 1} of {count}. {testimonials[current]?.name}. {testimonials[current]?.quote}</span>
      </div>
    </section>
  );
}
