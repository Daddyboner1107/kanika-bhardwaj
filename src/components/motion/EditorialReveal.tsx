"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface EditorialRevealProps {
  children: ReactNode;
  tier?: "high" | "medium" | "subtle";
  delay?: number;
  className?: string;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function EditorialReveal({
  children,
  tier = "medium",
  delay = 0,
  className = "",
}: EditorialRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const yOffset = tier === "high" ? 24 : tier === "medium" ? 16 : 8;
  const duration = tier === "high" ? 0.72 : tier === "medium" ? 0.6 : 0.45;

  return (
    <motion.div
      initial={{ opacity: 0.9, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
