import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { homepageMessages } from "@/content/homepage-messages";
import type { Certification } from "@/types/content";

interface CertificationsSectionProps {
  certifications: readonly Certification[];
}

export function CertificationsSection({ certifications }: CertificationsSectionProps) {
  return (
    <section
      aria-labelledby="certifications-heading"
      className="section-space scroll-mt-20 bg-brand-dark/[0.035]"
      id="certifications"
    >
      <Container>
        <div className="grid items-end gap-5 md:grid-cols-[0.7fr_1.3fr] md:gap-10">
          <div>
            <SectionHeading eyebrow="Verified documentation" id="certifications-heading" title="Certifications" />
          </div>
          {certifications.length === 0 ? (
            <p className="type-body max-w-2xl text-brand-dark/65 md:justify-self-end" data-aos="fade">
              {homepageMessages.certifications}
            </p>
          ) : null}
        </div>

        {certifications.length > 0 ? (
          <ul className="mt-8 grid gap-0 border-t border-brand-dark/15 sm:grid-cols-2">
            {certifications.map((certification, index) => (
              <li className={`flex min-w-0 items-center gap-5 border-b border-brand-dark/15 py-5 sm:px-5 sm:first:pl-0 sm:last:pr-0 ${certifications.length % 2 === 1 && index === certifications.length - 1 ? "sm:col-span-2 sm:w-1/2 sm:justify-self-center" : ""}`} data-aos="fade-up" key={certification.id}>
                {certification.image ? (
                  <div className="flex h-28 w-24 shrink-0 items-center justify-center rounded-[var(--radius-media)] border border-brand-dark/10 bg-brand-white p-2">
                    <Image
                      alt={certification.image.alt || certification.name}
                      className="h-auto max-h-full w-auto max-w-full object-contain"
                      height={certification.image.height}
                      sizes={certification.image.sizes ?? "96px"}
                      src={certification.image.src}
                      width={certification.image.width}
                    />
                  </div>
                ) : null}
                <div className="min-w-0">
                  {certification.demoLabel ? ( <span className="type-ui inline-flex rounded-[var(--radius-badge)] border border-brand-dark/10 bg-brand-dark/[0.035] px-2 py-0.5 font-semibold text-brand-dark/65">{certification.demoLabel}</span> ) : null} <h3 className="type-subheading mt-2 uppercase">{certification.name}</h3>
                  {certification.issuer ? <p className="type-ui mt-1 text-brand-dark/65">{certification.issuer}</p> : null}
                  {certification.description ? <p className="type-body mt-2 text-brand-dark/65">{certification.description}</p> : null}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 border-t border-brand-dark/15 pt-6">
            <p className="type-body max-w-2xl text-brand-dark/65" data-aos="fade">{homepageMessages.certifications}</p>
          </div>
        )}
      </Container>
    </section>
  );
}




