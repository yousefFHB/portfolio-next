import Approach from "@/components/Approach";
import Experience from "@/components/Experience";
import Hero from "@/components/hero";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "یوسف فرح بخش",
  alternateName: "Yousef Farahbakhsh",
  url: "https://youseffarahbakhsh.com",
  jobTitle: "توسعه‌دهنده فول استک (Full-Stack Developer)",
  sameAs: [
    "https://github.com/yousefFHB",
    "https://www.linkedin.com/in/yousef-farahbakhsh",
    "https://t.me/Yousef_fhb",
  ],
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MERN Stack",
    "GSAP",
    "Tailwind CSS",
    "Full-Stack Development",
  ],
};

export default function Home() {
  return (
    <main className="relative flex min-h-screen w-full flex-col bg-brand-navy">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <div className="relative z-10 bg-brand-navy">
        <Experience />
        <Approach />
      </div>
    </main>
  );
}
