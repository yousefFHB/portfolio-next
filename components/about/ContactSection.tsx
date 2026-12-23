"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contactItems, socialLinks } from "@/data";
import { FaLocationDot } from "react-icons/fa6";

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-heading",
        { y: 30, opacity: 0, filter: "blur(8px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".contact-card",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-card",
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".social-link",
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: ".social-link",
            start: "top 90%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      dir="rtl"
      className="relative font-vazirmatn w-full overflow-hidden px-4 py-24 text-[#181511] md:px-10 lg:px-12"
    >
      {/* Top divider */}
      <div className="absolute inset-x-0 top-0 h-px bg-[#181511]/10" />

      {/* Subtle background glow */}
      <div className="pointer-events-none absolute left-1/4 top-20 h-80 w-80 rounded-full bg-orange-400/10 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-10 right-1/4 h-64 w-64 rounded-full bg-amber-500/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="contact-heading mb-16 text-center">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.32em] text-[#EA580C]">
            ارتباط با من
          </p>
          <h2 className="mt-4 font-rezvan text-4xl font-black leading-tight text-[#181511] md:text-5xl">
            راه‌های تماس
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-[#5A5247]">
            برای همکاری، مشاوره یا هر سوالی، از طریق راه‌های زیر می‌تونید با من
            در ارتباط باشید.
          </p>
        </div>

        {/* Contact cards grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contactItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <a
                key={i}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  item.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="contact-card group relative overflow-hidden rounded-2xl border border-[#181511]/10 bg-white/70 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#EA580C]/40 hover:bg-white hover:shadow-md"
              >
                {/* Icon */}
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EA580C]/10 text-xl text-[#EA580C] transition-colors duration-300 group-hover:bg-[#EA580C] group-hover:text-white">
                  <Icon />
                </div>

                {/* Label */}
                <p className="text-xs font-semibold uppercase tracking-widest text-[#786F62]">
                  {item.label}
                </p>

                {/* Value */}
                <p
                  dir="ltr"
                  className="mt-1 text-sm font-medium text-[#181511]"
                >
                  {item.value}
                </p>

                {/* Hover arrow */}
                <div className="absolute left-5 top-6 text-[#EA580C] opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="rotate-180"
                  >
                    <path
                      d="M6 12L10 8L6 4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </a>
            );
          })}
        </div>

        {/* Bottom row: Location + Social links */}
        <div className="mt-10 flex flex-col items-center justify-between gap-8 rounded-2xl border border-[#181511]/10 bg-white/70 p-8 shadow-sm backdrop-blur-sm sm:flex-row">
          {/* Location */}
          <div className="flex items-center gap-3 text-[#181511]">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EA580C]/10 text-lg text-[#EA580C]">
              <FaLocationDot />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#786F62]">
                موقعیت
              </p>
              <p className="text-sm font-medium text-[#181511]">
                ایران، مشهد
              </p>
            </div>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((link, i) => {
              const Icon = link.icon;
              return (
                <a
                  key={i}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="social-link flex h-11 w-11 items-center justify-center rounded-xl border border-[#181511]/10 bg-white/80 text-lg text-[#181511] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
