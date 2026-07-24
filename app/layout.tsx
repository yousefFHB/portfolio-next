import type { Metadata } from "next";
import { atila, btitr, mosalas, pen, rezvan, vazirmatn } from "./font";
import PageTransition from "@/app/page-transition";
import Footer from "@/components/footer/Footer";
import SiteNav from "@/components/navbar/SiteNav";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "یوسف فرح بخش | توسعه‌دهنده فرانت‌اند (Frontend Developer)",
    template: "%s | یوسف فرح بخش",
  },
  description:
    "پورتفولیو و نمونه کارهای یوسف فرح بخش، توسعه‌دهنده فرانت‌اند مسلط به React, Next.js, TypeScript, GSAP و طراحی رابط‌های کاربری مدرن و واکنش‌گرا.",
  keywords: [
    "یوسف فرح بخش",
    "Yousef Farahbakhsh",
    "توسعه‌دهنده فرانت‌اند",
    "Frontend Developer",
    "برنامه‌نویس React",
    "برنامه‌نویس Next.js",
    "توسعه‌دهنده وب",
    "پورتفولیو",
    "TypeScript",
    "GSAP",
  ],
  authors: [{ name: "یوسف فرح بخش" }],
  creator: "یوسف فرح بخش",
  publisher: "یوسف فرح بخش",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "یوسف فرح بخش | توسعه‌دهنده فرانت‌اند",
    description:
      "پورتفولیو و نمونه کارهای یوسف فرح بخش، توسعه‌دهنده فرانت‌اند مسلط به React, Next.js و TypeScript.",
    url: "https://youseffarahbakhsh.com",
    siteName: "پورتفولیو یوسف فرح بخش",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/Logo.webp",
        width: 500,
        height: 500,
        alt: "لوگوی یوسف فرح بخش",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "یوسف فرح بخش | توسعه‌دهنده فرانت‌اند",
    description:
      "پورتفولیو و نمونه کارهای یوسف فرح بخش، توسعه‌دهنده فرانت‌اند مسلط به React, Next.js و TypeScript.",
    images: ["/Logo.webp"],
  },
  icons: {
    icon: [
      {
        url: "/Logo.webp",
        type: "image/webp",
      },
    ],
    apple: "/Logo.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      className={`${vazirmatn.variable} ${btitr.variable} ${mosalas.variable} ${rezvan.variable} ${atila.variable} ${pen.variable} h-full antialiased dark`}
    >
      <body className="min-h-screen flex flex-col">
        <SiteNav />
        <main>
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
