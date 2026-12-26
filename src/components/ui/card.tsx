import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div className={"rounded-[var(--radius-card)] border border-brand-dark/15 bg-brand-white p-5 sm:p-6 " + className}>
      {children}
    </div>
  );
}

