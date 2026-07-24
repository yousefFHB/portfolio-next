"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import Link from "next/link";
import { AiFillStar } from "react-icons/ai";
import { CgGitFork } from "react-icons/cg";
import { FiMenu, FiX } from "react-icons/fi";
import { cn } from "@/lib/utils";

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: React.ReactNode;
  }[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(true);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current !== "number") return;

    const direction = current - (scrollYProgress.getPrevious() ?? 0);
    if (scrollYProgress.get() < 0.05) {
      setVisible(true);
      return;
    }

    setVisible(direction < 0);
    if (direction > 0) setOpen(false);
  });

  const githubButton = (
    <button
      onClick={() =>
        window.open("https://github.com/yousefFHB/Portfolio-react.git", "_blank")
      }
      aria-label="پروژه در گیت‌هاب (GitHub)"
      className="group flex items-center justify-center gap-2 rounded-2xl border border-orange-400 bg-dark-orange px-4 py-2.5 text-[1.1em] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-700 hover:shadow-lg"
    >
      <CgGitFork className="text-white" />
      <AiFillStar className="text-white" />
    </button>
  );

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 1, y: 0 }}
        animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className={cn(
          "fixed inset-x-4 top-5 z-[5000] mx-auto flex max-w-[calc(100vw-2rem)] items-center  rounded-2xl bg-white/10 px-4 py-3 shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] backdrop-blur-md md:top-10 md:max-w-4/5 md:min-w-[70vw] md:px-10 lg:min-w-fit",
          className,
        )}
      >
        {/* Flex layout for RTL: [Logo] [Nav Links] [GitHub / Mobile Menu] */}
        <div dir="rtl" className="relative flex w-full items-center justify-between gap-4">

          {/* Logo (RTL Start / Right side) */}
          <div className="flex shrink-0 items-center">
            <Link href="/" onClick={() => setOpen(false)} aria-label="خانه">
              <Image
                src="/Logo.webp"
                alt="لوگوی یوسف فرح بخش"
                width={120}
                height={120}
                priority
                className="h-12 w-auto object-contain brightness-110 transition-all duration-300 hover:scale-105 hover:brightness-125 sm:h-14 md:h-16"
              />
            </Link>
          </div>

          {/* Nav items (Center - desktop only) */}
          <div className="hidden items-center gap-6 md:flex">
            {navItems.map((navItem, idx) => (
              <Link
                key={`link=${idx}`}
                href={navItem.link}
                className="relative flex items-center space-x-1 text-neutral-600 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-white after:transition-all hover:text-neutral-500 hover:after:w-full dark:text-neutral-50 dark:hover:text-neutral-300"
              >
                <span className="text-sm font-medium">{navItem.name}</span>
                <span>{navItem.icon}</span>
              </Link>
            ))}
          </div>

          {/* GitHub Button / Mobile Menu Toggle (RTL End / Left side) */}
          <div className="flex shrink-0 items-center justify-end">
            <div className="hidden md:block">{githubButton}</div>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white md:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={open}
            >
              {open ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>

          {/* Mobile dropdown menu */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.18 }}
                className="absolute left-0 right-0 top-[calc(100%+0.75rem)] rounded-2xl border border-white/10 bg-[#070a2a]/95 p-3 shadow-2xl backdrop-blur-xl md:hidden"
              >
                <div className="flex flex-col gap-1">
                  {navItems.map((navItem, idx) => (
                    <Link
                      key={`mobile-link=${idx}`}
                      href={navItem.link}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      <span>{navItem.name}</span>
                      <span>{navItem.icon}</span>
                    </Link>
                  ))}
                  <div className="mt-2" onClick={() => setOpen(false)}>
                    {githubButton}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
