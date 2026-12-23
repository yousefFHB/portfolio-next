"use client";

import { useEffect, useState } from "react";
import styles from "./Preloader.module.css";

interface PreloaderProps {
  progress: number;
  isLoaded: boolean;
}

const EXIT_DURATION_MS = 920;

export default function Preloader({ progress, isLoaded }: PreloaderProps) {
  const [unmounted, setUnmounted] = useState(false);
  const clamped = Math.min(100, Math.max(0, isLoaded ? 100 : progress));

  useEffect(() => {
    if (!isLoaded) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const delay = prefersReduced ? 280 : EXIT_DURATION_MS;

    const timer = window.setTimeout(() => {
      setUnmounted(true);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isLoaded]);

  if (unmounted) return null;

  return (
    <div
      className={styles.preloader}
      data-exiting={isLoaded}
      role="status"
      aria-live="polite"
      aria-label="در حال بارگذاری صفحه"
    >
      {/* Ambient depth & editorial framing */}
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.corners} aria-hidden="true">
        <span className={`${styles.corner} ${styles.cornerTL}`} />
        <span className={`${styles.corner} ${styles.cornerTR}`} />
        <span className={`${styles.corner} ${styles.cornerBL}`} />
        <span className={`${styles.corner} ${styles.cornerBR}`} />
      </div>

      {/* Quiet top metadata */}
      <div className={styles.topBar} aria-hidden="true">
        <span className={`${styles.metaItem} font-mono`}>
          <span className={styles.metaDot} />
          MASHHAD, IR
        </span>
        <span className={`${styles.metaItem} font-mono`}>
          PORTFOLIO &mdash; 2026
        </span>
      </div>

      {/* Center focal composition */}
      <div className={styles.content}>
        <svg
          className={styles.mark}
          viewBox="0 0 120 68"
          aria-hidden="true"
        >
          <path
            pathLength={1}
            className={`${styles.stroke} ${styles.bracketLeft}`}
            strokeWidth="3.2"
            d="M27 23 L14 35 L27 47"
          />
          <path
            pathLength={1}
            className={`${styles.stroke} ${styles.stem}`}
            strokeWidth="4.4"
            d="M47 56 L69 15 Q72 10 79 10"
          />
          <path
            pathLength={1}
            className={`${styles.stroke} ${styles.arm}`}
            strokeWidth="4.4"
            d="M45 14 L54.5 30"
          />
          <path
            pathLength={1}
            className={`${styles.stroke} ${styles.crossbar}`}
            strokeWidth="4"
            d="M63.5 25 L77 25"
          />
          <path
            pathLength={1}
            className={`${styles.stroke} ${styles.bracketRight}`}
            strokeWidth="3.2"
            d="M93 23 L106 35 L93 47"
          />
        </svg>

        <div className={styles.identity}>
          <div className={styles.nameMask}>
            <p className={`${styles.name} font-vazirmatn`}>یوسف فرح‌بخش</p>
          </div>
          <div className={styles.nameMask}>
            <p className={`${styles.role} font-mono`}>Full-Stack Developer</p>
          </div>
        </div>

        <div className={styles.progressWrap}>
          <div className={styles.track}>
            <div
              className={styles.fill}
              style={{ transform: `scaleX(${clamped / 100})` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom status + editorial counter */}
      <div className={styles.bottomBar} aria-hidden="true">
        <span className={`${styles.status} font-vazirmatn`}>
          {isLoaded ? "آماده" : "در حال بارگذاری"}
        </span>
        <span className={`${styles.bigCounter} font-mono`}>
          {String(clamped).padStart(2, "0")}
          <span className={styles.bigPercent}>%</span>
        </span>
      </div>

      <div className={styles.edgeLine} aria-hidden="true" />
    </div>
  );
}
