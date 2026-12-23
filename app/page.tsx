import type { Metadata } from "next";
import ImageSequenceHero from "@/components/hero/ImageSequenceHero";
import WorkExperience from "@/components/experience/WorkExperience";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://yousef-fhb.ir/",
  },
};

export default function Home() {
  return (
    <div data-native-scroll className="relative flex min-h-screen w-full flex-col bg-brand-navy">
      <ImageSequenceHero />
      <WorkExperience fromSequence />
    </div>
  );
}

