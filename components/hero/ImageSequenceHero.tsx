"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import Link from "next/link";
import Preloader from "./Preloader";
import styles from "./ImageSequenceHero.module.css";
import {
  FaArrowLeft,
  FaArrowUpRightFromSquare,
  FaGithub,
  FaLinkedinIn,
  FaTelegram,
} from "react-icons/fa6";

const FRAME_COUNT = 306;
const FRAME_PATH = "/frames/frame_";
const INITIAL_PRELOAD_COUNT = 20;
const MAX_CONCURRENT_LOADS = 6;

// Chapter metadata with discrete accents
interface ChapterMeta {
  id: string;
  num: string;
  label: string;
  enLabel: string;
  accent: string;
  range: [number, number];
}

const chapters: ChapterMeta[] = [
  {
    id: "hero",
    num: "01",
    label: "معرفی",
    enLabel: "INTRO",
    accent: "#55E6E6",
    range: [0, 16],
  },
  {
    id: "about",
    num: "02",
    label: "درباره من",
    enLabel: "ABOUT",
    accent: "#A78BFA",
    range: [17, 33],
  },
  {
    id: "experience",
    num: "03",
    label: "مهارت‌ها",
    enLabel: "EXPERTISE",
    accent: "#B7F34A",
    range: [34, 50],
  },
  {
    id: "projects",
    num: "04",
    label: "پروژه‌ها",
    enLabel: "SELECTED WORK",
    accent: "#FF8A4C",
    range: [51, 67],
  },
  {
    id: "process",
    num: "05",
    label: "رویکرد",
    enLabel: "APPROACH",
    accent: "#F472B6",
    range: [68, 82],
  },
  {
    id: "contact",
    num: "06",
    label: "ارتباط",
    enLabel: "CONTACT",
    accent: "#F5C451",
    range: [83, 100],
  },
];

// Tech stack for Chapter 3
const techStack = [
  { name: "React", primary: true },
  { name: "Next.js", primary: true },
  { name: "TypeScript", primary: true },
  { name: "GSAP", primary: true },
  { name: "Node.js", primary: false },
  { name: "MongoDB", primary: false },
  { name: "Three.js", primary: false },
  { name: "Tailwind CSS", primary: false },
];

function getFrameSrc(index: number): string {
  const padded = String(index).padStart(4, "0");
  return `${FRAME_PATH}${padded}.webp`;
}

