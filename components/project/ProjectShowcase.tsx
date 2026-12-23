"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { FaGithub } from "react-icons/fa6";
import { FiArrowUpLeft, FiExternalLink } from "react-icons/fi";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projectShowcase } from "@/data";

gsap.registerPlugin(ScrollTrigger);

function ProjectVideoPlayer({
  src,
  poster,
  title,
  priority = false,
}: {
  src: string;
  poster?: string;
  title: string;
  priority?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;

    const tryPlay = () => {
      if (video.preload === "none") {
        video.preload = "metadata";
      }
      video.play().catch(() => {
        // Autoplay may be deferred until user interaction
      });
    };

    if (typeof IntersectionObserver === "undefined") {
      tryPlay();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            tryPlay();
          } else {
            video.pause();
          }
        }
      },
      { rootMargin: "200px 0px" }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      className="h-full w-full object-contain"
      poster={poster}
      muted
      loop
      playsInline
      preload={priority ? "metadata" : "none"}
      aria-label={title}
    >
      <source src={src} type="video/webm" />
      Your browser does not support the video tag.
    </video>
  );
}

export default function ProjectShowcase() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(
          ".projects-eyebrow",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
        )
        .fromTo(
          ".projects-title-word",
          { y: 80, opacity: 0, filter: "blur(14px)" },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1,
            stagger: 0.08,
          },
          "-=0.25",
        )
        .fromTo(
          ".projects-hero-copy",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75 },
          "-=0.45",
        );

      gsap.to(".projects-grid-bg", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      cardRefs.current.forEach((card) => {
        if (!card) return;

        gsap.fromTo(
          card,
          { y: 40, opacity: 0, scale: 0.985 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "top 58%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} data-native-scroll dir="rtl" className="bg-brand-navy font-vazirmatn text-white">
      <section
        ref={heroRef}
        className="relative isolate min-h-[50vh] overflow-hidden px-6 pb-14 pt-32 sm:px-10 md:pb-16 md:pt-36 lg:px-16"
      >
        <div className="projects-grid-bg absolute inset-0 -z-10 opacity-[0.08]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_20%,rgba(148,163,184,0.12),transparent_38%),linear-gradient(180deg,#000233_0%,#05081A_100%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-brand-navy to-transparent" />

        <div className="mx-auto flex max-w-6xl flex-col justify-end gap-5 pt-8">
          <p className="projects-eyebrow font-mono text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
            Selected Work
          </p>
          <h1
            dir="rtl"
            className="projects-title-wrap flex flex-wrap gap-x-4 text-right font-rezvan text-4xl font-bold leading-[1.2] tracking-tight text-slate-100 sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {["آرشیو", "پروژه‌ها"].map((word) => (
              <span key={word} className="projects-title-word inline-block">
                {word}
              </span>
            ))}
          </h1>
          <p className="projects-hero-copy max-w-2xl text-pretty text-sm leading-7 text-slate-300 md:text-base md:leading-8">
            مجموعه‌ای از پروژه‌های فرانت‌اند، داشبورد، فروشگاه و تجربه‌های
            تعاملی که با تمرکز روی طراحی تمیز، حرکت نرم و ساختار قابل توسعه
            ساخته شده‌اند.
          </p>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-24 sm:px-10 lg:px-16">
        <div className="grid gap-6 md:gap-8">
          {projectShowcase.map((project, index) => {
            const posterSrc =
              typeof project.image === "string"
                ? project.image
                : project.image?.src;

            const hasMedia = Boolean(project.video || posterSrc);

            return (
              <article
                key={project.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.045] ${hasMedia ? "p-4 md:grid md:grid-cols-[1.08fr_0.92fr] md:items-center md:gap-6 md:p-5 lg:gap-8 lg:p-6" : "px-5 py-6 sm:px-7 md:px-9 md:py-8"}`}
              >
                <div
                  className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br ${project.accent} opacity-[0.06] transition-opacity duration-300 group-hover:opacity-[0.1]`}
                />
                {hasMedia ? (
                  <div className="overflow-hidden rounded-xl border border-white/10 bg-[#04071A]">
                    <div className="aspect-[16/10] w-full bg-black/30">
                      {project.video ? (
                        <ProjectVideoPlayer
                          src={project.video}
                          poster={posterSrc}
                          title={project.title}
                          priority={index === 0}
                        />
                      ) : (
                        <Image
                          src={project.image}
                          alt={project.title}
                          className="h-full w-full object-contain"
                          sizes="(min-width: 768px) 55vw, 100vw"
                          priority={index < 2}
                        />
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#04071A] px-4 py-2.5 text-xs text-slate-300">
                      <span dir="ltr" className="font-mono text-[11px] text-slate-400">
                        {project.previewLabel}
                      </span>
                      <span className="shrink-0 text-slate-200">{project.status}</span>
                    </div>
                  </div>
                ) : (
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${project.accent}`}
                  />
                )}

                <div className={hasMedia ? "flex flex-col p-1 pt-5 md:p-2" : "min-w-0"}>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-slate-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h2 className="mt-3 text-2xl font-bold leading-[1.3] text-white md:text-3xl">
                    {project.title}
                  </h2>
                  {"role" in project && project.role && (
                    <p className="mt-1 text-sm font-medium text-slate-200">
                      {project.role}
                    </p>
                  )}
                  <p className="mt-3 max-w-prose text-sm leading-7 text-slate-300 md:text-[15px] md:leading-7">
                    {project.description}
                  </p>

                  {project.stack.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}

                  {project.highlights.length > 0 && (
                    <ul className="mt-5 space-y-2 text-sm leading-6 text-slate-300">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <FiArrowUpLeft className="mt-1 shrink-0 text-slate-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {(project.repoLink || project.liveLink) && (
                    <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                      {project.repoLink && (
                        <Link
                          href={project.repoLink}
                          target="_blank"
                          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-100 px-5 text-sm font-semibold text-brand-navy transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                        >
                          <FaGithub />
                          Repository
                        </Link>
                      )}
                      {project.liveLink && (
                        <Link
                          href={project.liveLink}
                          target="_blank"
                          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/15 px-5 text-sm font-semibold text-white transition-colors duration-200 hover:border-white/30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                        >
                          Live Preview
                          <FiExternalLink />
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
