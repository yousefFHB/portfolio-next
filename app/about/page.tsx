import type { Metadata } from "next";
import Grid from "@/components/Grid/Grid";

export const metadata: Metadata = {
  title: "About | Yousef Farahbakhsh",
  description: "Learn more about Yousef Farahbakhsh and his frontend work.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen w-full bg-brand-navy px-6 pb-20 pt-36 text-white">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-widest text-blue-100">
            About
          </p>
          <h1 className="mt-3 text-4xl font-bold md:text-6xl">
            Building polished interfaces with modern web tools.
          </h1>
          <p className="mt-5 text-base leading-8 text-[#C1C2D3] md:text-lg">
            I am Yousef, a Next.js developer focused on responsive layouts,
            smooth interaction, and maintainable frontend architecture.
          </p>
        </div>
        <Grid />
      </section>
    </main>
  );
}
