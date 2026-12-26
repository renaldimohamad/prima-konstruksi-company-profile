import { Container } from "@/components/ui/container";
import { IllustrativeImage } from "@/components/ui/illustrative-image";
import { SectionHeading } from "@/components/ui/section-heading";
import { homepageMessages } from "@/content/homepage-messages";
import { homepageVisuals } from "@/content/visuals";
import type { CommitmentContent } from "@/types/content";

interface CommitmentSectionProps {
  content: CommitmentContent;
}

export function CommitmentSection({ content }: CommitmentSectionProps) {
  const summary = content.summary || homepageMessages.commitment;

  return (
    <section
      aria-labelledby="commitment-heading"
      className="section-space scroll-mt-20 relative isolate overflow-hidden bg-brand-dark text-brand-white"
      id="commitment"
    >
      <Container>
        <div className="grid items-center gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <div>
              <SectionHeading
                description={summary}
                eyebrow="Safety, health and environment"
                id="commitment-heading"
                title={content.heading || "HSE Commitment"}
                tone="inverse"
              />
            </div>

            {content.items.length > 0 ? (
              <ul className="mt-8 grid gap-x-6 gap-y-5 border-t border-brand-white/20 pt-6 lg:grid-cols-3">
                {content.items.map((item) => (
                  <li className="border-l-2 border-brand-orange pl-4" data-aos="fade-up" key={item.id}>
                    <h3 className="type-subheading uppercase">{item.title}</h3>
                    {item.description ? (
                      <p className="type-body mt-2 text-brand-white/70">{item.description}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : null}

            {content.metrics.length > 0 ? (
              <dl className="mt-8 grid grid-cols-2 border-t border-brand-white/20">
                {content.metrics.map((metric) => (
                  <div className="border-b border-r border-brand-white/20 px-4 py-5 first:pl-0" data-aos="fade-up" key={metric.id}>
                    <dt className="type-ui font-semibold uppercase tracking-[0.08em] text-brand-white/70">{metric.label}</dt>
                    <dd className="type-section mt-1">{metric.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>

          <div>
            <IllustrativeImage
              className="aspect-[4/3] w-full bg-brand-white/[0.035]"
              image={homepageVisuals.commitment}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}







