import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

export default function GlassCard({ children, className = "" }: Props) {
  return (
    <div className={`card-premium rounded-[2rem] ${className}`}>
      {children}
    </div>
  );
}