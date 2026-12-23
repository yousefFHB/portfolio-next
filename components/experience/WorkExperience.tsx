"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { workExperience } from "@/data";

gsap.registerPlugin(ScrollTrigger);

export default function WorkExperience({ fromSequence = false }: { fromSequence?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const motion = gsap.matchMedia(section);
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        "[data-experience-title]",
        { clipPath: "inset(0 0 0 100%)", y: fromSequence ? 20 : 12 },
        {
          clipPath: "inset(0 0 0 0%)",
          y: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: fromSequence
            ? { trigger: section, start: "top bottom", end: "top 64%", scrub: true }
            : { trigger: section, start: "top 82%", once: true },
        }
      );

      const list = section.querySelector("[data-experience-list]");
      gsap.from("[data-experience-progress]", {
        scaleY: 0,
        transformOrigin: "top",
        ease: "none",
        scrollTrigger: {
          trigger: list,
          start: "top 80%",
          end: "bottom 65%",
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-experience-entry]", section).forEach((entry) => {
        const marker = entry.querySelector("[data-experience-marker]");
        const copy = entry.querySelectorAll("[data-experience-copy]");

        gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: entry, start: "top 84%", once: true },
        })
          .from(marker, { scale: 0.65, opacity: 0.4, duration: 0.45 })
          .from(copy, {
            y: 18,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
          }, 0.08);
      });
    });

    return () => motion.revert();
  }, [fromSequence]);

  return (
    <section
      ref={sectionRef}
      id="work-experience"
      aria-labelledby="work-experience-title"
      dir="rtl"
      className="w-full scroll-mt-24 bg-brand-navy px-6 py-16 text-white sm:px-10 sm:py-24 lg:px-16 xl:px-24"
    >
      <div className="mx-auto max-w-7xl border-t border-white/10 pt-8 md:pt-12">
        <h2
          id="work-experience-title"
          data-experience-title
          className="font-rezvan text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl"
        >
          تجربه‌های کاری
        </h2>

        <div data-experience-list className="relative mt-8 md:mt-12">
          <div aria-hidden="true" className="pointer-events-none absolute start-5 top-5 bottom-8 w-px bg-white/10 sm:start-6 sm:top-6">
            <span data-experience-progress className="absolute inset-0 bg-[#55E6E6]" />
          </div>
          <ul>
            {workExperience.map(({ id, title, company, period, desc, icon: Icon }) => (
              <li
                key={id}
                data-experience-entry
                className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-x-4 pb-8 last:pb-0 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-x-6 md:pb-10"
              >
                <span
                  data-experience-marker
                  aria-hidden="true"
                  className="relative z-10 grid size-10 place-items-center rounded-full border border-white/10 bg-brand-navy text-[#55E6E6] sm:size-12"
                >
                  <Icon className="size-4 sm:size-5" />
                </span>
                <div className="grid gap-2 border-b border-white/10 pb-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8 md:pb-7">
                  <div data-experience-copy>
                    <h3 className="font-vazirmatn text-lg font-bold md:text-xl">
                      <bdi>{company || title}</bdi>
                    </h3>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-5 text-slate-400 md:text-sm">
                      {company && (
                        <>
                          <span className="text-slate-200">{title}</span>
                          {period && <span aria-hidden="true">·</span>}
                        </>
                      )}
                      {period && <span>{period}</span>}
                    </p>
                  </div>
                  <p data-experience-copy className="max-w-prose font-vazirmatn text-sm leading-7 text-slate-300 md:text-base md:leading-8">
                    {desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
