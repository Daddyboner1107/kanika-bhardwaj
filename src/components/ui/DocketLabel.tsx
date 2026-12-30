import type { ReactNode } from "react";

interface DocketLabelProps {
  children: ReactNode;
  tone?: "brass" | "brass-muted" | "light-muted" | "dark-muted";
  className?: string;
}

const TONE_MAP = {
  brass: "text-brass",
  "brass-muted": "text-brass-muted",
  "light-muted": "text-[#F5F2EB]/65",
  "dark-muted": "text-[#52545C]",
};

export function DocketLabel({
  children,
  tone = "brass",
  className = "",
}: DocketLabelProps) {
  return (
    <span className={`docket-code inline-block ${TONE_MAP[tone]} ${className}`}>
      {children}
    </span>
  );
}
