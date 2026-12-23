import Link from "next/link";
import MagicButton from "@/components/ui/MagicButton";
import { FaLocationArrow } from "react-icons/fa6";

export default function NotFound() {
  return (
    <div
      dir="rtl"
      className="relative flex min-h-[75vh] w-full flex-col items-center justify-center bg-brand-navy px-6 text-center font-vazirmatn text-white"
    >
      <div className="relative z-10 flex max-w-md flex-col items-center gap-5">
        <p className="font-mono text-xs uppercase tracking-[0.26em] text-slate-500">
          Error
        </p>
        <h1 className="font-mono text-7xl font-bold tracking-tight text-white/95 md:text-8xl">
          404
        </h1>
        <div className="h-px w-16 bg-white/20" />
        <h2 className="text-xl font-bold text-white md:text-2xl">
          صفحه مورد نظر یافت نشد
        </h2>
        <p className="text-sm leading-7 text-slate-400">
          صفحه‌ای که به دنبال آن هستید وجود ندارد یا آدرس آن تغییر کرده است.
        </p>

        <Link href="/" className="mt-2">
          <MagicButton
            title="بازگشت به صفحه اصلی"
            icon={<FaLocationArrow className="text-xs" />}
            position="right"
          />
        </Link>
      </div>
    </div>
  );
}
