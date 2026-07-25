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
      // Entrance timeline — plays when section scrolls into view
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 80%",
          once: true,
        },
      });

      tl.fromTo(".about-eyebrow", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 })
        .fromTo(
          ".about-title-word",
          { y: 70, opacity: 0, filter: "blur(14px)" },
          { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.95, stagger: 0.08 },
          "-=0.25",
        )
        .fromTo(".about-copy", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75 }, "-=0.45")
        .fromTo(".about-chip", { y: 14, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.5 }, "-=0.45")
        .fromTo(".about-cta", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, "-=0.3")
        .fromTo(
          ".about-visual",
          { x: -40, opacity: 0, scale: 0.94 },
          { x: 0, opacity: 1, scale: 1, duration: 1 },
          "-=0.7",
        )
        .fromTo(
          ".about-stat",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.07, duration: 0.5 },
          "-=0.6",
        );

      // Subtle parallax on the background grid
      gsap.to(".about-grid-bg", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Subtle upward parallax on visual card
      gsap.to(".about-visual", {
        yPercent: -4,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 60%",
          end: "bottom top",
          scrub: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      dir="rtl"
      className="relative isolate min-h-[86vh] overflow-hidden px-4 pb-20 pt-36 text-white md:px-10 lg:px-12"
    >
      {/* Background grid */}
      <div className="about-grid-bg absolute inset-0 -z-10 opacity-35">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.09) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_20%,rgba(96,165,250,0.22),transparent_30%),radial-gradient(circle_at_15%_85%,rgba(34,211,238,0.16),transparent_28%),linear-gradient(145deg,#000233_0%,#050722_62%,#d9dde7_170%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-brand-navy to-transparent" />

      {/* In dir="rtl": first grid column renders on the RIGHT (text), second on the LEFT (visual) */}
      <div className="mx-auto grid min-h-[58vh] max-w-7xl px-12 items-center gap-24 md:gap-24 lg:gap-56 lg:grid-cols-[1.05fr_0.95fr]">

        {/* Text column — renders on the right in RTL */}
        <div className="text-right">
          <p className="about-eyebrow text-sm font-bold uppercase tracking-[0.32em] text-slate-300">
            {aboutIntro.eyebrow}
          </p>

          <h1 className="mt-6 flex rtl flex-wrap justify-start gap-x-3 gap-y-2 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-7xl">
            {aboutIntro.title.split(" ").map((word) => (
              <span key={word} className="about-title-word font-rezvan rtl inline-block">
                {word}
              </span>
            ))}
          </h1>

          <p className="about-copy mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            {aboutIntro.description}
          </p>

          {/* Role chips — start from the right edge in RTL */}
          <div className="mt-7 flex flex-wrap justify-end gap-3">
            {aboutIntro.roles.map((role) => (
              <span
                key={role}
                className="about-chip rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-slate-200 backdrop-blur"
              >
                {role}
              </span>
            ))}
          </div>

          {/* CTA button — aligned to the right */}
          <div className="mt-9 flex justify-end">
            <a
              href="#about"
              className="about-cta inline-flex h-12 items-center justify-center rounded-full bg-slate-100 px-7 text-sm font-bold text-brand-navy transition hover:bg-white hover:-translate-y-0.5"
            >
              {aboutIntro.cta}
            </a>
          </div>
        </div>

        {/* Visual column — renders on the left in RTL */}
        <div className="about-visual flex justify-center lg:justify-start">
          <div className="relative w-full max-w-[420px] overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-2xl">
            <div className="absolute -top-8 left-8 h-28 w-28 rounded-full bg-blue-400/20 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-24 w-24 rounded-full bg-cyan-400/10 blur-3xl" />
            <Image
              src={aboutIntro.image}
              alt="یوسف فرح بخش"
              width={360}
              height={400}
              priority
              sizes="(max-width: 640px) 320px, 360px"
              className="relative z-10 mx-auto h-auto w-full max-w-[320px] object-contain animate-float sm:max-w-[360px]"
            />
            {/* Stats — numbers are LTR, labels use RTL */}
            <div className="relative z-10 mt-6 grid grid-cols-3 gap-3 text-center">
              {aboutIntro.stats.map((item) => (
                <div key={item.label} className="about-stat rounded-2xl border border-white/10 bg-white/[0.05] p-3">
                  <div className="text-xl font-black text-blue-300" dir="ltr">{item.value}</div>
                  <div className="mt-1 text-xs leading-5 text-slate-300">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
