interface HairlineDividerProps {
  tone?: "dark" | "light";
  className?: string;
}

export function HairlineDivider({
  tone = "dark",
  className = "",
}: HairlineDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`h-px w-full ${
        tone === "dark" ? "bg-hairline-dark" : "bg-hairline"
      } ${className}`}
    />
  );
}
