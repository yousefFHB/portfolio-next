"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { aboutIntro } from "@/data";

gsap.registerPlugin(ScrollTrigger);

export default function AboutIntro() {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 78%",
          once: true,
        },
      });

      tl.fromTo(
        ".about-index",
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.5 }
      )
        .fromTo(
          ".about-eyebrow-line",
          { width: 0 },
          { width: 32, duration: 0.5, ease: "power2.out" },
          "-=0.2"
        )
        .fromTo(
          ".about-eyebrow",
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.3"
        )
        .fromTo(
          ".about-title-line",
          { opacity: 0, y: 70 },
          { opacity: 1, y: 0, duration: 0.85, stagger: 0.12, ease: "power3.out" },
          "-=0.25"
        )
        .fromTo(
          ".about-role",
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.4"
        )
        .fromTo(
          ".about-copy",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.35"
        )
        .fromTo(
          ".about-stat",
          { opacity: 0, y: 15, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.08 },
          "-=0.4"
        )
        .fromTo(
          ".about-image-wrapper",
          { opacity: 0, scale: 0.95, x: -30 },
          { opacity: 1, scale: 1, x: 0, duration: 0.95, ease: "power3.out" },
          "-=0.75"
        )
        .fromTo(
          ".about-scroll",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.2"
        );

      // Subtle parallax movement on the image while scrolling
      gsap.to(".about-image-inner", {
        yPercent: -6,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      dir="rtl"
      className="
        relative
        overflow-hidden
        bg-[#FEF0D5]
        px-6
        pt-28
        pb-12
        text-[#181511]
        sm:px-10
        md:pt-32
        md:pb-16
        lg:px-16
        xl:px-24
      "
    >
      {/* Subtle architectural grid in warm paper tone */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(24, 21, 17, 0.7) 1px, transparent 1px),
            linear-gradient(90deg, rgba(24, 21, 17, 0.7) 1px, transparent 1px)
          `,
          backgroundSize: "52px 52px",
        }}
      />

      {/* Subtle top accent line */}
      <div className="absolute left-0 right-0 top-0 h-px bg-[#181511]/10" />

      {/* Chapter / Index Badge */}
      <div className="about-index mb-8 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-[#786F62]">
        <span className="font-semibold text-[#EA580C]">02 / ABOUT ME</span>
        <span>YOUSEF FARAHBAKHSH</span>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col justify-center">
        {/* Responsive 12-Column Grid */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* =========================================
              TEXT COLUMN (GSAP Animated)
          ========================================= */}
          <div className="z-10 lg:col-span-7">
            {/* Eyebrow */}
            <div className="about-eyebrow mb-5 flex items-center gap-3">
              <span className="about-eyebrow-line h-px w-8 bg-[#EA580C]" />
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#EA580C]">
                {aboutIntro.eyebrow}
              </span>
            </div>

            {/* Main Title with Masked Lines */}
            <div className="overflow-hidden">
              <h1 className="font-rezvan text-4xl font-bold leading-[1.22] tracking-tight text-[#181511] sm:text-5xl lg:text-6xl">
                <span className="about-title-line block">
                  درباره من
                </span>
                <span className="about-title-line mt-1 block text-[#EA580C]">
                  و مسیر یادگیری
                </span>
              </h1>
            </div>

            {/* Role & Specs */}
            <div className="about-role mt-6 flex flex-wrap items-center gap-3 font-mono text-xs">
              <span className="font-bold text-[#EA580C]">01</span>
              <span className="h-px w-6 bg-[#181511]/20" />
              <span className="tracking-wider text-[#5A5247]">
                FULL-STACK & FRONTEND DEVELOPER
              </span>
            </div>

            {/* Description Paragraph */}
            <p className="about-copy mt-6 max-w-xl font-vazirmatn text-sm leading-8 text-[#453E35] sm:text-base sm:leading-8">
              {aboutIntro.description}
            </p>

            {/* Highlights Bar with Stat Items */}
            <div className="about-role mt-8 grid max-w-lg grid-cols-2 gap-4 border-y border-[#181511]/12 py-4 font-mono tabular-nums sm:grid-cols-3">
              <div className="about-stat">
                <span className="block text-2xl font-bold text-[#181511]">06+</span>
                <span className="text-[10px] uppercase tracking-wider text-[#786F62]">
                  Projects
                </span>
              </div>
              <div className="about-stat">
                <span className="block text-2xl font-bold text-[#EA580C]">100%</span>
                <span className="text-[10px] uppercase tracking-wider text-[#786F62]">
                  Responsive
                </span>
              </div>
              <div className="about-stat col-span-2 sm:col-span-1">
                <span className="block text-2xl font-bold text-[#181511]">03+</span>
                <span className="text-[10px] uppercase tracking-wider text-[#786F62]">
                  Years Exp
                </span>
              </div>
            </div>
          </div>

          {/* =========================================
              IMAGE COLUMN (GSAP Parallax)
          ========================================= */}
          <div className="about-image-wrapper z-10 lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[420px]">
              {/* Outer decorative frame */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#181511]/12 bg-[#181511] shadow-[0_18px_40px_rgba(24,21,17,0.12)]">
                <div className="about-image-inner relative h-[112%] w-full">
                  <Image
                    src="/images/about.webp"
                    alt="Yousef Farahbakhsh - About"
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 40vw"
                    className="object-cover object-center"
                  />
                </div>

                {/* Subtle vignette gradient */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181511]/55 via-transparent to-transparent" />

                {/* Badge inside frame */}
                <div className="absolute bottom-4 right-4 z-10 font-mono text-[9px] uppercase tracking-[0.22em] text-[#FEF0D5]">
                  PORTRAIT / 02
                </div>
              </div>

              {/* Accent corner line */}
              <div className="absolute -bottom-2 -left-2 h-14 w-14 rounded-bl-2xl border-b-2 border-l-2 border-[#EA580C]" />
            </div>
          </div>
        </div>

        {/* =========================================
            SCROLL INDICATOR
        ========================================= */}
        <div className="about-scroll mt-12 flex items-center gap-4 text-[#786F62]">
          <div className="flex h-7 w-4 items-start justify-center rounded-full border border-[#181511]/25 pt-1">
            <span className="h-1.5 w-px animate-bounce bg-[#EA580C]" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
            اسکرول کنید تا بیشتر ببینید
          </span>
          <div className="h-px w-20 bg-[#181511]/15" />
        </div>
      </div>
    </section>
  );
}