import { IllustrativeImage } from "@/components/ui/illustrative-image";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { homepageMessages } from "@/content/homepage-messages";
import { homepageVisuals } from "@/content/visuals";
import type { AboutContent } from "@/types/content";

interface AboutSectionProps {
  content: AboutContent;
}

export function AboutSection({ content }: AboutSectionProps) {
  const paragraphs = content.paragraphs.length > 0 ? content.paragraphs : [homepageMessages.about];

  return (
    <section
      aria-labelledby="about-heading"
      className="section-space scroll-mt-24 overflow-hidden"
      id="about"
    >
      <Container>
        <div className="grid min-w-0 items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div data-aos="fade-up">
            <SectionHeading
              eyebrow="About us"
              id="about-heading"
              title={content.heading || "About the Company"}
            />
            <div className="mt-6 space-y-4">
              {paragraphs.map((paragraph, index) => (
                <p className="type-body max-w-xl text-brand-dark/70" key={index}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="relative pl-0 sm:pl-5" data-aos="fade-left">
            <span
              aria-hidden="true"
              className="absolute bottom-[-0.75rem] left-0 top-5 hidden w-3 bg-brand-orange sm:block"
            />
            <div className="grid min-w-0 grid-cols-[minmax(0,1.1fr)_minmax(0,0.74fr)] items-end gap-3 sm:gap-4">
              {content.image ? (
                <IllustrativeImage
                  className="aspect-[4/3] w-full min-w-0 bg-brand-dark/10"
                  image={content.image}
                  imageClassName="object-[center_45%]"
                />
              ) : null}
              <IllustrativeImage
                className="aspect-[4/5] w-full min-w-0 bg-brand-dark/10"
                image={homepageVisuals.facility}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
