import Image from "next/image";
import { Container } from "@/components/ui/container";
import { IllustrativeImage } from "@/components/ui/illustrative-image";
import { SectionHeading } from "@/components/ui/section-heading";
import { homepageMessages } from "@/content/homepage-messages";
import { homepageVisuals } from "@/content/visuals";
import type { Facility } from "@/types/content";

interface FacilitiesSectionProps {
  facilities: readonly Facility[];
}

export function FacilitiesSection({ facilities }: FacilitiesSectionProps) {
  return (
    <section
      aria-labelledby="facilities-heading"
      className="scroll-mt-20 border-y border-brand-dark/10 py-16 md:py-20"
      id="facilities"
    >
      <Container>
        <div className="grid items-end gap-5 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
          <div data-aos="fade-up">
            <SectionHeading eyebrow="Facilities" id="facilities-heading" title="Facilities" />
          </div>
          {facilities.length === 0 ? (
            <p className="type-body max-w-2xl text-brand-dark/65 md:justify-self-end" data-aos="fade-up">
              {homepageMessages.facilities}
            </p>
          ) : null}
        </div>

        {facilities.length > 0 ? (
          <ul className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((facility, index) => (
              <li className={index === 0 ? "lg:row-span-2" : ""} data-aos="fade-up" key={facility.id}>
                <figure className="relative h-full min-h-56 overflow-hidden bg-brand-dark/[0.045]">
                  {facility.image ? (
                    <Image
                      alt={facility.image.alt}
                      className="object-cover"
                      fill
                      sizes={facility.image.sizes ?? "(min-width: 1024px) 33vw, 100vw"}
                      src={facility.image.src}
                    />
                  ) : null}
                  <figcaption className="absolute inset-x-0 bottom-0 z-10 bg-brand-dark/90 px-4 py-3 text-brand-white">
                    <span className="type-subheading block uppercase">{facility.name}</span>
                    {facility.description ? <span className="type-body mt-1 block text-brand-white/70">{facility.description}</span> : null}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-9" data-aos="fade-up">
            <IllustrativeImage
              className="aspect-[16/9] w-full sm:aspect-[5/3]"
              image={homepageVisuals.facility}
            />
          </div>
        )}
      </Container>
    </section>
  );
}
