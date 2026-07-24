"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const techIcons = [
  "React.svg",
  "Next.svg",
  "Typescript.svg",
  "Javascript.svg",
  "tailwind-svgrepo-com.svg",
  "Redux.svg",
  "Node.svg",
  "Mongo.svg",
  "Git.svg",
  "Firebase.svg",
];

const sliderIcons = [...techIcons, ...techIcons];

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const photoRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const section = sectionRef.current;
    const ctx = gsap.context(() => {
      // — Entrance timeline —
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 1. Eyebrow label
      tl.fromTo(
        ".hero-eyebrow",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
      )
        // 2. Large name words stagger up with blur
        .fromTo(
          ".hero-name-word",
          { y: 110, opacity: 0, filter: "blur(20px)" },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1.1,
            stagger: 0.14,
          },
          "-=0.3",
        )
        // 3. Sub-title line
        .fromTo(
          ".hero-subtitle",
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          "-=0.5",
        )
        // 4. CTA button
        .fromTo(
          ".hero-cta",
          { y: 18, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6 },
          "-=0.4",
        )
        // 5. Photo frame slides in from the right
        .fromTo(
          photoRef.current,
          { x: 80, opacity: 0, scale: 0.94 },
          { x: 0, opacity: 1, scale: 1, duration: 1.15, ease: "power2.out" },
          "-=0.85",
        )
        // 6. Floating badge bounces in
        .fromTo(
          badgeRef.current,
          { y: -20, opacity: 0, scale: 0.8 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.6)" },
          "-=0.4",
        )
        // 7. Tech strip fades up
        .fromTo(
          sliderRef.current,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          "-=0.3",
        );

      // — Scroll parallax on whole content block —
      gsap.to(contentRef.current, {
        yPercent: -8,
        scale: 0.97,
        opacity: 0.4,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Subtle floating on the badge
      gsap.to(badgeRef.current, {
        y: -6,
        duration: 2.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen h-auto md:h-[160vh] w-full bg-brand-navy text-white"
    >
      {/* Sticky inner container */}
      <div className="sticky top-0 z-0 flex min-h-screen w-full items-center overflow-hidden bg-brand-navy">
        {/* Background layers */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_-10%,rgba(96,165,250,0.18),transparent_50%),radial-gradient(ellipse_at_10%_90%,rgba(139,92,246,0.14),transparent_45%),linear-gradient(160deg,#000233_0%,#070a2a_55%,#0d1540_100%)]" />
        <div className="pointer-events-none absolute inset-0">
          {/* Subtle dot-grid */}
          <div
            className="h-full w-full opacity-[0.07]"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />
        </div>
        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-brand-navy to-transparent" />

        {/* Main content */}
        <div
          ref={contentRef}
          className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center gap-8 px-5 pb-40 pt-24 sm:pb-44 sm:px-8 md:flex-row md:items-center md:gap-16 md:pb-8 md:px-10 md:pt-28 lg:gap-20 lg:px-12"
        >
          {/* ── Left / Text column ── */}
          <div
            ref={headlineRef}
            className="flex flex-1 flex-col items-center text-center md:items-end md:text-right"
            dir="rtl"
          >
            {/* Eyebrow */}
            <p className="hero-eyebrow mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
              <span className="h-px w-10 bg-slate-500" />
              Frontend Developer
              <span className="h-px w-10 bg-slate-500" />
            </p>

            {/* Big Farsi name — each word animates independently */}
            <h1 className="font-rezvan font-black leading-[0.85] text-[clamp(2.8rem,14vw,9rem)] md:text-[clamp(3.5rem,12vw,9rem)] text-white">
              <span className="hero-name-word block">یوسف</span>
              <span className="hero-name-word block bg-gradient-to-l from-blue-300 via-slate-100 to-white bg-clip-text text-transparent">
                فرح&zwnj;بخش
              </span>
            </h1>



            {/* CTA row */}
            <div className="hero-cta mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-end">
              <a
                href="/about"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-bold text-brand-navy shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                بیشتر درباره من
              </a>
              <a
                href="/projects"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/[0.07] px-7 text-sm font-semibold text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.13]"
              >
                پروژه‌ها
              </a>
            </div>
          </div>

          {/* ── Right / Photo column ── */}
          <div className="relative flex shrink-0 justify-center">
            {/* Glow orbs behind the photo */}
            <div className="absolute -inset-10 rounded-full bg-blue-500/10 blur-3xl" />
            <div className="absolute bottom-0 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-violet-500/15 blur-3xl" />

            {/* Photo frame */}
            <div
              ref={photoRef}
              className="relative h-[17rem] w-[14rem] xs:h-[20rem] xs:w-[17rem] sm:h-[26rem] sm:w-[21rem] md:h-[32rem] md:w-[26rem] lg:h-[38rem] lg:w-[30rem]"
            >
              {/* Decorative border ring */}
              <div className="absolute inset-0 rounded-[2.5rem] border border-white/10 bg-white/[0.04] shadow-[0_40px_100px_rgba(0,0,0,0.55)] backdrop-blur-sm" />
              {/* Subtle inner glow top */}
              <div className="absolute inset-x-0 top-0 h-24 rounded-t-[2.5rem] bg-gradient-to-b from-blue-400/10 to-transparent" />

              {/* Photo — fills the frame, clipped */}
              <Image
                src="/me.webp"
                alt="یوسف فرح بخش - توسعه‌دهنده فرانت‌اند"
                width={480}
                height={600}
                priority
                sizes="(max-width: 768px) 100vw, 480px"
                className="absolute inset-x-0 bottom-0 z-10 mx-auto h-[108%] w-auto object-contain object-bottom drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
              />
            </div>
          </div>
        </div>

        {/* Tech icon strip — absolutely positioned at the bottom */}
        <div
          ref={sliderRef}
          className="absolute bottom-4 inset-x-0 px-4 sm:bottom-6 sm:px-8 md:px-10 lg:px-12"
        >
          <div className="mx-auto max-w-3xl">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-3 backdrop-blur-xl">
              <div className="flex w-max animate-scroll items-center gap-8 [--animation-duration:30s]">
                {[...sliderIcons, ...sliderIcons].map((icon, index) => {
                  const iconName = icon.replace(/\.svg|-svgrepo-com/g, "");
                  return (
                    <div
                      key={`${icon}-${index}`}
                      className="group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] p-2.5 transition duration-300 hover:bg-white/12"
                    >
                      <span className="pointer-events-none absolute -top-6 scale-90 opacity-0 text-[9px] font-mono uppercase tracking-widest text-slate-300 transition duration-300 group-hover:-translate-y-1 group-hover:opacity-100">
                        {iconName}
                      </span>
                      <Image
                        src={`/techIcons/${icon}`}
                        alt={iconName}
                        width={28}
                        height={28}
                        className="h-full w-full object-contain opacity-60 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
