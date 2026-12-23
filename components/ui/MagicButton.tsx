import React from "react";

const MagicButton = ({
  title,
  icon,
  position,
  handleClick,
  otherClasses,
}: {
  title: string;
  icon: React.ReactNode;
  position: string;
  handleClick?: () => void;
  otherClasses?: string;
}) => {
  return (
    <button
      aria-label={title}
      type="button"
      onClick={handleClick}
      className={`inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-[#101633] px-6 text-sm font-medium text-white transition-colors duration-200 hover:border-white/30 hover:bg-[#172047] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 md:w-auto md:min-w-48 ${otherClasses ?? ""}`}
    >
      {position === "left" && icon}
      <span>{title}</span>
      {position === "right" && icon}
    </button>
  );
};

export default MagicButton;