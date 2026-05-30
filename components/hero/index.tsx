"use client";

import { useEffect, useRef } from "react";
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

const nameWords = ["Yousef", "Farahbakhsh"];
const sliderIcons = [...techIcons, ...techIcons];


export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const nameRef = useRef<HTMLHeadingElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const sliderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;
    

    const section = sectionRef.current;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(
          copyRef.current,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
        )
        .fromTo(
          ".hero-name-word",
          { y: 90, opacity: 0, filter: "blur(18px)" },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1.05,
            stagger: 0.16,
          },
          "-=0.45",
        )
        .fromTo(
          imageRef.current,
          { y: 80, scale: 0.92, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 1.1 },
          "-=0.35",
        )
        .fromTo(
          sliderRef.current,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          "-=0.45",
        );

      gsap.to(contentRef.current, {
        yPercent: -10,
        scale: 0.97,
        opacity: 0.38,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      dir="rtl"
      className="relative h-[175vh] w-full bg-brand-navy text-white"
    >
      <div className="sticky top-0 z-0 flex min-h-screen w-full items-center overflow-hidden bg-brand-navy">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_52%_25%,rgba(226,232,240,0.2),transparent_31%),radial-gradient(circle_at_15%_75%,rgba(100,116,139,0.18),transparent_28%),linear-gradient(145deg,#000233_0%,#070a2a_48%,#d7dbe5_150%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-slate-200/15 to-transparent" />

        <div
          ref={contentRef}
          className="relative z-10 mx-auto flex w-full max-w-7xl flex-col px-5 pb-8 pt-28 sm:px-8 md:grid md:min-h-screen md:px-10 lg:px-12"
        >
          <div
            ref={copyRef}
            className="z-30 max-w-xl text-right md:absolute md:right-10 md:top-32 lg:right-12"
          >
            <p className="text-sm font-semibold tracking-[0.24em] text-slate-300">
              Frontend Developer
            </p>
          </div>

          <div className="order-1 z-20 mt-8 flex min-h-[18rem] items-end justify-center sm:min-h-[23rem] md:order-none md:mt-0 md:min-h-screen md:justify-center">
            <div
              className=" relative flex
  h-[22rem]
  w-[min(85vw,20rem)]
  items-end
  justify-center
  sm:h-[25rem]
  sm:w-[min(58vw,25rem)]
  md:h-[34rem]
  md:w-[28rem]
  lg:h-[39rem]
  lg:w-[32rem]"
            >
              <div className="absolute bottom-0 h-[78%] w-[86%] rounded-[2rem] bg-slate-100/10 shadow-[0_35px_90px_rgba(0,0,0,0.45)] ring-1 ring-white/15 [clip-path:ellipse(48%_43%_at_50%_45%)] md:rounded-none md:[clip-path:polygon(18%_0,100%_8%,84%_100%,0_88%)]" />
              <div className="absolute bottom-10 h-48 w-48 rounded-full bg-slate-100/20 blur-3xl md:h-64 md:w-64" />
              <img
                ref={imageRef}
                src="/me.png"
                alt="Yousef Farahbakhsh"
                className="
  relative
  z-10
  w-[90%]
  max-w-none
  object-contain
  object-bottom
  md:w-auto
  md:h-[118%]
  drop-shadow-[0_26px_55px_rgba(0,0,0,0.5)]
"
              />
            </div>
          </div>

          <h1
            ref={nameRef}
            dir="ltr"
            className="order-2 z-10 mx-auto mt-7 flex max-w-full flex-wrap justify-start gap-x-[0.18em] text-center font-sans text-[clamp(2.5rem,14vw,5.6rem)] font-black uppercase leading-[0.84] tracking-tight text-slate-100 md:order-none md:absolute md:inset-x-4 md:top-1/2 md:mt-0 md:-translate-y-1/2 md:text-[clamp(5.3rem,10.5vw,12rem)] lg:inset-x-8 xl:text-[clamp(6rem,11vw,13rem)]"
          >
            {nameWords.map((word) => (
              <span key={word} className="hero-name-word inline-block text-slate-100">
                {word}
              </span>
            ))}
          </h1>

          <div
            ref={sliderRef}
            className="order-3 z-30  absolute top-[90%] left-2 w-full max-w-[620px] md:order-none md:absolute md:bottom-8  md:mt-0 md:-translate-x-1/2"
          >
            <div
              className="mb-3 flex items-center justify-center gap-4 text-[10px] font-medium uppercase tracking-[0.3em] text-slate-300"
              dir="ltr"
            >
              <span>We build by</span>
              <span className="h-px w-20 bg-white/15" />
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/[0.07] px-5 py-3 backdrop-blur-2xl">
              <div className="flex w-max animate-scroll items-center gap-10 [--animation-duration:26s]">
                {[...sliderIcons, ...sliderIcons].map((icon, index) => {
                  const iconName = icon.replace(/\.svg|-svgrepo-com/g, "");

                  return (
                    <div
                      key={`${icon}-${index}`}
                      className="group relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] p-3 transition duration-300 hover:bg-white/12"
                    >
                      <span className="pointer-events-none absolute -top-6 scale-90 opacity-0 text-[9px] font-mono uppercase tracking-widest text-slate-300 transition duration-300 group-hover:-translate-y-1 group-hover:opacity-100">
                        {iconName}
                      </span>
                      <img
                        src={`/techIcons/${icon}`}
                        alt={iconName}
                        className="h-full w-full object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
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
