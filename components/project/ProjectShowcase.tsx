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
          { y: 90, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              end: "top 52%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} dir="rtl" className="bg-brand-navy font-vazirmatn text-white">
      <section
        ref={heroRef}
        className="relative isolate min-h-[78vh] overflow-hidden px-4 pb-20 pt-36 md:px-10 lg:px-12"
      >
        <div className="projects-grid-bg absolute inset-0 -z-10 opacity-35">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.09) 1px, transparent 1px)",
              backgroundSize: "52px 52px",
            }}
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_70%_18%,rgba(226,232,240,0.22),transparent_28%),radial-gradient(circle_at_15%_80%,rgba(147,76,206,0.28),transparent_30%),linear-gradient(145deg,#000233_0%,#050722_62%,#d9dde7_170%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-brand-navy to-transparent" />

        <div className="mx-auto py-4 gap-10 flex min-h-[56vh] max-w-7xl flex-col justify-end">
          <p className="projects-eyebrow  text-sm font-bold uppercase tracking-[0.32em] text-slate-300">
            Selected Work
          </p>
          <h1
            dir="rtl"
            className="mt-6 flex flex-wrap gap-x-5  text-left  text-[clamp(4rem,13vw,12rem)] font-rezvan uppercase leading-[0.82] tracking-tight text-slate-100"
          >
            {["آرشیو", "پروژه ها"].map((word) => (
              <span key={word} className="projects-title-word inline-block">
                {word}
              </span>
            ))}
          </h1>
          <p className="projects-hero-copy mt-8 max-w-3xl text-pretty text-lg leading-9 text-slate-300 md:text-xl">
            مجموعه ای از پروژه های فرانت اند، داشبورد، فروشگاه و تجربه های
            تعاملی که با تمرکز روی طراحی تمیز، حرکت نرم و ساختار قابل توسعه
            ساخته شده اند.
          </p>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 pb-28 md:px-10 lg:px-12">
        <div className="grid gap-8">
          {projectShowcase.map((project, index) => {
            const posterSrc =
              typeof project.image === "string"
                ? project.image
                : project.image?.src;

            return (
              <article
                key={project.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] p-4 backdrop-blur-xl md:grid md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-6 md:p-5 lg:p-6"
              >
                <div
                  className={`absolute inset-0 -z-10 bg-gradient-to-br ${project.accent} opacity-20 transition duration-500 group-hover:opacity-30`}
                />
                <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/25">
                  <div className="aspect-[16/10] w-full">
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
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#050722]/75 px-4 py-3 text-xs text-slate-200 backdrop-blur-xl">
                    <span dir="ltr">{project.previewLabel}</span>
                    <span>{project.status}</span>
                  </div>
                </div>

              <div className="flex flex-col p-2 pt-6 md:p-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">
                    {project.category}
                  </span>
                  <span className="text-sm text-slate-400">
                    {String(project.id).padStart(2, "0")}
                  </span>
                </div>

                <h2 className="mt-5 text-3xl font-black leading-tight text-white md:text-4xl lg:text-5xl">
                  {project.title}
                </h2>
                <p className="mt-5 text-base leading-8 text-slate-300">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <ul className="mt-7 space-y-3 text-sm leading-7 text-slate-300">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-3">
                      <FiArrowUpLeft className="mt-1 shrink-0 text-slate-100" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href={project.repoLink}
                    target="_blank"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-slate-100 px-6 text-sm font-bold text-brand-navy transition hover:bg-white"
                  >
                    <FaGithub />
                    Repository
                  </Link>
                  {project.liveLink ? (
                    <Link
                      href={project.liveLink}
                      target="_blank"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-6 text-sm font-bold text-white transition hover:bg-white/10"
                    >
                      Live Preview
                      <FiExternalLink />
                    </Link>
                  ) : null}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  </div>
);
}
