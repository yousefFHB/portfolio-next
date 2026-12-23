"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import {
  FaArrowLeft,
  FaArrowUpRightFromSquare,
  FaGithub,
  FaLinkedinIn,
  FaTelegram,
} from "react-icons/fa6";

gsap.registerPlugin(ScrollTrigger);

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
  const activeChapterRef = useRef(0);
  const rafRef = useRef<number | null>(null);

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
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    if (!ctxRef.current) {
      ctxRef.current = canvas.getContext("2d", { alpha: false });
    }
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

  // Draw frame to canvas maintaining cover mode aspect ratio
  const drawFrame = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      let ctx = ctxRef.current;
      if (!ctx) {
        ctx = canvas.getContext("2d", { alpha: false });
        ctxRef.current = ctx;
      }
      if (!ctx) return;

      const img = getReadyImage(frameIndex);
      if (!img) return;

      const { width, height } = canvasSizeRef.current;
      if (width === 0 || height === 0) {
        updateCanvasSize();
      }
      const drawW = canvasSizeRef.current.width;
      const drawH = canvasSizeRef.current.height;
      const scale = canvasSizeRef.current.dpr;

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = drawW / drawH;

      let drawWidth: number;
      let drawHeight: number;
      let offsetX: number;
      let offsetY: number;

      if (imgRatio > canvasRatio) {
        drawHeight = drawH;
        drawWidth = drawH * imgRatio;
        offsetX = (drawW - drawWidth) / 2;
        offsetY = 0;
      } else {
        drawWidth = drawW;
        drawHeight = drawW / imgRatio;
        offsetX = 0;
        offsetY = (drawH - drawHeight) / 2;
      }

      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    },
    [getReadyImage, updateCanvasSize]
  );

  // Schedule canvas redraw on the next animation frame
  const scheduleDraw = useCallback(
    (frameIndex: number) => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        drawFrame(frameIndex);
      });
    },
    [drawFrame]
  );

  // Progressively preload frames: unlock after the first batch, then stream
  // keyframes followed by remaining frames with bounded concurrency.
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

          if (frameIdx < INITIAL_PRELOAD_COUNT) {
            initialLoaded++;
            if (!readyTriggered) {
              const pct = Math.round((initialLoaded / INITIAL_PRELOAD_COUNT) * 100);
              if (pct !== lastReportedPct) {
                lastReportedPct = pct;
                setLoadProgress(pct);
              }
              if (initialLoaded >= INITIAL_PRELOAD_COUNT) {
                readyTriggered = true;
                setIsLoaded(true);
              }
            }
          } else if (frameIdx === currentFrameRef.current) {
            scheduleDraw(frameIdx);
          }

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
      imagesRef.current = [];
    };
  }, [scheduleDraw]);

  // Orchestrate GSAP Editorial Transitions
  useEffect(() => {
    if (!isLoaded || !containerRef.current || !canvasRef.current) return;

    updateCanvasSize();
    drawFrame(currentFrameRef.current);

    const ctx = gsap.context(() => {
      // ─── MASTER CANVAS FRAME CONTROLLER ───
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        onUpdate: (self) => {
          const currentPct = Math.round(self.progress * 100);

          const chapterIdx = chapters.findIndex(
            (ch) => currentPct >= ch.range[0] && currentPct <= ch.range[1]
          );
          if (chapterIdx !== -1 && chapterIdx !== activeChapterRef.current) {
            activeChapterRef.current = chapterIdx;
            setActiveChapter(chapterIdx);
          }

          const targetFrame = Math.min(
            FRAME_COUNT - 1,
            Math.max(0, Math.floor(self.progress * (FRAME_COUNT - 1)))
          );
          if (targetFrame !== currentFrameRef.current) {
            currentFrameRef.current = targetFrame;
            scheduleDraw(targetFrame);
          }
        },
      });

      // ──────────────────────────────────────────────
      // CHAPTER 01: INTRO (0% - 16%)
      // ──────────────────────────────────────────────
      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "16% top",
          scrub: 1,
        },
      });

      heroTl
        .to(".ch-hero-right", { y: -20, x: -10, duration: 0.6, ease: "none" })
        .to(".ch-hero-left", { y: -20, x: 10, duration: 0.6, ease: "none" }, "<")
        .to(".ch-hero-mobile", { y: -20, duration: 0.6, ease: "none" }, "<")
        .to(".chapter-hero-group", {
          opacity: 0,
          y: -40,
          duration: 0.4,
          ease: "power2.inOut",
        });

      // ──────────────────────────────────────────────
      // CHAPTER 02: ABOUT (17% - 33%)
      // ──────────────────────────────────────────────
      const aboutTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "16% top",
          end: "33% top",
          scrub: 1,
        },
      });

      aboutTl
        .fromTo(
          ".chapter-about-group",
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
        )
        .fromTo(
          ".ch-about-right",
          { x: 30 },
          { x: 0, duration: 0.35, ease: "power2.out" },
          "<"
        )
        .fromTo(
          ".ch-about-left",
          { x: -30 },
          { x: 0, duration: 0.35, ease: "power2.out" },
          "<"
        )
        .to(".ch-about-right", { y: -20, x: -10, duration: 0.35, ease: "none" })
        .to(".ch-about-left", { y: -20, x: 10, duration: 0.35, ease: "none" }, "<")
        .to(".ch-about-mobile", { y: -20, duration: 0.35, ease: "none" }, "<")
        .to(".chapter-about-group", {
          opacity: 0,
          y: -40,
          duration: 0.3,
          ease: "power2.inOut",
        });

      // ──────────────────────────────────────────────
      // CHAPTER 03: EXPERTISE (34% - 50%)
      // ──────────────────────────────────────────────
      const expTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "33% top",
          end: "50% top",
          scrub: 1,
        },
      });

      expTl
        .fromTo(
          ".chapter-exp-group",
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
        )
        .fromTo(
          ".ch-exp-right",
          { x: 30 },
          { x: 0, duration: 0.35, ease: "power2.out" },
          "<"
        )
        .fromTo(
          ".ch-exp-left",
          { x: -30 },
          { x: 0, duration: 0.35, ease: "power2.out" },
          "<"
        )
        .to(".ch-exp-right", { y: -20, x: -10, duration: 0.35, ease: "none" })
        .to(".ch-exp-left", { y: -20, x: 10, duration: 0.35, ease: "none" }, "<")
        .to(".ch-exp-mobile", { y: -20, duration: 0.35, ease: "none" }, "<")
        .to(".chapter-exp-group", {
          opacity: 0,
          y: -40,
          duration: 0.3,
          ease: "power2.inOut",
        });

      // ──────────────────────────────────────────────
      // CHAPTER 04: SELECTED WORK (51% - 67%)
      // ──────────────────────────────────────────────
      const projTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "50% top",
          end: "67% top",
          scrub: 1,
        },
      });

      projTl
        .fromTo(
          ".chapter-proj-group",
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
        )
        .fromTo(
          ".ch-proj-right",
          { x: 30 },
          { x: 0, duration: 0.35, ease: "power2.out" },
          "<"
        )
        .fromTo(
          ".ch-proj-left",
          { x: -30 },
          { x: 0, duration: 0.35, ease: "power2.out" },
          "<"
        )
        .to(".ch-proj-right", { y: -20, x: -10, duration: 0.35, ease: "none" })
        .to(".ch-proj-left", { y: -20, x: 10, duration: 0.35, ease: "none" }, "<")
        .to(".ch-proj-mobile", { y: -20, duration: 0.35, ease: "none" }, "<")
        .to(".chapter-proj-group", {
          opacity: 0,
          y: -40,
          duration: 0.3,
          ease: "power2.inOut",
        });

      // ──────────────────────────────────────────────
      // CHAPTER 05: APPROACH (68% - 82%)
      // ──────────────────────────────────────────────
      const procTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "67% top",
          end: "82% top",
          scrub: 1,
        },
      });

      procTl
        .fromTo(
          ".chapter-proc-group",
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
        )
        .fromTo(
          ".ch-proc-right",
          { x: 30 },
          { x: 0, duration: 0.35, ease: "power2.out" },
          "<"
        )
        .fromTo(
          ".ch-proc-left",
          { x: -30 },
          { x: 0, duration: 0.35, ease: "power2.out" },
          "<"
        )
        .to(".ch-proc-right", { y: -20, x: -10, duration: 0.35, ease: "none" })
        .to(".ch-proc-left", { y: -20, x: 10, duration: 0.35, ease: "none" }, "<")
        .to(".ch-proc-mobile", { y: -20, duration: 0.35, ease: "none" }, "<")
        .to(".chapter-proc-group", {
          opacity: 0,
          y: -40,
          duration: 0.3,
          ease: "power2.inOut",
        });

      // ──────────────────────────────────────────────
      // CHAPTER 06: CONTACT (83% - 100%)
      // ──────────────────────────────────────────────
      const contactTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "82% top",
          end: "90% top",
          scrub: 0.6,
        },
      });

      contactTl
        .fromTo(
          ".chapter-contact-group",
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
        )
        .fromTo(
          ".ch-contact-right",
          { x: 30 },
          { x: 0, duration: 0.6, ease: "power2.out" },
          "<"
        )
        .fromTo(
          ".ch-contact-left",
          { x: -30 },
          { x: 0, duration: 0.6, ease: "power2.out" },
          "<"
        )
        .fromTo(
          ".ch-contact-mobile",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
          "<"
        );
    }, containerRef);

    const handleResize = () => {
      updateCanvasSize();
      drawFrame(currentFrameRef.current);
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      ctx.revert();
      window.removeEventListener("resize", handleResize);
    };
  }, [isLoaded, drawFrame, scheduleDraw, updateCanvasSize]);

  return (
    <>
      {/* ─── EDITORIAL PRELOADER ─── */}
      {!isLoaded && (
        <div className="fixed inset-0 z-[9999] overflow-hidden bg-[#050817] text-[#F5F5F2]">
          {/* Subtle grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)
              `,
              backgroundSize: "60px 60px",
            }}
          />

          {/* Top branding */}
          <div className="absolute left-8 top-8 flex items-center gap-3 md:left-12 md:top-10">
            <div className="flex h-8 w-8 items-center justify-center border border-white/10">
              <span className="font-mono text-[11px] font-medium tracking-tight text-[#F5F5F2]">
                YF
              </span>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#5E606B]">
              PORTFOLIO
            </p>
          </div>

          {/* Main content */}
          <div className="relative z-10 flex h-full flex-col items-center justify-center px-6">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-1.5 w-1.5 bg-[#55E6E6]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-[#5E606B]">
                INITIALIZING
              </span>
            </div>

            <div className="text-center">
              <h1 className="font-vazirmatn text-3xl font-bold tracking-tight text-[#F5F5F2] sm:text-5xl md:text-6xl">
                Yousef Farahbakhsh
              </h1>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.45em] text-[#55E6E6] sm:text-xs">
                Full-Stack Developer
              </p>
            </div>

            {/* Progress line */}
            <div className="mt-14 w-full max-w-sm">
              <div className="mb-2.5 flex items-end justify-between font-mono text-[11px]">
                <span className="font-vazirmatn text-[#5E606B]">
                  در حال آماده‌سازی تجربه
                </span>
                <span className="tabular-nums text-[#A6A7B0]">
                  {String(loadProgress).padStart(3, "0")}
                  <span className="ml-1 text-[#5E606B]">%</span>
                </span>
              </div>

              <div className="relative h-px w-full bg-white/10">
                <div
                  className="absolute left-0 top-0 h-full bg-[#55E6E6] transition-all duration-300 ease-out"
                  style={{ width: `${loadProgress}%` }}
                />
              </div>
            </div>

            {/* Technical metadata */}
            <div className="mt-8 flex items-center gap-5 font-mono text-[9px] uppercase tracking-[0.3em] text-[#5E606B]">
              <span>React</span>
              <span className="h-1 w-1 bg-white/20" />
              <span>Next.js</span>
              <span className="h-1 w-1 bg-white/20" />
              <span>TypeScript</span>
              <span className="h-1 w-1 bg-white/20" />
              <span>GSAP</span>
            </div>
          </div>

          <div className="absolute bottom-8 left-8 font-mono text-[9px] uppercase tracking-[0.3em] text-[#5E606B] md:left-12">
            © 2026 YF
          </div>
          <div className="absolute bottom-8 right-8 font-mono text-[9px] uppercase tracking-[0.3em] text-[#5E606B] md:right-12">
            01 / 06
          </div>
        </div>
      )}

      {/* ─── SCROLL CONTAINER (750vh for smooth unhurried journey) ─── */}
      <div
        ref={containerRef}
        className="relative w-full bg-[#050817]"
        style={{ height: "750vh" }}
      >
        {/* ─── STICKY VIEWPORT WITH CENTRAL IMAGE SEQUENCE ─── */}
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#050817]">
          {/* Main sequence canvas (Unobstructed central protagonist) */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              opacity: isLoaded ? 1 : 0,
              transition: "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />

          {/* ─── MINIMAL VERTICAL EDITORIAL RAIL (Desktop Left Side) ─── */}
          <div className="pointer-events-none fixed left-8 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3.5 lg:flex">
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

          {/* ─── SUBTLE AMBIENT GRADIENT ONLY ON MOBILE BOTTOM (FOR CONTRAST) ─── */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#050817] via-[#050817]/70 to-transparent md:hidden" />

          {/* ═══════════════════════════════════════════════════════════ */}
          {/* ─── CHAPTER 01: INTRO (0% - 16%) ───────────────────────── */}
          {/* ═══════════════════════════════════════════════════════════ */}
          <div
            className="chapter-hero-group pointer-events-none absolute inset-0 z-20 grid grid-cols-1 items-end px-6 pb-12 md:grid-cols-[1fr_auto] md:items-center md:px-10 md:pb-0 lg:grid-cols-[minmax(180px,1fr)_minmax(420px,760px)_minmax(180px,1fr)] lg:gap-8 lg:px-16 xl:px-24"
            dir="rtl"
          >
            {/* RIGHT COLUMN: Desktop Identity */}
            <div className="ch-hero-right pointer-events-auto hidden lg:block">
              <div className="max-w-[380px]">
                <span className="font-mono text-[11px] tracking-[0.35em] text-[#55E6E6]">
                  FULL-STACK DEVELOPER
                </span>

                <h1 className="mt-5 font-rezvan text-6xl font-black leading-[0.9] text-[#F5F5F2] xl:text-7xl">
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

            {/* CENTER: Empty negative space for image */}
            <div />

            {/* LEFT COLUMN: Metadata */}
            <div className="ch-hero-left pointer-events-auto hidden lg:block">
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
            <div className="ch-hero-mobile pointer-events-auto w-full md:hidden">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#5E606B] pb-2">
                <span className="text-[#55E6E6] tracking-[0.25em]">01 / INTRO</span>
                <span>01 / 06</span>
              </div>
              <div className="h-px w-full bg-white/10" />
              <div className="mt-4">
                <span className="font-mono text-[9px] tracking-[0.3em] text-[#55E6E6]">
                  FULL-STACK DEVELOPER
                </span>
                <h1 className="mt-1 font-rezvan text-4xl font-black text-[#F5F5F2]">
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
          {/* ─── CHAPTER 02: ABOUT (17% - 36%) ──────────────────────── */}
          {/* ═══════════════════════════════════════════════════════════ */}
          <div
            className="chapter-about-group pointer-events-none absolute inset-0 z-20 grid grid-cols-1 items-end px-6 pb-12 md:grid-cols-[1fr_auto] md:items-center md:px-10 md:pb-0 lg:grid-cols-[minmax(180px,1fr)_minmax(420px,760px)_minmax(180px,1fr)] lg:gap-8 lg:px-16 xl:px-24"
            dir="rtl"
            style={{ opacity: 0 }}
          >
            {/* RIGHT COLUMN: Desktop About Content */}
            <div className="ch-about-right pointer-events-auto hidden lg:block max-w-[400px]">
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

            {/* CENTER: Empty negative space for image */}
            <div />

            {/* LEFT COLUMN: Large Numerical Facts (NO CARDS) */}
            <div className="ch-about-left pointer-events-auto hidden lg:block">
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
            <div className="ch-about-mobile pointer-events-auto w-full md:hidden">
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
          {/* ─── CHAPTER 03: EXPERTISE (37% - 56%) ───────────────────── */}
          {/* ═══════════════════════════════════════════════════════════ */}
          <div
            className="chapter-exp-group pointer-events-none absolute inset-0 z-20 grid grid-cols-1 items-end px-6 pb-12 md:grid-cols-[1fr_auto] md:items-center md:px-10 md:pb-0 lg:grid-cols-[minmax(180px,1fr)_minmax(420px,760px)_minmax(180px,1fr)] lg:gap-8 lg:px-16 xl:px-24"
            dir="rtl"
            style={{ opacity: 0 }}
          >
            {/* RIGHT COLUMN: Desktop 2-Column Editorial Tech List */}
            <div className="ch-exp-right pointer-events-auto hidden lg:block max-w-[440px]">
              <span className="font-mono text-[11px] tracking-[0.35em] text-[#B7F34A]">
                03 / EXPERTISE
              </span>

              <h2 className="mt-4 font-vazirmatn text-3xl font-bold text-[#F5F5F2] sm:text-4xl">
                ابزارهایی برای
                <br />
                ساخت بهتر.
              </h2>

              <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-2">
                {techStack.map((tech, index) => (
                  <div
                    key={tech.name}
                    className="group flex items-center gap-3 border-b border-white/10 py-2.5 transition-colors"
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

            {/* CENTER: Empty space */}
            <div />

            {/* LEFT COLUMN: Disciplinary Structure */}
            <div className="ch-exp-left pointer-events-auto hidden lg:block">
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
            <div className="ch-exp-mobile pointer-events-auto w-full md:hidden">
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
          {/* ─── CHAPTER 04: SELECTED WORK (57% - 76%) ───────────────── */}
          {/* ═══════════════════════════════════════════════════════════ */}
          <div
            className="chapter-proj-group pointer-events-none absolute inset-0 z-20 grid grid-cols-1 items-end px-6 pb-12 md:grid-cols-[1fr_auto] md:items-center md:px-10 md:pb-0 lg:grid-cols-[minmax(180px,1fr)_minmax(420px,760px)_minmax(180px,1fr)] lg:gap-8 lg:px-16 xl:px-24"
            dir="rtl"
            style={{ opacity: 0 }}
          >
            {/* RIGHT COLUMN: Project 01 */}
            <div className="ch-proj-right pointer-events-auto hidden lg:block max-w-[390px]">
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

            {/* CENTER: Empty space */}
            <div />

            {/* LEFT COLUMN: Project 02 */}
            <div className="ch-proj-left pointer-events-auto hidden lg:block max-w-[360px]">
              <div className="border-r border-white/10 pr-6">
                <span className="font-mono text-3xl font-light text-[#5E606B]">02</span>
                <h3 className="mt-1 font-vazirmatn text-xl font-bold text-[#F5F5F2]">
                  پیام‌رسان بلادرنگ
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
            <div className="ch-proj-mobile pointer-events-auto w-full md:hidden">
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
          {/* ─── CHAPTER 05: APPROACH (77% - 90%) ────────────────────── */}
          {/* ═══════════════════════════════════════════════════════════ */}
          <div
            className="chapter-proc-group pointer-events-none absolute inset-0 z-20 grid grid-cols-1 items-end px-6 pb-12 md:grid-cols-[1fr_auto] md:items-center md:px-10 md:pb-0 lg:grid-cols-[minmax(180px,1fr)_minmax(420px,760px)_minmax(180px,1fr)] lg:gap-8 lg:px-16 xl:px-24"
            dir="rtl"
            style={{ opacity: 0 }}
          >
            {/* RIGHT COLUMN: Steps 01 & 02 */}
            <div className="ch-proc-right pointer-events-auto hidden lg:block max-w-[400px]">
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

            {/* CENTER: Empty space */}
            <div />

            {/* LEFT COLUMN: Steps 03 & 04 */}
            <div className="ch-proc-left pointer-events-auto hidden lg:block max-w-[360px]">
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
            <div className="ch-proc-mobile pointer-events-auto w-full md:hidden">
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
          <div
            className="chapter-contact-group pointer-events-none absolute inset-0 z-20 grid grid-cols-1 items-end px-6 pb-12 md:grid-cols-[1fr_auto] md:items-center md:px-10 md:pb-0 lg:grid-cols-[minmax(180px,1fr)_minmax(420px,760px)_minmax(180px,1fr)] lg:gap-8 lg:px-16 xl:px-24"
            dir="rtl"
            style={{ opacity: 0 }}
          >
            {/* RIGHT COLUMN: Main Call */}
            <div className="ch-contact-right pointer-events-auto hidden lg:block max-w-[420px]">
              <span className="font-mono text-[11px] tracking-[0.35em] text-[#F5C451]">
                06 / CONTACT
              </span>

              <h2 className="mt-4 font-rezvan text-5xl font-black leading-[0.95] text-[#F5F5F2] xl:text-6xl">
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

            {/* CENTER: Empty space */}
            <div />

            {/* LEFT COLUMN: Networks & Restrained Sign-off */}
            <div className="ch-contact-left pointer-events-auto hidden lg:block max-w-[320px]">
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
            <div className="ch-contact-mobile pointer-events-auto w-full md:hidden">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#5E606B] pb-2">
                <span className="text-[#F5C451] tracking-[0.25em]">06 / CONTACT</span>
                <span>06 / 06</span>
              </div>
              <div className="h-px w-full bg-white/10" />
              <div className="mt-4">
                <h2 className="font-rezvan text-3xl font-black text-[#F5F5F2]">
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
