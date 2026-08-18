import type { Metadata } from "next";
import { atila, btitr, mosalas, pen, rezvan, vazirmatn } from "./font";
import PageTransition from "@/app/page-transition";
import Footer from "@/components/footer/Footer";
import SiteNav from "@/components/navbar/SiteNav";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Yousef Farahbakhsh",
  alternateName: "یوسف فرح بخش",
  url: "https://yousef-fhb.ir",
  image: "https://yousef-fhb.ir/images/profile.webp",
  jobTitle: "Full Stack MERN Developer",
  knowsAbout: [
    "React",
    "Next.js",
    "Node.js",
    "MongoDB",
    "JavaScript",
    "TypeScript",
    "Tailwind CSS"
  ],
  sameAs: [
    "https://github.com/yousefFHB",
    "https://linkedin.com/in/yousef-farahbakhsh"
  ]
};

export const metadata: Metadata = {
  metadataBase: new URL("https://yousef-fhb.ir"),
  title: {
    default: "یوسف فرح بخش | توسعه‌دهنده فول استک (Full-Stack Developer)",
    template: "%s | یوسف فرح بخش",
  },
  description:
    "پورتفولیو و نمونه کارهای یوسف فرح بخش، توسعه‌دهنده فول استک مسلط به MERN Stack (React, Node.js, Express, MongoDB) و طراحی رابط‌های کاربری مدرن و واکنش‌گرا.",
  keywords: [
    "یوسف فرح بخش",
    "Yousef Farahbakhsh",
    "توسعه‌دهنده فول استک",
    "Full-Stack Developer",
    "توسعه‌دهنده فرانت‌اند",
    "توسعه‌دهنده بک‌اند",
    "MERN Stack",
    "برنامه‌نویس React",
    "برنامه‌نویس Node.js",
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
    title: "Yousef Farahbakhsh",
    description:
      "پورتفولیو و نمونه کارهای یوسف فرح بخش، توسعه‌دهنده فول استک مسلط به MERN Stack و طراحی رابط کاربری.",
    url: "https://yousef-fhb.ir",
    siteName: "Yousef Farahbakhsh",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/images/profile.webp",
        width: 1200,
        height: 630,
        alt: "Yousef Farahbakhsh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yousef Farahbakhsh | توسعه‌دهنده فول استک",
    description:
      "پورتفولیو و نمونه کارهای یوسف فرح بخش، توسعه‌دهنده فول استک مسلط به MERN Stack و طراحی رابط کاربری.",
    images: ["/images/profile.webp"],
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
      className={cn("h-full", "antialiased", "dark", vazirmatn.variable, btitr.variable, mosalas.variable, rezvan.variable, atila.variable, pen.variable, "font-sans", geist.variable)}
    >
      <body className="min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />
        <SmoothScroll>
          <SiteNav />
          <main>
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
