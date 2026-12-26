import type { ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
}

export function Button({ href, children }: ButtonProps) {
  return (
    <a
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-control)] bg-brand-orange px-5 py-3 font-bold text-brand-dark transition-[filter] hover:brightness-95"
      href={href}
    >
      {children}
    </a>
  );
}

