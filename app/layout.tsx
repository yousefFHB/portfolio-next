import type { Metadata } from "next";
import { atila, btitr, mosalas, pen, rezvan, vazirmatn } from "./font";
import { ThemeProvider } from "@/app/provider";
import PageTransition from "@/app/page-transition";
import SiteNav from "@/components/navbar/SiteNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yousef farahbakhsh portfolio",
  description: "Modern & Minimalist portfolio",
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
      className={`${vazirmatn.variable} ${btitr.variable} ${mosalas.variable} ${rezvan.variable} ${atila.variable} ${pen.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <SiteNav />
          <PageTransition>{children}</PageTransition>
        </ThemeProvider>
      </body>
    </html>
  );
}
