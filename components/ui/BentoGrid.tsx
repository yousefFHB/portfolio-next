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
        // change gap-4 to gap-8, change grid-cols-3 to grid-cols-5, remove md:auto-rows-[18rem], add responsive code
        "grid grid-cols-1 md:grid-cols-6 lg:grid-cols-5 md:grid-row-7 gap-4 lg:gap-8 mx-auto",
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
        "row-span-1 relative overflow-hidden rounded-3xl border font-vazirmatn border-white/10 text-white group/bento hover:shadow-xl transition duration-200 shadow-input dark:shadow-none justify-between flex flex-col space-y-4",
        className
      )}
      style={{
        background: "rgb(4,7,29)",
        backgroundColor:
          "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
      }}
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
            "group-hover/bento:translate-x-2 font-vazirmatn transition duration-200 relative md:h-full min-h-40 flex flex-col px-5 p-5 lg:p-10 text-white"
          )}
        >
          <div className="font-vazirmatn font-extralight md:max-w-32 md:text-xs lg:text-base text-sm text-slate-200 z-10">
            {description}
          </div>
          <div
            className={`font-vazirmatn text-lg lg:text-3xl max-w-96 font-bold z-10 text-white`}
          >
            {title}
          </div>

          {/* for the github 3d globe */}
          {id === 2 && <GridGlobe />}

          {/* Tech stack list div */}
          {id === 3 && (
            <div className="flex gap-1 lg:gap-5 w-fit absolute -left-3 lg:-left-2">
              {/* tech stack lists */}
              <div className="flex flex-col font-vazirmatn gap-3 md:gap-3 lg:gap-8">
                {leftLists.map((item, i) => (
                  <span
                    key={i}
                    className="lg:py-4 lg:px-3 py-2 px-3 text-xs lg:text-base text-white opacity-90 
                    lg:opacity-100 rounded-lg text-center bg-[#10132E]"
                  >
                    {item}
                  </span>
                ))}
                <span className="lg:py-4 lg:px-3 py-4 px-3  rounded-lg text-center bg-[#10132E]"></span>
              </div>
              <div className="flex flex-col gap-3 md:gap-3 lg:gap-8">
                <span className="lg:py-4 lg:px-3 py-4 px-3  rounded-lg text-center bg-[#10132E]"></span>
                {rightLists.map((item, i) => (
                  <span
                    key={i}
                    className="lg:py-4 lg:px-3 py-2 px-3 text-xs lg:text-base text-white opacity-90 
                    lg:opacity-100 rounded-lg text-center bg-[#10132E]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
          {id === 6 && (
            <div className="mt-5 relative">
              {/* button border magic from tailwind css buttons  */}
              {/* add rounded-md h-8 md:h-8, remove rounded-full */}
              {/* remove focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50 */}
              {/* add handleCopy() for the copy the text */}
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
                title={copied ? "Email is Copied!" : "Copy my email address"}
                icon={<IoCopyOutline />}
                position="left"
                handleClick={handleCopy}
                otherClasses="!bg-[#161A31]"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
