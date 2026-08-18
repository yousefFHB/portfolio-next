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
  },
};

export default function ProjectPage() {
  return <ProjectShowcase />;
}
