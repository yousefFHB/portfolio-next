"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CinematicHero() {
  return (
    <>
      <HeroSection />
    </>
  );
}

function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const titleRef = useRef<(HTMLHeadingElement | null)[]>([]);
  const bgTextRef = useRef<(HTMLHeadingElement | null)[]>([]);

  useEffect(() => {
    if (!heroRef.current || !imageRef.current) {
      return;
    }

    const hero = heroRef.current;
    const image = imageRef.current;

    const ctx = gsap.context(() => {
      // INITIAL LOAD ANIMATION
      const tl = gsap.timeline();

      tl.from(titleRef.current, {
        y: 120,
        opacity: 0,
        stagger: 0.08,
        duration: 1.2,
        ease: "power4.out",
      });

      tl.from(
        image,
        {
          scale: 1.2,
          opacity: 0,
          y: 80,
          rotate: 2,
          duration: 1.4,
          ease: "power4.out",
        },
        "-=1"
      );

      tl.from(
        ".hero-subtitle",
        {
          opacity: 0,
          y: 30,
          duration: 1,
        },
        "-=0.8"
      );

      // PARALLAX TEXT
      gsap.to(bgTextRef.current, {
        yPercent: -40,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // IMAGE SCROLL EFFECT
      gsap.to(image, {
        scale: 1.15,
        y: -100,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // HERO PIN
      ScrollTrigger.create({
        trigger: hero,
        start: "top top",
        end: "+=1200",
        pin: true,
        scrub: 1,
      });

      // TEXT SPLIT EFFECT
      gsap.to(".left-text", {
        x: -200,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".right-text", {
        x: 200,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, hero);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-black text-white overflow-hidden">
      {/* HERO */}
      <section
        ref={heroRef}
        className="relative h-screen w-full overflow-hidden flex items-center justify-center"
      >
        {/* BACKGROUND GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />

        {/* GRID */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

        {/* GLOW */}
        <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/20 blur-[140px]" />

        {/* BACKGROUND HUGE TEXT */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
          <h1
            ref={(el) => {
              bgTextRef.current[0] = el;
            }}
            className="left-text text-[18vw] md:text-[14vw] font-black uppercase tracking-[-0.08em] text-white/5 leading-none"
          >
            YOUSEF
          </h1>

          <h1
            ref={(el) => {
              bgTextRef.current[1] = el;
            }}
            className="right-text text-[18vw] md:text-[14vw] font-black uppercase tracking-[-0.08em] text-white/5 leading-none"
          >
            CREATIVE
          </h1>
        </div>

        {/* FOREGROUND CONTENT */}
        <div className="relative z-20 flex w-full max-w-7xl items-center justify-between px-6 md:px-12">
          {/* LEFT SIDE */}
          <div className="max-w-xl">
            <div className="overflow-hidden">
              <h2
                ref={(el) => {
                  titleRef.current[0] = el;
                }}
                className="text-5xl md:text-8xl font-black uppercase leading-none"
              >
                FRONTEND
              </h2>
            </div>

            <div className="overflow-hidden">
              <h2
                ref={(el) => {
                  titleRef.current[1] = el;
                }}
                className="text-5xl md:text-8xl font-black uppercase leading-none text-orange-400"
              >
                DEVELOPER
              </h2>
            </div>

            <div className="overflow-hidden mt-4">
              <p className="hero-subtitle text-zinc-400 text-lg md:text-xl max-w-md leading-relaxed">
                Building cinematic digital experiences with GSAP,
                Three.js, and modern frontend technologies.
              </p>
            </div>
          </div>

          {/* IMAGE */}
          <div className="relative hidden md:flex items-center justify-center">
            {/* IMAGE GLOW */}
            <div className="absolute h-[500px] w-[500px] rounded-full bg-orange-500/20 blur-[120px]" />

            <img
              ref={imageRef}
              src="/me.png"
              alt="Portrait"
              className="relative z-10 h-[85vh] object-contain drop-shadow-[0_20px_60px_rgba(0,0,0,0.8)]"
            />
          </div>
        </div>

        {/* FLOATING ELEMENTS */}
        <div className="absolute top-24 right-20 h-3 w-3 rounded-full bg-orange-400 animate-pulse" />
        <div className="absolute bottom-24 left-20 h-2 w-2 rounded-full bg-white/70 animate-pulse" />
      </section>

      {/* SECOND SECTION */}
      <section className="min-h-screen bg-zinc-950 px-6 py-32 md:px-12 flex items-center">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-orange-400 uppercase tracking-[0.3em] mb-6">
              About Me
            </p>

            <h2 className="text-5xl md:text-7xl font-black leading-none mb-8">
              Creating immersive digital experiences.
            </h2>
          </div>

          <div>
            <p className="text-zinc-400 text-lg leading-relaxed">
              I build modern cinematic interfaces with smooth motion,
              interactive storytelling, and immersive frontend experiences
              using GSAP, Three.js, and React.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
