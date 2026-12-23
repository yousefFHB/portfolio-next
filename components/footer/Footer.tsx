import Link from "next/link";
import { FaLocationArrow } from "react-icons/fa6";
import { socialLinks } from "@/data";

const quickLinks = [
  { label: "خانه", href: "/" },
  { label: "پروژه‌ها", href: "/project" },
  { label: "درباره من", href: "/about" },
  { label: "تماس", href: "mailto:youseffhbcc@gmail.com" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      dir="rtl"
      className="relative z-50 border-t border-white/10 bg-brand-navy font-vazirmatn text-white"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
        <div className="flex flex-col items-center text-center">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-slate-400">
            Contact
          </p>
          <h2 className="mt-4 max-w-2xl text-2xl font-bold leading-[1.35] text-white sm:text-3xl md:text-4xl">
            آماده‌ای حضور دیجیتال خودت را حرفه‌ای‌تر کنی؟
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 md:text-base md:leading-8">
            برای همکاری، ساخت پروژه جدید یا گفتگو درباره فرانت‌اند، خوشحال
            می‌شوم ازت بشنوم.
          </p>
          <a
            href="mailto:youseffhbcc@gmail.com"
            className="group mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-100 px-6 text-sm font-semibold text-brand-navy transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
          >
            شروع گفتگو
            <FaLocationArrow className="text-xs transition-transform duration-200 group-hover:-translate-x-0.5" />
          </a>
        </div>

        <div className="mt-14 grid gap-10 border-t border-white/10 pt-10 text-center md:grid-cols-3 md:text-right">
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-white">یوسف فرح بخش</h3>
            <p className="mx-auto max-w-xs text-sm leading-7 text-slate-400 md:mx-0">
              توسعه‌دهنده فرانت‌اند، متمرکز بر React، Next.js و رابط‌های مدرن،
              سریع و واکنش‌گرا.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-slate-200">دسترسی سریع</h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-slate-200">
              شبکه‌های اجتماعی
            </h4>
            <div className="flex justify-center gap-2.5 md:justify-start">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-colors duration-200 hover:border-white/25 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  <Icon className="text-base" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-500">
          © {currentYear} یوسف فرح بخش — تمامی حقوق محفوظ است.
        </div>
      </div>
    </footer>
  );
}
