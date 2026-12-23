import type { Metadata } from "next";
import WorkExperience from "@/components/experience/WorkExperience";
import AboutIntro from "@/components/about/AboutIntro";
import Grid from "@/components/Grid/Grid";
import ContactSection from "@/components/about/ContactSection";

export const metadata: Metadata = {
  title: "درباره من",
  description:
    "آشنایی با پیشینه کاری، مهارت‌های فنی، مسیر حرفه‌ای و تجربیات برنامه‌نویسی یوسف فرح‌بخش در حوزه وب و موبایل.",
  keywords: [
    "درباره یوسف فرح بخش",
    "بیوگرافی برنامه نویس",
    "مهارت های فرانت اند",
    "مهارت های بک اند",
    "About Yousef Farahbakhsh",
  ],
  alternates: {
    canonical: "https://yousef-fhb.ir/about/",
  },
  openGraph: {
    title: "درباره من | یوسف فرح‌بخش",
    description:
      "آشنایی با پیشینه کاری، مهارت‌های فنی، مسیر حرفه‌ای و تجربیات برنامه‌نویسی یوسف فرح‌بخش در حوزه وب و موبایل.",
    url: "https://yousef-fhb.ir/about/",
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
    title: "درباره من | یوسف فرح‌بخش",
    description:
      "آشنایی با پیشینه کاری، مهارت‌های فنی، مسیر حرفه‌ای و تجربیات برنامه‌نویسی یوسف فرح‌بخش در حوزه وب و موبایل.",
    images: ["/images/profile.webp"],
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen w-full bg-[#FEF0D5] text-[#181511]">
      <AboutIntro />
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 pb-20 md:px-10 lg:px-12">
        <Grid />
      </section>
      <ContactSection />
      <WorkExperience />
    </div>
  );
}
