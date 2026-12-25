import { Container } from "@/components/ui/container";
import { ServiceCards } from "@/components/ui/service-cards";
import { SectionHeading } from "@/components/ui/section-heading";
import { homepageMessages } from "@/content/homepage-messages";
import { homepageVisuals } from "@/content/visuals";
import { IllustrativeImage } from "@/components/ui/illustrative-image";
import type { Service } from "@/types/content";

interface ServicesSectionProps {
  services: readonly Service[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section
      aria-labelledby="services-heading"
      className="section-space scroll-mt-20 bg-brand-dark/[0.035]"
      id="services"
    >
      <Container>
        <div data-aos="fade-up">
          <SectionHeading eyebrow="What we do" id="services-heading" title="Services" />
        </div>

        {services.length > 0 ? (
          <div className="mt-8" data-aos="fade-up">
            <ServiceCards services={services} />
          </div>
        ) : (
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12">
            <p className="type-body max-w-xl text-brand-dark/70" data-aos="fade-up">
              {homepageMessages.services}
            </p>
            <IllustrativeImage
              className="aspect-[16/9] w-full bg-brand-dark/10"
              image={homepageVisuals.services}
            />
          </div>
        )}
      </Container>
    </section>
  );
}
