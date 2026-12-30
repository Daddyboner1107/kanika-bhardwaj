"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary-dark" | "primary-light" | "secondary" | "ghost";

interface EditorialButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  "primary-dark":
    "border border-brass bg-brass text-obsidian hover:border-[#F5F2EB] hover:bg-[#F5F2EB]",
  "primary-light":
    "border border-obsidian bg-obsidian text-[#F5F2EB] hover:border-brass hover:bg-brass hover:text-obsidian",
  secondary:
    "border border-brass/55 bg-transparent text-[#F5F2EB] hover:border-brass hover:bg-brass/15",
  ghost:
    "border border-transparent bg-transparent text-[#F5F2EB]/80 hover:text-brass",
};

export function EditorialButton({
  variant = "primary-dark",
  className = "",
  children,
  type = "button",
  ...rest
}: EditorialButtonProps) {
  return (
    <button
      type={type}
      className={`docket-code inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2.5 px-6 py-3 transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
