import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";

interface SectionProps {
  id: string;
  children: ReactNode;
  ariaLabelledBy?: string;
  className?: string;
}

export function Section({ id, children, ariaLabelledBy, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={"scroll-mt-20 py-16 md:py-24 " + className}
    >
      <Container>{children}</Container>
    </section>
  );
}
