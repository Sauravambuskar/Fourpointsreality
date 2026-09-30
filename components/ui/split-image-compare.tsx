"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import styles from "./split-image-compare.module.css";

interface SplitImageCompareProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel?: string;
  afterLabel?: string;
  initial?: number;
  direction?: "horizontal" | "vertical";
}

function clamp(value: number) {
  return Math.max(0, Math.min(100, value));
}

export function SplitImageCompare({
  beforeImage,
  afterImage,
  beforeAlt,
  afterAlt,
  beforeLabel = "Before",
  afterLabel = "After",
  initial = 50,
  direction = "horizontal",
}: SplitImageCompareProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updatePosition = (clientX: number, clientY: number) => {
    const bounds = containerRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const ratio = direction === "horizontal"
      ? (clientX - bounds.left) / bounds.width
      : (clientY - bounds.top) / bounds.height;
    setPosition(clamp(ratio * 100));
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        requestAnimationFrame(() => setPosition(clamp(initial)));
        observer.disconnect();
      },
      { threshold: 0.3 },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [initial]);

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    updatePosition(event.clientX, event.clientY);
  };

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (dragging && event.isPrimary) updatePosition(event.clientX, event.clientY);
  };

  const stopDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setDragging(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const decreaseKey = direction === "horizontal" ? "ArrowLeft" : "ArrowUp";
    const increaseKey = direction === "horizontal" ? "ArrowRight" : "ArrowDown";
    if (event.key === decreaseKey) {
      event.preventDefault();
      setPosition((value) => clamp(value - 2));
    }
    if (event.key === increaseKey) {
      event.preventDefault();
      setPosition((value) => clamp(value + 2));
    }
    if (event.key === "Home") setPosition(0);
    if (event.key === "End") setPosition(100);
  };

  return (
    <div
      ref={containerRef}
      className={`${styles.compare} ${direction === "vertical" ? styles.topBottom : ""} ${dragging ? styles.dragging : ""}`}
      role="slider"
      tabIndex={0}
      aria-label={`Compare ${beforeLabel} and ${afterLabel}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      data-compare-direction={direction}
      onKeyDown={handleKeyDown}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={stopDrag}
      onPointerCancel={stopDrag}
    >
      <div className={styles.image}>
        <Image src={afterImage} alt={afterAlt} fill sizes="(max-width: 767px) 100vw, 92vw" draggable={false} />
      </div>

      <div
        className={styles.before}
        style={{
          clipPath: direction === "horizontal"
            ? `inset(0 ${100 - position}% 0 0)`
            : `inset(0 0 ${100 - position}% 0)`,
        }}
      >
        <Image src={beforeImage} alt={beforeAlt} fill sizes="(max-width: 767px) 100vw, 92vw" draggable={false} />
      </div>

      <span className={`${styles.label} ${styles.beforeLabel}`}>{beforeLabel}</span>
      <span className={`${styles.label} ${styles.afterLabel}`}>{afterLabel}</span>
      <span
        className={styles.divider}
        style={direction === "horizontal" ? { left: `${position}%` } : { top: `${position}%` }}
      />
      <span
        className={styles.handle}
        style={direction === "horizontal" ? { left: `${position}%` } : { top: `${position}%` }}
      >
        <span className={styles.handleDots} aria-hidden="true"><i /><i /><i /></span>
      </span>
    </div>
  );
}
