"use client";

import React from "react";
import {
  FaGithub,
  FaLinkedinIn,
  FaTelegram,
  FaPhone,
} from "react-icons/fa6";

interface ProfileCardProps {
  image?: string;
  role?: string;
  phone?: string;
  className?: string;
}

export default function ProfileCard({
  image = "/images/profile.webp",
  role = "Full-Stack & Frontend Developer",
  phone = "+98 912 000 0000",
  className = "",
}: ProfileCardProps) {
  return (
    <div
      className={`w-full max-w-[380px] font-vazirmatn ${className}`}
      dir="ltr"
    >
      <div
        className="
          relative
          overflow-hidden
          border
          border-white/[0.10]
          bg-gray-800
          px-6
          pb-6
          pt-7
          text-white
          rounded-lg
        "
      >
        

        {/* Portrait */}
        <div className="flex justify-center">
          <div
            className="
              h-[200px]
              w-[200px]
              overflow-hidden
              rounded-full
              border
              border-white/[0.14]
              bg-[#0B0F24]
            "
          >
            <img
              src={image}
              alt="Profile"
              className="
                h-full
                w-full
                object-cover
                object-top
                grayscale-[8%]
                transition-transform
                duration-700
                ease-out
                hover:scale-[1.03]
              "
            />
          </div>
        </div>

        {/* Role */}
        <div className="mt-6 text-center">
          <span
            className="
              font-mono
              text-[10px]
              uppercase
              tracking-[0.28em]
              text-cyan-400
            "
          >
            Full-Stack & Frontend
          </span>

          <h2
            className="
              mt-2
              text-lg
              font-medium
              tracking-[-0.02em]
              text-[#E8E8E5]
              sm:text-xl
            "
          >
            Developer
          </h2>
        </div>

        {/* Divider */}
        <div className="my-6 h-px w-full bg-white/[0.08]" />

        {/* Contact row */}
        <div className="flex items-center justify-between">
          {/* Social links */}
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/yousefFHB"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="
                text-[#858996]
                transition-colors
                duration-300
                hover:text-white
              "
            >
              <FaGithub className="text-[17px]" />
            </a>

            <a
              href="https://www.linkedin.com/in/yousef-farahbakhsh"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="
                text-[#858996]
                transition-colors
                duration-300
                hover:text-[#55E6E6]
              "
            >
              <FaLinkedinIn className="text-[17px]" />
            </a>

            <a
              href="https://t.me/Yousef_fhb"
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
              className="
                text-[#858996]
                transition-colors
                duration-300
                hover:text-[#55E6E6]
              "
            >
              <FaTelegram className="text-[17px]" />
            </a>
          </div>

          {/* Phone */}
          <a
            href={`tel:${phone.replace(/\s/g, "")}`}
            className="
              group
              flex
              items-center
              gap-2
              text-[#858996]
              transition-colors
              duration-300
              hover:text-white
            "
            dir="ltr"
          >
            <span
              className="
                text-[11px]
                tracking-wide
                transition-colors
                duration-300
                group-hover:text-[#F5A65B]
              "
            >
              {phone}
            </span>

            <FaPhone
              className="
                text-[12px]
                transition-colors
                duration-300
                group-hover:text-[#F5A65B]
              "
            />
          </a>
        </div>
      </div>
    </div>
  );
}