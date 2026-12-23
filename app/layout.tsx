import type { Metadata } from "next";
import { rezvan, vazirmatn } from "./font";
import PageTransition from "@/app/page-transition";
import Footer from "@/components/footer/Footer";
import SiteNav from "@/components/navbar/SiteNav";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";
import { cn } from "@/lib/utils";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://yousef-fhb.ir/#person",
      name: "Yousef Farahbakhsh",
      alternateName: "یوسف فرح بخش",
      url: "https://yousef-fhb.ir/",
      image: "https://yousef-fhb.ir/images/profile.webp",
      jobTitle: "Full-Stack MERN Developer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mashhad",
        addressCountry: "IR",
      },
      knowsAbout: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "MERN Stack",
        "GSAP",
        "Tailwind CSS",
        "Full-Stack Development",
      ],
      sameAs: [
        "https://github.com/yousefFHB",
        "https://www.linkedin.com/in/yousef-farahbakhsh",
        "https://t.me/Yousef_fhb",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://yousef-fhb.ir/#website",
      url: "https://yousef-fhb.ir/",
      name: "Yousef Farahbakhsh",
      inLanguage: "fa-IR",
      publisher: { "@id": "https://yousef-fhb.ir/#person" },
    },
  ],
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
    title: "Yousef Farahbakhsh | توسعه‌دهنده فول استک",
    description:
      "پورتفولیو و نمونه کارهای یوسف فرح بخش، توسعه‌دهنده فول استک مسلط به MERN Stack و طراحی رابط کاربری.",
    url: "https://yousef-fhb.ir/",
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
    title: "Yousef Farahbakhsh | توسعه‌دهنده فول استک",
    description:
      "پورتفولیو و نمونه کارهای یوسف فرح بخش، توسعه‌دهنده فول استک مسلط به MERN Stack و طراحی رابط کاربری.",
    images: ["/images/profile.webp"],
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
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
      className={cn("h-full", "antialiased", "dark", vazirmatn.variable, rezvan.variable, "font-sans")}
    >
      <body className="min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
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
