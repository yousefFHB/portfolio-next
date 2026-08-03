import Link from "next/link";
import { FaLocationArrow } from "react-icons/fa6";
import { socialLinks } from "@/data";

const quickLinks = [
  { label: "خانه", href: "/" },
  { label: "پروژه ها", href: "/project" },
  { label: "درباره من", href: "/about" },
  { label: "تماس", href: "mailto:youseffhbcc@gmail.com" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      dir="rtl"
      className=" font-vazirmatn relative
    z-[9999]
    bg-brand-navy
    text-white"
    >
      <div
        className="absolute  inset-x-0 bottom-0 h-full opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-400/10 blur-3xl" />
      <div className="absolute bottom-0 right-10 h-72 w-72 rounded-full bg-purple/20 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 md:py-20 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <p className="text-sm font-bold uppercase tracking-[0.32em] text-slate-400">
            Contact
          </p>
          <h2 className="mt-5 max-w-3xl text-4xl font-black leading-tight md:text-6xl">
            آماده ای حضور دیجیتال خودت را حرفه ای تر کنی؟
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
            برای همکاری، ساخت پروژه جدید یا گفتگو درباره فرانت اند، خوشحال می
            شوم ازت بشنوم.
          </p>
          <a
            href="mailto:youseffhbcc@gmail.com"
            className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-slate-100 px-7 text-sm font-bold text-brand-navy transition hover:bg-white"
          >
            شروع گفتگو
            <FaLocationArrow />
          </a>
        </div>

        <div className="mt-16 grid gap-10 border-t border-white/10 pt-10 text-center md:grid-cols-3 md:text-right">
          <div className="space-y-4">
            <h3 className="text-2xl font-black text-white">یوسف فرح بخش</h3>
            <p className="mx-auto max-w-sm leading-8 text-slate-400 md:mx-0">
              توسعه دهنده فرانت اند، متمرکز بر React، Next.js، رابط های مدرن،
              سریع و واکنش گرا.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-bold text-blue-300">دسترسی سریع</h4>
            <ul className="space-y-2">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-bold text-blue-300">شبکه های اجتماعی</h4>
            <div className="flex justify-center gap-3 md:justify-end">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-slate-300 backdrop-blur transition hover:border-blue-300/40 hover:bg-blue-500/20 hover:text-white"
                >
                  <Icon className="text-lg" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-slate-500">
          © {currentYear} یوسف فرح بخش — تمامی حقوق محفوظ است.
        </div>
      </div>
    </footer>
  );
}
