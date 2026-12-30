"use client";

import { motion, useReducedMotion } from "framer-motion";

interface HairlineDividerProps {
  tone?: "dark" | "light" | "brass";
  className?: string;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HairlineDivider({
  tone = "dark",
  className = "",
}: HairlineDividerProps) {
  const prefersReduced = useReducedMotion();
  const colorClass =
    tone === "brass"
      ? "bg-brass/55"
      : tone === "dark"
        ? "bg-hairline-dark"
        : "bg-hairline";

  if (prefersReduced) {
    return (
      <div
        aria-hidden="true"
        className={`h-px w-full ${colorClass} ${className}`}
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0.15, opacity: 0.45 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
      style={{ transformOrigin: "left" }}
      className={`h-px w-full ${colorClass} ${className}`}
    />
  );
}
