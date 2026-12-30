"use client";

import { useRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type ButtonVariant = "primary-dark" | "primary-light" | "secondary" | "ghost";

interface EditorialButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
  magnetic?: boolean;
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
  magnetic = true,
  ...rest
}: EditorialButtonProps) {
  const prefersReduced = useReducedMotion();
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 260, damping: 20, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    rest.onMouseMove?.(e);
    if (prefersReduced || !magnetic || rest.disabled) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    mx.set(dx);
    my.set(dy);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    rest.onMouseLeave?.(e);
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.button
      ref={btnRef}
      type={type}
      style={prefersReduced || !magnetic ? undefined : { x: sx, y: sy }}
      whileTap={prefersReduced || rest.disabled ? undefined : { scale: 0.98 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group docket-code inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2.5 px-6 py-3 transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${VARIANT_CLASSES[variant]} ${className}`}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </motion.button>
  );
}
