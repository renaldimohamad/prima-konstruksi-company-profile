import { Clock, Medal, ShieldCheck, Users } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { homepageMessages } from "@/content/homepage-messages";
import type { Strength } from "@/types/content";

const strengthIcons = [ShieldCheck, Medal, Users, Clock];

interface WhyChooseUsSectionProps {
  strengths: readonly Strength[];
}

export function WhyChooseUsSection({ strengths }: WhyChooseUsSectionProps) {
  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="scroll-mt-20 py-16 md:py-20"
      id="why-choose-us"
    >
      <Container>
        <div className="flex justify-center text-center" data-aos="fade-up">
          <SectionHeading
            eyebrow="Our approach"
            id="why-choose-us-heading"
            title="Why Choose Us"
          />
        </div>

        {strengths.length > 0 ? (
          <div className="mt-11 grid gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {strengths.map((strength, index) => {
              const Icon = strengthIcons[index % strengthIcons.length];

              return (
                <article
                  className="px-5 text-center sm:border-l sm:border-brand-dark/15 sm:first:border-l-0 sm:last:border-r-0 lg:px-7"
                  data-aos="fade-up"
                  data-aos-delay={index % 4 * 80}
                  key={strength.id}
                >
                  <Icon aria-hidden="true" className="mx-auto text-brand-orange" size={42} strokeWidth={1.5} />
                  <h3 className="type-subheading mt-5 uppercase">
                    {strength.title}
                  </h3>
                  {strength.description ? (
                    <p className="type-body mx-auto mt-3 max-w-xs text-brand-dark/65">
                      {strength.description}
                    </p>
                  ) : null}
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 border-y border-brand-dark/15 py-8 md:py-10" data-aos="fade-up">
            <p className="type-body max-w-3xl text-brand-dark/70">
              {homepageMessages.strengths}
            </p>
            <span aria-hidden="true" className="mt-7 block h-1 w-16 bg-brand-orange" />
          </div>
        )}
      </Container>
    </section>
  );
}
