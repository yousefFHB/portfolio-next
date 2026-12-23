"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import Link from "next/link";
import { AiFillStar } from "react-icons/ai";
import { CgGitFork } from "react-icons/cg";
import { cn } from "@/lib/utils";
import StaggeredMenu from "@/components/StaggeredMenu";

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
  const pathname = usePathname();
  const isAboutPage = pathname === "/about" || pathname?.startsWith("/about");

  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(true);
  const visibleRef = useRef(true);

  const mobileItems = useMemo(
    () =>
      navItems.map((item) => ({
        label: item.name,
        link: item.link,
        icon: item.icon,
      })),
    [navItems]
  );

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current !== "number") return;

    const direction =
      current - (scrollYProgress.getPrevious() ?? 0);

    const nextVisible = scrollYProgress.get() < 0.05 ? true : direction < 0;
    if (nextVisible !== visibleRef.current) {
      visibleRef.current = nextVisible;
      setVisible(nextVisible);
    }
  });

  const githubButton = (
    <button
      onClick={() =>
        window.open(
          "https://github.com/yousefFHB/portfolio-next.git",
          "_blank"
        )
      }
      aria-label="پروژه در گیت‌هاب (GitHub)"
      className="
        group flex cursor-pointer items-center justify-center gap-2
        rounded-xl
        border border-orange-400/60
        bg-dark-orange
        px-4 py-2.5
        text-[1.05em] font-bold text-white
        shadow-sm
        transition-all duration-300
        hover:-translate-y-0.5
        hover:bg-orange-700
        hover:shadow-lg
      "
    >
      <CgGitFork className="text-white transition-transform duration-300 group-hover:rotate-12" />
      <AiFillStar className="text-white transition-transform duration-300 group-hover:scale-110" />
    </button>
  );

  return (
    <>
      {/* =========================
          MOBILE NAVIGATION
      ========================== */}
      <div className="md:hidden font-vazirmatn">
        <StaggeredMenu
          isFixed={true}
          logoUrl="/Logo.webp"
          items={mobileItems}
          socialItems={[
            {
              label: "GitHub",
              link: "https://github.com/yousefFHB/portfolio-next.git",
            },
          ]}
          displaySocials={true}
          colors={[
            "#000233",
            "#002F49",
            "#934cce5e",
            "#a24dd386",
          ]}
          menuButtonColor={isAboutPage ? "#000233" : "#ffffff"}
          openMenuButtonColor="#000000"
          accentColor="#002F49"
        />
      </div>

      {/* =========================
          DESKTOP NAVIGATION
      ========================== */}
      <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={{
            y: visible ? 0 : -100,
            opacity: visible ? 1 : 0,
          }}
          transition={{
            duration: 0.25,
            ease: "easeOut",
          }}
          className={cn(
            `
            fixed
            inset-x-4
            top-5
            z-[5000]
            mx-auto

            hidden
            items-center

            rounded-2xl

            backdrop-blur-xl

            md:top-8
            md:flex
            md:min-w-[70vw]
            md:max-w-4/5
            md:px-6
            md:py-3

            lg:min-w-fit
            lg:px-8
            transition-colors
            duration-300
          `,
            isAboutPage
              ? "border border-white/15 bg-[#000233]/75 shadow-[0px_10px_35px_rgba(0,2,51,0.35)]"
              : "border border-white/10 bg-white/[0.08] shadow-[0px_8px_30px_rgba(0,0,0,0.12)]",
            className
          )}
        >
          <div
            dir="rtl"
            className="
              flex
              w-full
              items-center
              justify-between
              gap-8
            "
          >
            {/* =========================
                LOGO — RIGHT
            ========================== */}
            <div className="flex shrink-0 items-center">
              <Link
                href="/"
                aria-label="خانه"
                className="group flex items-center"
              >
                <Image
                  src="/Logo.webp"
                  alt="لوگوی یوسف فرح بخش"
                  width={120}
                  height={120}
                  priority
                  className="
                    h-11
                    w-auto
                    object-contain

                    brightness-110

                    transition-all
                    duration-300

                    group-hover:scale-110
                    group-hover:brightness-125

                    sm:h-12
                    md:h-14
                  "
                />
              </Link>
            </div>

            {/* =========================
                NAVIGATION — CENTER
            ========================== */}
            <nav
              aria-label="منوی اصلی"
              className="
                hidden
                flex-1
                items-center
                justify-center
                gap-7
                md:flex
              "
            >
              {navItems.map((navItem, idx) => (
                <Link
                  key={`${navItem.link}-${idx}`}
                  href={navItem.link}
                  className="
                    group
                    relative
                    flex
                    items-center
                    gap-1.5

                    whitespace-nowrap

                    text-neutral-200
                    transition-colors
                    duration-300

                    hover:text-white
                  "
                >
                  <span
                    className="
                      font-vazirmatn
                      text-sm
                      font-medium
                    "
                  >
                    {navItem.name}
                  </span>

                  {navItem.icon && (
                    <span
                      className="
                        transition-transform
                        duration-300
                        group-hover:-translate-y-0.5
                      "
                    >
                      {navItem.icon}
                    </span>
                  )}

                  {/* Hover underline */}
                  <span
                    className="
                      absolute
                      -bottom-1
                      right-0

                      h-[2px]
                      w-0

                      rounded-full
                      bg-white

                      transition-all
                      duration-300

                      group-hover:w-full
                    "
                  />
                </Link>
              ))}
            </nav>

            {/* =========================
                GITHUB — LEFT
            ========================== */}
            <div className="flex shrink-0 items-center">
              {githubButton}
            </div>
          </div>
        </motion.div>
    </>
  );
};

