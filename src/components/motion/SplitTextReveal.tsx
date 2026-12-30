"use client";

import { motion, useReducedMotion } from "framer-motion";

interface SplitTextRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  stagger?: number;
  immediate?: boolean;
  italicWords?: string[];
  italicClassName?: string;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SplitTextReveal({
  text,
  className = "",
  as = "h2",
  delay = 0,
  stagger = 0.045,
  immediate = false,
  italicWords = [],
  italicClassName = "italic text-brass",
}: SplitTextRevealProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(" ");
  const italicSet = new Set(italicWords.map((w) => w.toLowerCase()));

  const renderWords = () =>
    words.map((word, idx) => {
      const clean = word.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
      const isItalic = italicSet.has(clean);

      if (prefersReduced) {
        return (
          <span
            key={`${word}-${idx}`}
            className={`mr-[0.24em] inline-block ${isItalic ? italicClassName : ""}`}
          >
            {word}
          </span>
        );
      }

      return (
        <span
          key={`${word}-${idx}`}
          className="mr-[0.24em] inline-block overflow-hidden align-bottom"
        >
          <motion.span
            className={`inline-block ${isItalic ? italicClassName : ""}`}
            initial={{ y: "105%" }}
            {...(immediate
              ? { animate: { y: "0%" } }
              : {
                  whileInView: { y: "0%" },
                  viewport: { once: true, amount: 0.25 },
                })}
            transition={{
              duration: 0.72,
              delay: delay + idx * stagger,
              ease: EDITORIAL_EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      );
    });

  if (as === "h1") return <h1 className={className}>{renderWords()}</h1>;
  if (as === "h3") return <h3 className={className}>{renderWords()}</h3>;
  if (as === "p") return <p className={className}>{renderWords()}</p>;
  if (as === "span") return <span className={className}>{renderWords()}</span>;
  return <h2 className={className}>{renderWords()}</h2>;
}
