import Approach from "@/components/Approach";
import Experience from "@/components/Experience";
import Hero from "@/components/hero";
export default function Home() {
  return (
    <main className="relative flex min-h-screen w-full flex-col bg-brand-navy">
      <Hero />
      <div className="relative z-10 bg-brand-navy">
        <Experience />
        <Approach />
      </div>
    </main>
  );
}
