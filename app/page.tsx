import Approach from "@/components/Approach";
import Experience from "@/components/Experience";
import Hero from "@/components/hero";
import Tech from "@/components/Tech";

export default function Home() {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center bg-brand-navy">
      <Hero />
      <Tech />
      <Experience />
      <Approach/>
    </main>
  );
}
