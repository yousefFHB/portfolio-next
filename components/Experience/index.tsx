"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { workExperience } from "@/data";

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".experience-heading",
        { y: 34, opacity: 0, filter: "blur(10px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        },
      );

      cardRefs.current.forEach((card, index) => {
        if (!card) return;

        gsap.fromTo(
          card,
          { y: 70, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.75,
            delay: index * 0.06,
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
    <section
      ref={sectionRef}
      id="experience"
      dir="rtl"
      className="relative w-full overflow-hidden px-4 py-24 text-white md:px-10 lg:px-12"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-white/15 to-transparent" />
      <div className="mx-auto max-w-7xl">
        <div className="experience-heading font-vazirmatn mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.32em] text-slate-400">
            Experience
          </p>
          <h2 className="mt-4 text-4xl font-black leading-tight md:text-6xl">
            تجربه و مهارت های کاری
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-300 md:text-lg">
            مسیر کاری من روی ساخت رابط های تمیز، قابل توسعه و خوش حرکت متمرکز
            است؛ از طراحی ساختار تا پیاده سازی جزئیات.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 font-vazirmatn xl:grid-cols-4">
          {workExperience.map((card, index) => (
            <div
              key={card.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:bg-white/[0.07]"
            >
              <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_70%_20%,rgba(226,232,240,0.14),transparent_30%),linear-gradient(145deg,rgba(147,76,206,0.18),transparent_55%)] opacity-80" />
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] transition-colors duration-300 group-hover:border-cyan-500/30 group-hover:bg-cyan-500/10">
                {card.thumbnail ? (
                  <img
                    src={card.thumbnail}
                    alt={card.title}
                    className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-110"
                  />
                ) : card.icon ? (
                  <card.icon className="h-8 w-8 text-cyan-400 transition-transform duration-300 group-hover:scale-110" />
                ) : null}
              </div>
              <span className="mt-8 block text-sm font-bold text-slate-400">
                {String(card.id).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-2xl font-black leading-9 text-white">
                {card.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
