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
      className="relative w-full overflow-hidden px-6 py-16 font-vazirmatn text-[#181511] sm:px-10 md:py-20 lg:px-16"
    >
      {/* Top divider */}
      <div className="absolute inset-x-0 top-0 h-px bg-[#181511]/10" />

      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="contact-heading mb-10 text-center md:mb-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#EA580C]">
            ارتباط با من
          </p>
          <h2 className="mt-3 font-rezvan text-3xl font-bold leading-[1.25] text-[#181511] md:text-4xl">
            راه‌های تماس
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#5A5247] md:text-base">
            برای همکاری، مشاوره یا هر سوالی، از طریق راه‌های زیر می‌توانید با
            من در ارتباط باشید.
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
                className="contact-card group relative overflow-hidden rounded-2xl border border-[#181511]/10 bg-white/85 p-5 transition-colors duration-200 hover:border-[#EA580C]/40 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]/40"
              >
                {/* Icon */}
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#EA580C]/10 text-lg text-[#EA580C] transition-colors duration-200 group-hover:bg-[#EA580C] group-hover:text-white">
                  <Icon />
                </div>

                {/* Label */}
                <p className="text-xs font-semibold text-[#786F62]">
                  {item.label}
                </p>

                {/* Value */}
                <p
                  dir="ltr"
                  className="mt-1 text-right text-sm font-medium text-[#181511]"
                >
                  {item.value}
                </p>

                {/* Hover arrow */}
                <div className="absolute left-5 top-5 text-[#EA580C] opacity-0 transition-all duration-200 group-hover:-translate-x-0.5 group-hover:opacity-100">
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
        <div className="mt-6 flex flex-col items-center justify-between gap-6 rounded-2xl border border-[#181511]/10 bg-white/85 px-6 py-5 sm:flex-row">
          {/* Location */}
          <div className="flex items-center gap-3 text-[#181511]">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EA580C]/10 text-lg text-[#EA580C]">
              <FaLocationDot />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#786F62]">
                موقعیت
              </p>
              <p className="text-sm font-medium text-[#181511]">
                ایران، مشهد
              </p>
            </div>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-2.5">
            {socialLinks.map((link, i) => {
              const Icon = link.icon;
              return (
                <a
                  key={i}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="social-link flex h-10 w-10 items-center justify-center rounded-xl border border-[#181511]/12 bg-white text-base text-[#181511] transition-colors duration-200 hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]/40"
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
