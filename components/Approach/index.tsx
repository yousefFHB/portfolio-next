"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import SpotlightCard from "../SpotlightCard";
import { approachPhases } from "@/data";

gsap.registerPlugin(ScrollTrigger);

const Approach = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".approach-heading",
        { y: 34, opacity: 0, filter: "blur(10px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
          },
        },
      );

      cardRefs.current.forEach((card, index) => {
        if (!card) return;

        gsap.fromTo(
          card,
          { y: 80, opacity: 0, rotateX: 8 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.8,
            delay: index * 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 84%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} dir="rtl" className="w-full font-vazirmatn py-20">
      <div className="approach-heading mx-auto max-w-3xl px-4 md:px-10 lg:px-12 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.32em] text-slate-400">
          Process
        </p>
        <h1 className="mt-4 text-4xl font-black leading-tight text-white md:text-6xl">
          رویکرد من در ساخت پروژه
        </h1>
      </div>
      {/* Cards container — stacked on mobile, row on desktop */}
      <div className="my-20 flex flex-col lg:flex-row items-stretch justify-center w-full gap-6 px-4 md:px-10 lg:px-12 max-w-7xl mx-auto">
        {approachPhases.map((phase, index) => (
          <div
            key={phase.id}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
            className="w-full lg:w-1/3 flex"
          >
            <SpotlightCard
              className="w-full flex flex-col justify-between p-8 rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl text-right relative transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07] shadow-2xl"
              spotlightColor={
                index === 0
                  ? "rgba(16, 185, 129, 0.25)"
                  : index === 1
                    ? "rgba(236, 72, 153, 0.25)"
                    : "rgba(56, 189, 248, 0.25)"
              }
            >
              <div className="flex flex-col h-full justify-between">
                <div>
                  <div className="mb-6 inline-block">
                    <AceternityIcon order={phase.order} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 leading-snug">
                    {phase.title}
                  </h3>
                  <p className="text-slate-300 text-base leading-relaxed">
                    {phase.des}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Approach;

// Phase number badge
const AceternityIcon = ({ order }: { order: string }) => {
  return (
    <div>
      <button
        aria-label={order}
        className="group relative inline-flex overflow-hidden rounded-full p-[1.5px] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(99,102,241,0.35)]"
      >
        {/* Animated gradient border */}
        <span
          className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite]
      bg-[conic-gradient(from_90deg_at_50%_50%,#6366F1_0%,#22D3EE_25%,#A855F7_50%,#6366F1_75%,#22D3EE_100%)]"
        />

        {/* Button */}
        <span
          className="relative inline-flex cursor-pointer items-center justify-center
      rounded-full bg-slate-950 px-6 py-2.5
      text-base font-semibold tracking-wide text-white
      transition-all duration-300
      group-hover:bg-slate-900"
        >

          {order}
        </span>
      </button>
    </div>
  );
};