export default function ImageSequenceHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const canvasSizeRef = useRef({ width: 0, height: 0, dpr: 1 });
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const decodingRef = useRef<HTMLImageElement | null>(null);
  const lastDrawnRef = useRef<HTMLImageElement | null>(null);
  const activeChapterRef = useRef(0);

  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);

  // Sync canvas backing size only on mount/resize (never per scroll tick)
  const updateCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));

    canvasSizeRef.current = { width, height, dpr };

    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);
    const resized = canvas.width !== targetW || canvas.height !== targetH;
    if (resized) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    if (!ctxRef.current) {
      ctxRef.current = canvas.getContext("2d", { alpha: false });
    }
    return resized;
  }, []);

  // Find the requested frame or the nearest already-loaded fallback frame
  const getReadyImage = useCallback((frameIndex: number): HTMLImageElement | null => {
    const images = imagesRef.current;
    const direct = images[frameIndex];
    if (direct && direct.complete && direct.naturalWidth > 0) return direct;

    for (let offset = 1; offset < FRAME_COUNT; offset++) {
      const prev = frameIndex - offset;
      if (prev >= 0) {
        const img = images[prev];
        if (img && img.complete && img.naturalWidth > 0) return img;
      }
      const next = frameIndex + offset;
      if (next < FRAME_COUNT) {
        const img = images[next];
        if (img && img.complete && img.naturalWidth > 0) return img;
      }
    }
    return null;
  }, []);

  // Cover the viewport with the most recently decoded frame.
  const drawFrame = useCallback((image: HTMLImageElement) => {
    const ctx = ctxRef.current;
    const { width, height, dpr } = canvasSizeRef.current;
    if (!ctx || !width || !height) return;

    const fit = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const drawWidth = image.naturalWidth * fit;
    const drawHeight = image.naturalHeight * fit;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.drawImage(image, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);
    lastDrawnRef.current = image;
  }, []);

  const scheduleDraw = useCallback(function queueDraw() {
    if (rafRef.current !== null || decodingRef.current) return;

    rafRef.current = window.requestAnimationFrame(async () => {
      rafRef.current = null;
      const image = getReadyImage(currentFrameRef.current);
      if (!image || image === lastDrawnRef.current) return;

      // Keep at most one decode in flight while the scroll target changes.
      decodingRef.current = image;
      try {
        await image.decode();
        if (decodingRef.current === image) drawFrame(image);
      } catch {
        // Keep the previous frame visible if decoding fails.
      } finally {
        if (decodingRef.current === image) {
          decodingRef.current = null;
          if (getReadyImage(currentFrameRef.current) !== image) queueDraw();
        }
      }
    });
  }, [drawFrame, getReadyImage]);

  // Show the sequence as soon as a frame is available, then stream the rest
  // with bounded concurrency.
  useEffect(() => {
    let cancelled = false;
    let initialLoaded = 0;
    let lastReportedPct = 0;
    let readyTriggered = false;

    const images: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
    imagesRef.current = images;

    // Build prioritized load order:
    // 1. First batch (smooth initial reveal & intro)
    // 2. Stride-4 keyframes (smooth coarse scrubbing anywhere)
    // 3. Remaining in-between frames
    const queue: number[] = [];
    const seen = new Set<number>();
    const enqueue = (idx: number) => {
      if (!seen.has(idx)) {
        seen.add(idx);
        queue.push(idx);
      }
    };

    for (let i = 0; i < INITIAL_PRELOAD_COUNT; i++) enqueue(i);
    for (let i = INITIAL_PRELOAD_COUNT; i < FRAME_COUNT; i += 4) enqueue(i);
    for (let i = INITIAL_PRELOAD_COUNT; i < FRAME_COUNT; i++) enqueue(i);

    let cursor = 0;
    let inFlight = 0;

    const pump = () => {
      while (!cancelled && inFlight < MAX_CONCURRENT_LOADS && cursor < queue.length) {
        const frameIdx = queue[cursor++];
        inFlight++;

        const img = new window.Image();
        img.decoding = "async";

        const finish = () => {
          if (cancelled) return;
          img.onload = null;
          img.onerror = null;
          inFlight--;

          if (!readyTriggered && frameIdx < INITIAL_PRELOAD_COUNT) {
            initialLoaded++;
            if (img.naturalWidth > 0 || initialLoaded === INITIAL_PRELOAD_COUNT) {
              readyTriggered = true;
              setLoadProgress(100);
              setIsLoaded(true);
            } else {
              const pct = Math.round((initialLoaded / INITIAL_PRELOAD_COUNT) * 100);
              if (pct !== lastReportedPct) {
                lastReportedPct = pct;
                setLoadProgress(pct);
              }
            }
          }

          if (img.naturalWidth > 0) scheduleDraw();

          pump();
        };

        img.onload = finish;
        img.onerror = finish;
        img.src = getFrameSrc(frameIdx + 1);
        images[frameIdx] = img;
      }
    };

    pump();

    return () => {
      cancelled = true;
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      for (const img of images) {
        if (img) {
          img.onload = null;
          img.onerror = null;
        }
      }
      decodingRef.current = null;
      lastDrawnRef.current = null;
      imagesRef.current = [];
    };
  }, [scheduleDraw]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let scrollFrame: number | null = null;
    let handoff: gsap.core.Timeline | undefined;
    const clampProgress = gsap.utils.clamp(0, 1);

    const syncScroll = () => {
      scrollFrame = null;
      const { top, height } = container.getBoundingClientRect();
      const stageHeight = canvasSizeRef.current.height;
      const releasePoint = height - stageHeight;
      const handoffStart = releasePoint - stageHeight * 0.16;
      const progress = clampProgress(-top / Math.max(1, handoffStart));
      const percent = Math.round(progress * 100);
      const chapterIndex = chapters.findIndex(
        ({ range }) => percent >= range[0] && percent <= range[1]
      );

      if (chapterIndex !== activeChapterRef.current) {
        activeChapterRef.current = chapterIndex;
        setActiveChapter(chapterIndex);
      }

      const nextFrame = Math.floor(progress * (FRAME_COUNT - 1));
      if (nextFrame !== currentFrameRef.current) {
        currentFrameRef.current = nextFrame;
        scheduleDraw();
      }

      // Let the final frame settle into navy as the sticky viewport releases.
      handoff?.progress(clampProgress((-top - handoffStart) / Math.max(1, stageHeight * 0.5)));
    };

    const requestScrollSync = () => {
      if (scrollFrame === null) scrollFrame = window.requestAnimationFrame(syncScroll);
    };

    const motion = gsap.matchMedia(container);
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      handoff = gsap.timeline({ paused: true })
        .to("[data-sequence-veil]", { opacity: 1, duration: 1, ease: "sine.inOut" })
        .to("[data-sequence-signoff]", { opacity: 0, y: -10, duration: 0.55, ease: "power1.in" }, 0.08);
      requestScrollSync();

      return () => { handoff = undefined; };
    });

    const resizeObserver = new ResizeObserver(() => {
      if (updateCanvasSize() && lastDrawnRef.current) {
        drawFrame(lastDrawnRef.current);
      }
      scheduleDraw();
      requestScrollSync();
    });
    resizeObserver.observe(canvas);
    resizeObserver.observe(container);
    window.addEventListener("scroll", requestScrollSync, { passive: true });

    updateCanvasSize();
    requestScrollSync();

    return () => {
      window.removeEventListener("scroll", requestScrollSync);
      resizeObserver.disconnect();
      motion.revert();
      if (scrollFrame !== null) window.cancelAnimationFrame(scrollFrame);
    };
  }, [drawFrame, scheduleDraw, updateCanvasSize]);

  const chapterProps = (index: number) => {
    const visible = isLoaded && activeChapter === index;
    return {
      className: styles.chapter,
      "data-active": visible,
      "aria-hidden": !visible,
      inert: !visible,
    };
  };

  return (
    <>
      <Preloader progress={loadProgress} isLoaded={isLoaded} />

      <div ref={containerRef} className={styles.sequence}>
        <div className={styles.stage}>
          <div className={styles.frame} aria-hidden="true">
            <canvas
              ref={canvasRef}
              className={styles.canvas}
              data-loaded={isLoaded}
            />
          </div>

          <div className={styles.contrast} aria-hidden="true" />
          <div className={styles.handoffVeil} data-sequence-veil aria-hidden="true" />

          <div className={`${styles.rail} pointer-events-none absolute left-2 top-1/2 z-40 -translate-y-1/2 flex-col gap-3.5`}>
            {chapters.map((ch, index) => {
              const isActive = activeChapter === index;
              return (
                <div key={ch.id} className="flex items-center gap-3">
                  <span
                    className="font-mono text-[9px] tracking-wider transition-colors duration-500"
                    style={{
                      color: isActive ? ch.accent : "#5E606B",
                      fontWeight: isActive ? "700" : "400",
                    }}
                  >
                    {ch.num}
                  </span>
                  <div
                    className="h-px transition-all duration-500"
                    style={{
                      width: isActive ? "32px" : "12px",
                      backgroundColor: isActive ? ch.accent : "rgba(255, 255, 255, 0.12)",
                    }}
                  />
                </div>
              );
            })}
          </div>

          {/* ═══════════════════════════════════════════════════════════ */}
          {/* ─── CHAPTER 01: INTRO (0% - 16%) ───────────────────────── */}
          {/* ═══════════════════════════════════════════════════════════ */}
          <div {...chapterProps(0)} dir="rtl">
            {/* RIGHT COLUMN: Desktop Identity */}
            <div className={styles.right}>
              <div className="max-w-[380px]">
                <span className="font-mono text-[11px] tracking-[0.35em] text-[#55E6E6]">
                  FULL-STACK DEVELOPER
                </span>

                <h1 className="mt-5 font-rezvan text-[clamp(2rem,22cqi,4.5rem)] font-black leading-[0.9] text-[#F5F5F2]">
                  یوسف
                  <br />
                  فرح‌بخش
                </h1>

                <div className="mt-6 h-px w-16 bg-[#55E6E6]" />

                <p className="mt-5 max-w-[320px] font-vazirmatn text-sm leading-7 text-[#A6A7B0]">
                  ساخت تجربه‌های دیجیتال سریع، دقیق و متمایز با تمرکز بر رابط کاربری و عملکرد.
                </p>

                <div className="mt-7 flex items-center gap-6 font-vazirmatn">
                  <Link
                    href="/project"
                    className="inline-flex items-center gap-2.5 text-sm font-medium text-[#F5F5F2] transition-colors hover:text-[#55E6E6]"
                  >
                    <span>مشاهده پروژه‌ها</span>
                    <FaArrowLeft className="text-xs text-[#55E6E6]" />
                  </Link>
                </div>
              </div>
            </div>

            {/* LEFT COLUMN: Metadata */}
            <div className={styles.left}>
              <div className="border-r border-white/10 pr-5">
                <span className="font-mono text-[10px] tracking-[0.3em] text-[#5E606B]">
                  01 / 06
                </span>
                <h2 className="mt-3 font-vazirmatn text-sm font-semibold text-[#F5F5F2]">
                  معرفی
                </h2>
                <p className="mt-2 max-w-[200px] font-vazirmatn text-xs leading-6 text-[#A6A7B0]">
                  یک تجربه تعاملی مبتنی بر اسکرول برای آشنایی با هویت، مهارت‌ها و نمونه کارهای من.
                </p>
                <div className="mt-5 flex items-center gap-2 font-mono text-[10px] text-[#55E6E6]">
                  <span className="h-1 w-1 bg-[#55E6E6]" />
                  <span>AVAILABLE FOR WORK</span>
                </div>
              </div>
            </div>

            {/* MOBILE DEDICATED LAYOUT */}
            <div className={styles.compact}>
              <div className="flex items-center justify-between font-mono text-[10px] text-[#5E606B] pb-2">
                <span className="text-[#55E6E6] tracking-[0.25em]">01 / INTRO</span>
                <span>01 / 06</span>
              </div>
              <div className="h-px w-full bg-white/10" />
              <div className="mt-4">
                <span className="font-mono text-[9px] tracking-[0.3em] text-[#55E6E6]">
                  FULL-STACK DEVELOPER
                </span>
                <h1 className="mt-1 font-rezvan text-[clamp(1.875rem,8vw,2.375rem)] font-black text-[#F5F5F2]">
                  یوسف فرح‌بخش
                </h1>
                <p className="mt-2 font-vazirmatn text-xs leading-6 text-[#A6A7B0]">
                  ساخت تجربه‌های دیجیتال سریع، دقیق و متمایز با تمرکز بر رابط کاربری و عملکرد.
                </p>
                <div className="mt-4 flex items-center gap-4 font-vazirmatn text-xs">
                  <Link href="/project" className="text-[#55E6E6] font-medium">
                    مشاهده پروژه‌ها ←
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* ═══════════════════════════════════════════════════════════ */}
          {/* ─── CHAPTER 02: ABOUT (17% - 33%) ──────────────────────── */}
          {/* ═══════════════════════════════════════════════════════════ */}
          <div {...chapterProps(1)} dir="rtl">
            {/* RIGHT COLUMN: Desktop About Content */}
            <div className={`${styles.right} max-w-[400px]`}>
              <span className="font-mono text-[11px] tracking-[0.35em] text-[#A78BFA]">
                02 / ABOUT
              </span>

              <h2 className="mt-4 font-vazirmatn text-3xl font-bold leading-[1.3] text-[#F5F5F2] sm:text-4xl">
                درباره من
              </h2>

              <div className="mt-5 h-px w-16 bg-[#A78BFA]" />

              <p className="mt-5 font-vazirmatn text-sm leading-7 text-[#A6A7B0]">
                خلق تجربه‌های وب که در ذهن می‌مانند. ترکیب دیزاین، مهندسی نرم‌افزار و موشن هدفمند برای ساخت محصولاتی سریع و ماندگار.
              </p>

              <div className="mt-5 space-y-2 font-vazirmatn text-xs text-[#5E606B]">
                <p>— معماری مدرن بر پایه Next.js App Router</p>
                <p>— پیاده‌سازی انیمیشن‌های دقیق با GSAP & Lenis</p>
                <p>— مهندسی کدهای بهینه با تایپ‌سیفتی کامل در TypeScript</p>
              </div>
            </div>

            {/* LEFT COLUMN: Large Numerical Facts (NO CARDS) */}
            <div className={styles.left}>
              <div className="border-r border-white/10 pr-6 space-y-6">
                <div>
                  <div className="font-mono text-4xl font-light text-[#F5F5F2]">
                    06+
                  </div>
                  <p className="mt-1 font-mono text-[10px] tracking-widest text-[#5E606B]">
                    PROJECTS COMPLETED
                  </p>
                </div>

                <div>
                  <div className="font-mono text-4xl font-light text-[#A78BFA]">
                    100%
                  </div>
                  <p className="mt-1 font-mono text-[10px] tracking-widest text-[#5E606B]">
                    RESPONSIVE & CRAFTED
                  </p>
                </div>

                <div>
                  <div className="font-mono text-4xl font-light text-[#F5F5F2]">
                    03+
                  </div>
                  <p className="mt-1 font-mono text-[10px] tracking-widest text-[#5E606B]">
                    YEARS LEARNING & DEV
                  </p>
                </div>
              </div>
            </div>

            {/* MOBILE DEDICATED LAYOUT */}
            <div className={styles.compact}>
              <div className="flex items-center justify-between font-mono text-[10px] text-[#5E606B] pb-2">
                <span className="text-[#A78BFA] tracking-[0.25em]">02 / ABOUT</span>
                <span>02 / 06</span>
              </div>
              <div className="h-px w-full bg-white/10" />
              <div className="mt-4">
                <h2 className="font-vazirmatn text-3xl font-bold text-[#F5F5F2]">
                  درباره من
                </h2>
                <p className="mt-2 font-vazirmatn text-xs leading-6 text-[#A6A7B0]">
                  ترکیب دیزاین، مهندسی نرم‌افزار و موشن برای ساخت محصولاتی سریع، دلنشین و ماندگار.
                </p>
                <div className="mt-4 flex items-center gap-6 font-mono text-xs text-[#F5F5F2]">
                  <div>
                    <span className="text-xl font-light">06+</span>
                    <span className="block text-[9px] text-[#5E606B]">PROJECTS</span>
                  </div>
                  <div>
                    <span className="text-xl font-light text-[#A78BFA]">100%</span>
                    <span className="block text-[9px] text-[#5E606B]">RESPONSIVE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ═══════════════════════════════════════════════════════════ */}
          {/* ─── CHAPTER 03: EXPERTISE (34% - 50%) ───────────────────── */}
          {/* ═══════════════════════════════════════════════════════════ */}
          <div {...chapterProps(2)} dir="rtl">
            {/* RIGHT COLUMN: Desktop 2-Column Editorial Tech List */}
            <div className={`${styles.right} max-w-[440px]`}>
              <span className="font-mono text-[11px] tracking-[0.35em] text-[#B7F34A]">
                03 / EXPERTISE
              </span>

              <h2 className="mt-4 font-vazirmatn text-3xl font-bold text-[#F5F5F2] sm:text-4xl">
                ابزارهایی برای
                <br />
                ساخت بهتر.
              </h2>

              <div className="mt-8 grid grid-cols-2 gap-x-2 gap-y-2 xl:gap-x-5">
                {techStack.map((tech, index) => (
                  <div
                    key={tech.name}
                    className="group flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 border-b border-white/10 py-2.5 transition-colors"
                  >
                    <span className="font-mono text-[9px] text-[#5E606B]">
                      0{index + 1}
                    </span>
                    <span
                      className={`font-mono text-xs transition-colors ${
                        tech.primary
                          ? "text-[#F5F5F2] group-hover:text-[#B7F34A]"
                          : "text-[#A6A7B0] group-hover:text-[#F5F5F2]"
                      }`}
                    >
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* LEFT COLUMN: Disciplinary Structure */}
            <div className={styles.left}>
              <div className="border-r border-white/10 pr-6 space-y-6">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.25em] text-[#B7F34A]">
                    01 / FRONTEND
                  </span>
                  <p className="mt-1 font-vazirmatn text-xs leading-6 text-[#A6A7B0]">
                    React 19, Next.js App Router, TypeScript, Tailwind CSS
                  </p>
                </div>

                <div>
                  <span className="font-mono text-[10px] tracking-[0.25em] text-[#5E606B]">
                    02 / BACKEND & APIs
                  </span>
                  <p className="mt-1 font-vazirmatn text-xs leading-6 text-[#A6A7B0]">
                    Node.js, Express, MongoDB, REST Architecture
                  </p>
                </div>

                <div>
                  <span className="font-mono text-[10px] tracking-[0.25em] text-[#5E606B]">
                    03 / KINETIC MOTION
                  </span>
                  <p className="mt-1 font-vazirmatn text-xs leading-6 text-[#A6A7B0]">
                    GSAP, ScrollTrigger, Lenis Smooth Scroll, Three.js
                  </p>
                </div>
              </div>
            </div>

            {/* MOBILE DEDICATED LAYOUT */}
            <div className={styles.compact}>
              <div className="flex items-center justify-between font-mono text-[10px] text-[#5E606B] pb-2">
                <span className="text-[#B7F34A] tracking-[0.25em]">03 / EXPERTISE</span>
                <span>03 / 06</span>
              </div>
              <div className="h-px w-full bg-white/10" />
              <div className="mt-4">
                <h2 className="font-vazirmatn text-3xl font-bold text-[#F5F5F2]">
                  استک تکنولوژی
                </h2>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-[#A6A7B0]">
                  <span className="text-[#B7F34A]">React</span>
                  <span className="text-[#B7F34A]">Next.js</span>
                  <span className="text-[#B7F34A]">TypeScript</span>
                  <span className="text-[#B7F34A]">GSAP</span>
                  <span>Node.js</span>
                  <span>MongoDB</span>
                  <span>Tailwind</span>
                </div>
              </div>
            </div>
          </div>

          {/* ═══════════════════════════════════════════════════════════ */}
          {/* ─── CHAPTER 04: SELECTED WORK (51% - 67%) ───────────────── */}
          {/* ═══════════════════════════════════════════════════════════ */}
          <div {...chapterProps(3)} dir="rtl">
            {/* RIGHT COLUMN: Project 01 */}
            <div className={`${styles.right} max-w-[390px]`}>
              <span className="font-mono text-[11px] tracking-[0.35em] text-[#FF8A4C]">
                04 / SELECTED WORK
              </span>

              <div className="mt-5 border-t border-white/10 pt-5">
                <span className="font-mono text-3xl font-light text-[#5E606B]">01</span>
                <h3 className="mt-1 font-vazirmatn text-2xl font-bold text-[#F5F5F2]">
                  فروشگاه فول‌استک
                </h3>
                <p className="font-mono text-[11px] tracking-wider text-[#FF8A4C] mt-1">
                  React / Node.js / MongoDB / Express
                </p>
                <p className="mt-3 font-vazirmatn text-xs leading-6 text-[#A6A7B0]">
                  پلتفرم کامل فروشگاهی با پنل مدیریت کالاها، سبد خرید، سفارش‌ها، احراز هویت و سئو پیشرفته.
                </p>

                <div className="mt-5 flex items-center gap-5 font-vazirmatn text-xs">
                  <Link
                    href="/project"
                    className="inline-flex items-center gap-1.5 font-medium text-[#F5F5F2] hover:text-[#FF8A4C] transition"
                  >
                    <span>مشاهده پروژه</span>
                    <FaArrowLeft className="text-[10px] text-[#FF8A4C]" />
                  </Link>
                  <a
                    href="https://github.com/yousefFHB/fullstack-e-commerce-app"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#5E606B] hover:text-[#F5F5F2] transition"
                  >
                    <FaGithub />
                    <span>سورس‌کد</span>
                  </a>
                </div>
              </div>
            </div>

            {/* LEFT COLUMN: Project 02 */}
            <div className={`${styles.left} max-w-[360px]`}>
              <div className="border-r border-white/10 pr-6">
                <span className="font-mono text-3xl font-light text-[#5E606B]">02</span>
                <h3 className="mt-1 font-vazirmatn text-xl font-bold text-[#F5F5F2]">
                  پیام‌رسان
                </h3>
                <p className="font-mono text-[11px] tracking-wider text-[#FF8A4C] mt-1">
                  Socket.IO / React / Redux / Docker
                </p>
                <p className="mt-3 font-vazirmatn text-xs leading-6 text-[#A6A7B0]">
                  چت سریع با احراز هویت OTP، پیش‌نمایش مدیا، حذف دوطرفه پیام‌ها و تم‌های متنوع.
                </p>

                <div className="mt-6 pt-5 border-t border-white/10">
                  <Link
                    href="/project"
                    className="inline-flex items-center gap-2 font-vazirmatn text-xs font-semibold text-[#FF8A4C] hover:text-[#F5F5F2] transition"
                  >
                    <span>مشاهده پروژه‌ها</span>
                    <FaArrowLeft className="text-[10px]" />
                  </Link>
                </div>
              </div>
            </div>

            {/* MOBILE DEDICATED LAYOUT */}
            <div className={styles.compact}>
              <div className="flex items-center justify-between font-mono text-[10px] text-[#5E606B] pb-2">
                <span className="text-[#FF8A4C] tracking-[0.25em]">04 / WORK</span>
                <span>04 / 06</span>
              </div>
              <div className="h-px w-full bg-white/10" />
              <div className="mt-4">
                <span className="font-mono text-xs text-[#FF8A4C]">01</span>
                <h3 className="font-vazirmatn text-2xl font-bold text-[#F5F5F2]">
                  فروشگاه فول‌استک
                </h3>
                <p className="font-mono text-[10px] text-[#5E606B]">React / Node.js / MongoDB</p>
                <p className="mt-2 font-vazirmatn text-xs leading-6 text-[#A6A7B0]">
                  پلتفرم فروشگاهی مقیاس‌پذیر با پنل مدیریت، سبد خرید و احراز هویت.
                </p>
                <div className="mt-3">
                  <Link href="/project" className="text-[#FF8A4C] font-vazirmatn text-xs font-medium">
                    مشاهده پروژه‌ها ←
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* ═══════════════════════════════════════════════════════════ */}
          {/* ─── CHAPTER 05: APPROACH (68% - 82%) ────────────────────── */}
          {/* ═══════════════════════════════════════════════════════════ */}
          <div {...chapterProps(4)} dir="rtl">
            {/* RIGHT COLUMN: Steps 01 & 02 */}
            <div className={`${styles.right} max-w-[400px]`}>
              <span className="font-mono text-[11px] tracking-[0.35em] text-[#F472B6]">
                05 / APPROACH
              </span>

              <h2 className="mt-4 font-vazirmatn text-3xl font-bold text-[#F5F5F2] sm:text-4xl">
                رویکرد من در ساخت.
              </h2>

              <div className="mt-6 space-y-5 border-t border-white/10 pt-5">
                <div>
                  <span className="font-mono text-[10px] text-[#F472B6]">01 / DISCOVER</span>
                  <h3 className="font-vazirmatn text-sm font-bold text-[#F5F5F2] mt-1">
                    شناخت و برنامه‌ریزی
                  </h3>
                  <p className="font-vazirmatn text-xs leading-6 text-[#A6A7B0] mt-1">
                    درک دقیق هدف پروژه و نیازهای کاربر تا دیزاین بر پایه مسئله واقعی شکل گیرد.
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <span className="font-mono text-[10px] text-[#F472B6]">02 / DESIGN</span>
                  <h3 className="font-vazirmatn text-sm font-bold text-[#F5F5F2] mt-1">
                    طراحی ساختار و رابط
                  </h3>
                  <p className="font-vazirmatn text-xs leading-6 text-[#A6A7B0] mt-1">
                    چیدمان مینیمال، سیستم رنگی منضبط و تایپوگرافی خوانا.
                  </p>
                </div>
              </div>
            </div>

            {/* LEFT COLUMN: Steps 03 & 04 */}
            <div className={`${styles.left} max-w-[360px]`}>
              <div className="border-r border-white/10 pr-6 space-y-5">
                <div>
                  <span className="font-mono text-[10px] text-[#F472B6]">03 / BUILD</span>
                  <h3 className="font-vazirmatn text-sm font-bold text-[#F5F5F2] mt-1">
                    توسعه ماژولار
                  </h3>
                  <p className="font-vazirmatn text-xs leading-6 text-[#A6A7B0] mt-1">
                    کدنویسی تمیز با TypeScript و کامپوننت‌های قابل نگهداری در ری‌اکت.
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <span className="font-mono text-[10px] text-[#F472B6]">04 / REFINE</span>
                  <h3 className="font-vazirmatn text-sm font-bold text-[#F5F5F2] mt-1">
                    بهینه‌سازی و موشن
                  </h3>
                  <p className="font-vazirmatn text-xs leading-6 text-[#A6A7B0] mt-1">
                    تزریق حرکت‌های نرم GSAP، تست پرفورمنس و تحویل بی‌نقص.
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 font-mono text-[10px] text-[#5E606B]">
                  «کد تمیز، حرکت هدفمند، تجربه ماندگار.»
                </div>
              </div>
            </div>

            {/* MOBILE DEDICATED LAYOUT */}
            <div className={styles.compact}>
              <div className="flex items-center justify-between font-mono text-[10px] text-[#5E606B] pb-2">
                <span className="text-[#F472B6] tracking-[0.25em]">05 / APPROACH</span>
                <span>05 / 06</span>
              </div>
              <div className="h-px w-full bg-white/10" />
              <div className="mt-4">
                <h2 className="font-vazirmatn text-3xl font-bold text-[#F5F5F2]">
                  رویکرد توسعه
                </h2>
                <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[11px] text-[#A6A7B0]">
                  <div><span className="text-[#F472B6]">01</span> DISCOVER</div>
                  <div><span className="text-[#F472B6]">02</span> DESIGN</div>
                  <div><span className="text-[#F472B6]">03</span> BUILD</div>
                  <div><span className="text-[#F472B6]">04</span> REFINE</div>
                </div>
              </div>
            </div>
          </div>

          {/* ═══════════════════════════════════════════════════════════ */}
          {/* ─── CHAPTER 06: CONTACT (83% - 100%) ────────────────────── */}
          {/* ═══════════════════════════════════════════════════════════ */}
          <div {...chapterProps(5)} data-sequence-signoff dir="rtl">
            {/* RIGHT COLUMN: Main Call */}
            <div className={`${styles.right} max-w-[420px]`}>
              <span className="font-mono text-[11px] tracking-[0.35em] text-[#F5C451]">
                06 / CONTACT
              </span>

              <h2 className="mt-4 text-[clamp(1.25rem,13cqi,3.75rem)] font-black leading-[0.95] text-[#F5F5F2]">
                LET&apos;S BUILD
                <br />
                SOMETHING.
              </h2>

              <p className="mt-4 font-vazirmatn text-sm leading-7 text-[#A6A7B0]">
                آماده همکاری در پروژه‌های جذاب و چالش‌برانگیز. برای شروع گفتگو پیام دهید.
              </p>

              <div className="mt-6 flex flex-col gap-2.5 font-mono text-xs">
                <a
                  href="mailto:youseffhbcc@gmail.com"
                  className="inline-flex items-center gap-3 text-[#F5F5F2] transition hover:text-[#F5C451]"
                >
                  <span className="text-[#5E606B]">EMAIL:</span>
                  <span>youseffhbcc@gmail.com</span>
                  <FaArrowUpRightFromSquare className="text-[10px] text-[#F5C451]" />
                </a>

                <a
                  href="https://t.me/Yousef_fhb"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 text-[#F5F5F2] transition hover:text-[#F5C451]"
                >
                  <span className="text-[#5E606B]">TELEGRAM:</span>
                  <span>@Yousef_fhb</span>
                  <FaArrowUpRightFromSquare className="text-[10px] text-[#F5C451]" />
                </a>
              </div>
            </div>

            {/* LEFT COLUMN: Networks & Restrained Sign-off */}
            <div className={`${styles.left} max-w-[320px]`}>
              <div className="border-r border-white/10 pr-6 space-y-6">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.25em] text-[#5E606B]">
                    NETWORKS
                  </span>
                  <div className="mt-3 flex items-center gap-4 text-base text-[#A6A7B0]">
                    <a
                      href="https://github.com/yousefFHB"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                      className="hover:text-[#F5C451] transition"
                    >
                      <FaGithub className="text-lg" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/yousef-farahbakhsh"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                      className="hover:text-[#F5C451] transition"
                    >
                      <FaLinkedinIn className="text-lg" />
                    </a>
                    <a
                      href="https://t.me/Yousef_fhb"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Telegram"
                      className="hover:text-[#F5C451] transition"
                    >
                      <FaTelegram className="text-lg" />
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 font-mono text-[10px] text-[#5E606B]">
                  <p>© 2026 YOUSEF FARAHBAKHSH</p>
                  <p className="mt-1">DESIGNED WITH RESTRAINT</p>
                </div>
              </div>
            </div>

            {/* MOBILE DEDICATED LAYOUT */}
            <div className={styles.compact}>
              <div className="flex items-center justify-between font-mono text-[10px] text-[#5E606B] pb-2">
                <span className="text-[#F5C451] tracking-[0.25em]">06 / CONTACT</span>
                <span>06 / 06</span>
              </div>
              <div className="h-px w-full bg-white/10" />
              <div className="mt-4">
                <h2 className="font-rezvan text-[clamp(1.5rem,6vw,1.875rem)] font-black text-[#F5F5F2]">
                  LET&apos;S BUILD SOMETHING.
                </h2>
                <p className="mt-2 font-vazirmatn text-xs leading-6 text-[#A6A7B0]">
                  آماده همکاری در پروژه‌های خاص و چالش‌برانگیز.
                </p>
                <div className="mt-3 flex flex-wrap gap-3 font-mono text-xs">
                  <a href="mailto:youseffhbcc@gmail.com" className="text-[#F5C451]">
                    EMAIL →
                  </a>
                  <a href="https://t.me/Yousef_fhb" target="_blank" rel="noreferrer" className="text-[#F5F5F2]">
                    TELEGRAM →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
