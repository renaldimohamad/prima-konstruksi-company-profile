import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { HeroContent } from "@/types/content";

interface HeroSectionProps {
  companyName: string;
  content: HeroContent;
  sectionIds: ReadonlySet<string>;
}

export function HeroSection({
  companyName,
  content,
  sectionIds,
}: HeroSectionProps) {
  const title = content.heading || companyName;
  const titleLines = title.split(/\r?\n/);
  const action = content.primaryAction;
  const showAction = Boolean(action && sectionIds.has(action.targetSectionId));

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[min(70svh,42rem)] overflow-hidden bg-brand-dark text-brand-white"
      id="home">
      {content.image ? (
        <Image
          alt={content.image.alt}
          className="object-cover object-[center_42%]"
          fill
          priority
          sizes={content.image.sizes ?? "100vw"}
          src={content.image.src}
        />
      ) : null}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-r from-brand-dark/95 via-brand-dark/65 to-brand-dark/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-[linear-gradient(108deg,transparent_12%,color-mix(in_srgb,var(--color-brand-orange)_12%,transparent)_34%,color-mix(in_srgb,var(--color-brand-orange)_24%,transparent)_54%,transparent_84%)] opacity-65 sm:opacity-100"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_80%_44%,color-mix(in_srgb,var(--color-brand-red)_20%,transparent)_0%,color-mix(in_srgb,var(--color-brand-red)_12%,transparent)_27%,transparent_64%)] opacity-60 sm:opacity-100"
      />

      <Container className="relative z-10 flex w-full items-center py-20 sm:py-24">
        <div className="min-w-0 w-full max-w-3xl">
          {content.eyebrow ? (
            <p className="type-eyebrow mb-4 uppercase text-brand-white/75" data-aos="fade">
              {content.eyebrow}
            </p>
          ) : null}
          <h1
            className="type-display max-w-full break-normal uppercase"
            data-aos="fade-up"
            id="hero-heading">
            {titleLines.map((line, index) => (
              <span
                className={
                  titleLines.length > 1 ? "block whitespace-nowrap" : "block"
                }
                key={`${index}-${line}`}>
                {line}
              </span>
            ))}
          </h1>
          {content.description ? (
            <p className="type-body mt-5 w-[calc(100vw_-_2.5rem)] max-w-2xl text-brand-white/85" data-aos="fade">
              {content.description}
            </p>
          ) : null}
          {showAction && action ? (
            <div className="mt-6" data-aos="fade-up">
              <Button href={"#" + action.targetSectionId}>
                {action.label}
                <ArrowRight aria-hidden="true" size={18} />
              </Button>
            </div>
          ) : null}
        </div>
      </Container>

      {content.image?.caption ? (
        <p className="type-ui absolute bottom-3 right-4 z-10 max-w-xs bg-brand-dark/85 px-3 py-2 font-semibold tracking-[0.04em] text-brand-white sm:bottom-5 sm:right-6">
          {content.image.caption}
        </p>
      ) : null}
    </section>
  );
}
