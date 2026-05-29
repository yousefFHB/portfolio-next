import React from "react";
import { Spotlight } from "../ui/spotlight";
import { cn } from "@/lib/utils";
import { TextGenerateEffect } from "../ui/TextGenerateEffect";
import MagicButton from "../ui/MagicButton";
import {  Navigation } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden pb-20 pt-36">
      <div className="pointer-events-none absolute inset-0 z-10">
        <Spotlight
          className="-top-40 -left-10 md:left-32 md:top-20 h-screen "
          fill="white"
        />
        <Spotlight
          className="top-10 left-full  h-[80vh] w-[50vw] "
          fill="purple"
        />
        <Spotlight className="top-28 left-80 h-[80vh] w-[50vw] " fill="blue" />
      </div>
      <div className="absolute inset-0 z-0 min-h-screen w-full overflow-hidden  bg-white dark:bg-black">
        <div
          className={cn(
            "absolute inset-0",
            "bg-size-[70px_70px]",
            "bg-[linear-gradient(to_right,#e4e4e7_1px,transparent_.5px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_.5px)]",
            "dark:bg-[linear-gradient(to_right,#262626_0px,transparent_.6px),linear-gradient(to_bottom,#262626_.2px,transparent_.5px)]",
          )}
        />
        {/* Radial gradient */}
        <div className="pointer-events-none absolute inset-0 bg-white mask-[radial-gradient(ellipse_at_center,transparent_1%,black)] dark:bg-black" />
      </div>

      <div className="flex justify-center relative my-20 z-20">
        <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] items-center justify-center flex flex-col">
          <h2 className="uppercase text-center text-blue-100 max-w-80 tracking-widest text-xs">
            dynamic web magic with next.js
          </h2>
          <TextGenerateEffect
            className="text-center text-[40px] md:text-5xl lg:text-6xl"
            words="Transformming concepts into seamless User Experiances"
          />
          <p className="text-center md:tracking-wider mb-4 text-sm md:text-lg md:text-2xl ">
            Hi, I&apos;m Yousef, a Next.js Developer based in Iran.
          </p>
          <a href="#about">
            <MagicButton
              title="show my work"
              icon={<Navigation />}
              position="right"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
