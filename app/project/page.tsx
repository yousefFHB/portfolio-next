import type { Metadata } from "next";
import ProjectShowcase from "@/components/project/ProjectShowcase";

export const metadata: Metadata = {
  title: "پروژه‌ها و نمونه‌کارها",
  description:
    "مجموعه پروژه‌های فرانت‌اند، فول‌استک MERN، اپلیکیشن‌های موبایل React Native و تجربیات تعاملی یوسف فرح‌بخش.",
  keywords: [
    "پروژه‌های یوسف فرح بخش",
    "نمونه کار React",
    "نمونه کار Next.js",
    "پروژه React Native",
    "فول استک دولوپر",
    "Full-Stack Projects",
  ],
  alternates: {
    canonical: "https://yousef-fhb.ir/project/",
  },
  openGraph: {
    title: "پروژه‌ها و نمونه‌کارها | یوسف فرح‌بخش",
    description:
      "مجموعه پروژه‌های فرانت‌اند، فول‌استک MERN، اپلیکیشن‌های موبایل React Native و تجربیات تعاملی یوسف فرح‌بخش.",
    url: "https://yousef-fhb.ir/project/",
    siteName: "Yousef Farahbakhsh",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/images/profile.webp",
        width: 1233,
        height: 1811,
        alt: "Yousef Farahbakhsh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "پروژه‌ها و نمونه‌کارها | یوسف فرح‌بخش",
    description:
      "مجموعه پروژه‌های فرانت‌اند، فول‌استک MERN، اپلیکیشن‌های موبایل React Native و تجربیات تعاملی یوسف فرح‌بخش.",
    images: ["/images/profile.webp"],
  },
};

export default function ProjectPage() {
  return <ProjectShowcase />;
}
