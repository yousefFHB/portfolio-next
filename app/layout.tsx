import type { Metadata } from "next";
import { atila, btitr, mosalas, pen, rezvan, vazirmatn } from "./font";
import PageTransition from "@/app/page-transition";
import Footer from "@/components/footer/Footer";
import SiteNav from "@/components/navbar/SiteNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yousef farahbakhsh portfolio",
  description: "Modern & Minimalist portfolio",
  icons: {
    icon: [
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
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
      lang="en"
      suppressHydrationWarning
      className={`${vazirmatn.variable} ${btitr.variable} ${mosalas.variable} ${rezvan.variable} ${atila.variable} ${pen.variable} h-full antialiased dark`}
    >
      <body className="min-h-screen flex flex-col ">
        <SiteNav />
        <main>
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
