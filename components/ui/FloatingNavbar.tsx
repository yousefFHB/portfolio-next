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
        group flex cursor-pointer items-center justify-center gap-1.5
        rounded-lg
        border border-white/15
        bg-dark-orange
        px-3.5 py-2
        text-sm font-medium text-white
        transition-colors duration-200
        hover:bg-[#a81e00]
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-white/50
        focus-visible:ring-offset-2
        focus-visible:ring-offset-[#000233]
      "
    >
      <CgGitFork className="text-[16px] text-white transition-transform duration-200 group-hover:rotate-12" />
      <AiFillStar className="text-[15px] text-white transition-transform duration-200 group-hover:scale-105" />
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
            "#001B44",
            "#002F49",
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
          top-4
          z-[5000]
          mx-auto

          hidden
          w-auto
          max-w-4xl
          items-center

          rounded-xl

          backdrop-blur-xl

          md:inset-x-6
          md:top-6
          md:flex
          md:px-5
          md:py-2.5

          lg:px-6
          transition-colors
          duration-200
        `,
          isAboutPage
            ? "border border-white/15 bg-[#000233]/90 shadow-[0_8px_24px_rgba(0,2,51,0.28)]"
            : "border border-white/10 bg-[#050817]/70 shadow-[0_6px_20px_rgba(0,0,0,0.2)]",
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
                  width={96}
                  height={96}
                  priority
                  className="
                    h-9
                    w-auto
                    object-contain

                    transition-opacity
                    duration-200

                    group-hover:opacity-85

                    md:h-10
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
              {navItems.map((navItem, idx) => {
                const isActive =
                  navItem.link === "/"
                    ? pathname === "/"
                    : pathname === navItem.link ||
                      pathname?.startsWith(`${navItem.link}/`);
                return (
                  <Link
                    key={`${navItem.link}-${idx}`}
                    href={navItem.link}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      `
                      group
                      relative
                      flex
                      items-center
                      gap-1.5
                      rounded-md
                      px-1
                      py-1

                      whitespace-nowrap

                      transition-colors
                      duration-200

                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-white/40
                    `,
                      isActive
                        ? "text-white"
                        : "text-neutral-300 hover:text-white"
                    )}
                  >
                    <span className="font-vazirmatn text-sm font-medium">
                      {navItem.name}
                    </span>

                    {navItem.icon && (
                      <span
                        className={cn(
                          "transition-transform duration-200 group-hover:-translate-y-0.5",
                          isActive ? "opacity-100" : "opacity-75 group-hover:opacity-100"
                        )}
                      >
                        {navItem.icon}
                      </span>
                    )}

                    {/* Active / Hover underline */}
                    <span
                      className={cn(
                        `
                        absolute
                        -bottom-0.5
                        right-0

                        h-px

                        bg-white

                        transition-all
                        duration-200
                      `,
                        isActive ? "w-full opacity-90" : "w-0 opacity-60 group-hover:w-full"
                      )}
                    />
                  </Link>
                );
              })}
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

