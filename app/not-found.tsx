import Link from "next/link";
import MagicButton from "@/components/ui/MagicButton";
import { FaLocationArrow } from "react-icons/fa6";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[80vh] w-full flex-col items-center justify-center bg-brand-navy px-4 text-center text-white">
      {/* Background radial gradient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15)_0,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 flex max-w-xl flex-col items-center gap-6">
        <h1 className="text-8xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 md:text-9xl">
          404
        </h1>
        <div className="h-1 w-24 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
        <h2 className="text-2xl font-bold md:text-3xl text-white">
          صفحه مورد نظر یافت نشد!
        </h2>
        <p className="text-sm md:text-base text-gray-300 leading-relaxed max-w-md">
          متأسفانه صفحه‌ای که به دنبال آن هستید وجود ندارد یا آدرس آن تغییر کرده است.
        </p>

        <Link href="/" className="mt-4">
          <MagicButton
            title="بازگشت به صفحه اصلی"
            icon={<FaLocationArrow />}
            position="right"
          />
        </Link>
      </div>
    </main>
  );
}
