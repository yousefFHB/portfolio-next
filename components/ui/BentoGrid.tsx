"use client";

import { useState, type ComponentType } from "react";
import { IoCopyOutline } from "react-icons/io5";

import { cn } from "@/lib/utils";

import { BackgroundGradientAnimation } from "./GradientBg";
import GridGlobe from "./GridGlobe";
import MagicButton from "./MagicButton";

type LottieProps = {
  options: {
    loop: boolean;
    autoplay: boolean;
    animationData: object;
    rendererSettings: {
      preserveAspectRatio: string;
    };
  };
  height: number;
  width: number;
};

const leftLists = ["ReactJS", "Restful API", "Typescript"];
const rightLists = ["Express", "NextJS", "MongoDB"];

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-6 lg:grid-cols-5 gap-4 lg:gap-5 mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  id,
  title,
  description,
  //   remove unecessary things here
  img,
  imgClassName,
  titleClassName,
  spareImg,
}: {
  className?: string;
  id: number;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  img?: string | any;
  imgClassName?: string;
  titleClassName?: string;
  spareImg?: string | any;
}) => {
  const [copied, setCopied] = useState(false);
  const [confettiState, setConfettiState] = useState<{
    Component: ComponentType<LottieProps>;
    animationData: object;
  } | null>(null);

  const handleCopy = () => {
    const text = "youseffhbcc@gmail.com";
    navigator.clipboard?.writeText(text);
    setCopied(true);

    if (!confettiState) {
      Promise.all([import("react-lottie"), import("@/data/confetti.json")])
        .then(([lottieMod, jsonMod]) => {
          setConfettiState({
            Component: lottieMod.default as unknown as ComponentType<LottieProps>,
            animationData: jsonMod.default,
          });
        })
        .catch(() => {});
    }
  };

  return (
    <div dir="rtl"
      className={cn(
        "row-span-1 relative overflow-hidden rounded-2xl border font-vazirmatn border-[#181511]/15 bg-[#090D24] text-white group/bento shadow-[0_8px_28px_rgba(24,21,17,0.08)] hover:border-white/25 transition-colors duration-200 justify-between flex flex-col",
        className
      )}
    >
      {/* add img divs */}
      <div className={`${id === 6 && "flex justify-center"} h-full`}>
        <div className="w-full h-full absolute">
          {img && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={typeof img === "string" ? img : img?.src}
              alt={"grid image"}
              loading="lazy"
              decoding="async"
              className={cn(imgClassName, "object-cover object-center ")}
            />
          )}
        </div>
        <div
          className={`absolute right-0 -bottom-5 ${id === 5 && "w-full opacity-80"
            } `}
        >
          {spareImg && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={typeof spareImg === "string" ? spareImg : spareImg?.src}
              alt={"spare image"}
              loading="lazy"
              decoding="async"
              //   width={220}
              className="object-cover object-center w-full h-full"
            />
          )}
        </div>
        {id === 6 && (
          // add background animation , remove the p tag
          <BackgroundGradientAnimation>
            <div className="absolute z-50 inset-0 flex items-center justify-center text-white font-bold px-4 pointer-events-none text-3xl text-center md:text-4xl lg:text-7xl"></div>
          </BackgroundGradientAnimation>
        )}

        <div
          className={cn(
            titleClassName,
            "font-vazirmatn relative md:h-full min-h-44 flex flex-col gap-1.5 p-6 lg:p-8 text-white"
          )}
        >
          <div className="font-vazirmatn font-normal md:max-w-44 text-xs md:text-sm leading-6 text-slate-300 z-10">
            {description}
          </div>
          <div
            className="font-vazirmatn text-xl lg:text-2xl max-w-sm font-bold leading-[1.35] z-10 text-white"
          >
            {title}
          </div>

          {/* for the github 3d globe */}
          {id === 2 && <GridGlobe />}

          {/* Tech stack list div */}
          {id === 3 && (
            <div className="flex gap-2 lg:gap-3 w-fit absolute -left-2 lg:left-2 top-1/2 -translate-y-1/2">
              <div className="flex flex-col font-vazirmatn gap-2 lg:gap-3">
                {leftLists.map((item, i) => (
                  <span
                    key={i}
                    className="py-2 px-3 lg:py-2.5 lg:px-4 text-xs lg:text-sm font-medium text-slate-100 rounded-lg border border-white/10 text-center bg-[#12183A]"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="flex flex-col gap-2 lg:gap-3 mt-5">
                {rightLists.map((item, i) => (
                  <span
                    key={i}
                    className="py-2 px-3 lg:py-2.5 lg:px-4 text-xs lg:text-sm font-medium text-slate-100 rounded-lg border border-white/10 text-center bg-[#12183A]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
          {id === 6 && (
            <div className="mt-5 relative flex justify-center">
              {copied && confettiState && (
                <div className="pointer-events-none absolute -bottom-5 right-0">
                  <confettiState.Component
                    options={{
                      loop: true,
                      autoplay: true,
                      animationData: confettiState.animationData,
                      rendererSettings: {
                        preserveAspectRatio: "xMidYMid slice",
                      },
                    }}
                    height={200}
                    width={400}
                  />
                </div>
              )}

              <MagicButton
                title={copied ? "ایمیل کپی شد!" : "کپی ایمیل من"}
                icon={<IoCopyOutline />}
                position="left"
                handleClick={handleCopy}
                otherClasses="bg-[#12183A] hover:bg-[#192250]"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
