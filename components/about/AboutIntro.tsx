"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { aboutIntro } from "@/data";

gsap.registerPlugin(ScrollTrigger);

export default function AboutIntro() {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(".about-eyebrow", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 })
        .fromTo(
          ".about-title-word",
          { y: 70, opacity: 0, filter: "blur(14px)" },
          { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.95, stagger: 0.08 },
          "-=0.25",
        )
        .fromTo(".about-copy", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75 }, "-=0.45")
        .fromTo(".about-visual", { y: 40, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 1 }, "-=0.65")
        .fromTo(".about-chip", { y: 14, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.5 }, "-=0.45");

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
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      dir="rtl"
      className="relative isolate min-h-[86vh] overflow-hidden px-6 pb-20 pt-36 text-white md:px-10 lg:px-12"
    >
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

      <div className="mx-auto grid min-h-[58vh] max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="order-2 text-center lg:order-1 lg:text-right">
          <p className="about-eyebrow text-sm font-bold uppercase tracking-[0.32em] text-slate-300">
            {aboutIntro.eyebrow}
          </p>
          <h1 className="mt-6 flex flex-wrap justify-center gap-x-3 gap-y-2 text-4xl font-black leading-tight text-white sm:text-5xl lg:justify-start lg:text-7xl">
            {aboutIntro.title.split(" ").map((word) => (
              <span key={word} className="about-title-word font-rezvan inline-block">
                {word}
              </span>
            ))}
          </h1>
          <p className="about-copy mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg lg:mx-0">
            {aboutIntro.description}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
            {aboutIntro.roles.map((role) => (
              <span
                key={role}
                className="about-chip rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-slate-200 backdrop-blur"
              >
                {role}
              </span>
            ))}
          </div>

          <a
            href="#about"
            className="about-copy mt-9 inline-flex h-12 items-center justify-center rounded-full bg-slate-100 px-7 text-sm font-bold text-brand-navy transition hover:bg-white"
          >
            {aboutIntro.cta}
          </a>
        </div>

        <div className="about-visual order-1 flex justify-center lg:order-2 lg:justify-start">
          <div className="relative w-full max-w-[420px] overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-2xl">
            <div className="absolute -top-8 left-8 h-28 w-28 rounded-full bg-blue-400/20 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-24 w-24 rounded-full bg-cyan-400/10 blur-3xl" />
            <img
              src={aboutIntro.image}
              alt="یوسف فرح بخش"
              className="relative z-10 mx-auto h-auto w-full max-w-[320px] object-contain animate-float sm:max-w-[360px]"
            />
            <div className="relative z-10 mt-6 grid grid-cols-3 gap-3 text-center">
              {aboutIntro.stats.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.05] p-3">
                  <div className="text-xl font-black text-blue-300">{item.value}</div>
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
