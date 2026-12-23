import localFont from "next/font/local";

export const vazirmatn = localFont({
  src: "../public/fonts/Vazirmatn-Regular.woff2",
  variable: "--font-vazirmatn",
  weight: "400",
  style: "normal",
  display: "swap",
  preload: false,
});

export const rezvan = localFont({
  src: "../public/fonts/rezvan.woff2",
  variable: "--font-rezvan",
  weight: "400",
  style: "normal",
  display: "swap",
  preload: false,
});
