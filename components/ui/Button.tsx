import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "outline";
  className?: string;
};

export default function Button({
  children,
  href = "#",
  variant = "primary",
  className = "",
}: Props) {
  const base =
    "inline-flex items-center justify-center rounded-full px-8 py-4 font-black transition";

  const styles =
    variant === "primary"
      ? "btn-premium"
      : "border border-[#8b4513]/30 bg-white/60 text-[#7a2f08] shadow-sm backdrop-blur hover:bg-white";

  return (
    <a href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </a>
  );
}