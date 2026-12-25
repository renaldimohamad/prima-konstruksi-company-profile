import { Building2, Factory, Settings, Wrench } from "lucide-react";
import { Container } from "@/components/ui/container";
import { IllustrativeImage } from "@/components/ui/illustrative-image";
import { SectionHeading } from "@/components/ui/section-heading";
import { homepageMessages } from "@/content/homepage-messages";
import { homepageVisuals } from "@/content/visuals";
import type { Service } from "@/types/content";

const serviceIcons = [Building2, Factory, Settings, Wrench];

interface ServicesSectionProps {
  services: readonly Service[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section
      aria-labelledby="services-heading"
      className="scroll-mt-20 bg-brand-dark/[0.035] py-16 md:py-20"
      id="services"
    >
      <Container>
        <div data-aos="fade-up">
          <SectionHeading eyebrow="What we do" id="services-heading" title="Services" />
        </div>

        {services.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 border-l border-t border-brand-dark/15 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => {
              const Icon = serviceIcons[index % serviceIcons.length];

              return (
                <article
              className="min-h-48 border-b border-r border-brand-dark/15 bg-brand-white px-6 py-7 sm:px-8"
                  data-aos="fade-up"
                  data-aos-delay={index % 4 * 80}
                  key={service.id}
                >
                  <div className="flex items-center justify-between gap-4">
                    <Icon aria-hidden="true" className="text-brand-orange" size={30} strokeWidth={1.6} />
                    <span className="type-ui tabular-nums text-brand-dark/45">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="type-subheading mt-7 uppercase">
                    {service.title}
                  </h3>
                  {service.description ? (
                    <p className="type-body mt-3 text-brand-dark/65">{service.description}</p>
                  ) : null}
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-9 grid items-center gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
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
