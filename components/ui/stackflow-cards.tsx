"use client";

import {
  Children,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import styles from "./stackflow-cards.module.css";

interface StackflowCardsProps {
  children: ReactNode;
  className?: string;
}

interface FlowCardProps {
  activeCard: MotionValue<number>;
  children: ReactNode;
  index: number;
  isLast: boolean;
}

const spring = { stiffness: 260, damping: 34, mass: 1 };

function FlowCard({ activeCard, children, index, isLast }: FlowCardProps) {
  const distance = useTransform(activeCard, (value) => value - index);
  const smoothDistance = useSpring(distance, spring);
  const translateZ = useTransform(smoothDistance, [-1, 0, 3], [-40, 0, -90]);
  const translateY = useTransform(smoothDistance, [-1, 0, 3], [28, 0, 48]);
  const scale = useTransform(smoothDistance, [-1, 0, 3], [0.86, 1, 0.85]);
  const rotateX = useTransform(smoothDistance, [-1, 0, 3], [4, 0, 6]);
  const opacity = useTransform(smoothDistance, [-1, -0.58, 0, 3], [0, 1, 1, 0.82]);
  const darkness = useTransform(smoothDistance, [0, 3], [0, 0.34]);

  return (
    <motion.div
      className={styles.card}
      style={{
        opacity,
        rotateX,
        scale,
        translateY,
        translateZ,
        zIndex: index + 1,
      }}
    >
      {children}
      {!isLast && <motion.div aria-hidden="true" className={styles.shade} style={{ opacity: darkness }} />}
    </motion.div>
  );
}

export function StackflowCards({ children, className = "" }: StackflowCardsProps) {
  const cards = Children.toArray(children);
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const activeCard = useTransform(
    scrollYProgress,
    [0, 1],
    [0, Math.max(cards.length - 1, 0)],
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  if (shouldReduceMotion || isMobile) {
    return <div className={`${styles.fallback} ${className}`}>{cards}</div>;
  }

  return (
    <div
      ref={containerRef}
      className={`${styles.container} ${className}`}
      style={{
        "--stackflow-height": `${100 + Math.max(cards.length - 1, 0) * 78}vh`,
      } as React.CSSProperties}
    >
      <div className={styles.stage}>
        {cards.map((card, index) => (
          <FlowCard
            activeCard={activeCard}
            index={index}
            isLast={index === cards.length - 1}
            key={index}
          >
            {card}
          </FlowCard>
        ))}
      </div>
    </div>
  );
}
