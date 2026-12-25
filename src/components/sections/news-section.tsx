import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { homepageMessages } from "@/content/homepage-messages";
import type { NewsItem } from "@/types/content";

interface NewsSectionProps {
  items: readonly NewsItem[];
}

export function NewsSection({ items }: NewsSectionProps) {
  return (
    <section
      aria-labelledby="news-heading"
      className="scroll-mt-20 py-16 md:py-20"
      id="news"
    >
      <Container>
        <div className="grid items-end gap-5 border-b border-brand-dark/15 pb-7 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
          <div data-aos="fade-up">
            <SectionHeading eyebrow="Company updates" id="news-heading" title="News" />
          </div>
          {items.length === 0 ? (
            <p className="type-body max-w-2xl text-brand-dark/65 md:justify-self-end" data-aos="fade-up">
              {homepageMessages.news}
            </p>
          ) : null}
        </div>

        {items.length > 0 ? (
          <ul className="mt-7 divide-y divide-brand-dark/15 border-b border-brand-dark/15">
            {items.map((item) => (
              <li className="grid gap-5 py-6 sm:grid-cols-[0.42fr_0.58fr] sm:gap-8" data-aos="fade-up" key={item.id}>
                {item.image ? (
                  <Image
                    alt={item.image.alt}
                    className="aspect-[16/9] h-auto w-full object-cover"
                    height={item.image.height}
                    sizes={item.image.sizes ?? "(min-width: 640px) 42vw, 100vw"}
                    src={item.image.src}
                    width={item.image.width}
                  />
                ) : null}
                <div className="self-center">
                  {item.publishedAt ? <p className="type-ui font-semibold uppercase tracking-[0.08em] text-brand-dark/50">{item.publishedAt}</p> : null}
                  <h3 className="type-subheading mt-2 uppercase">{item.title}</h3>
                  {item.summary ? <p className="type-body mt-3 max-w-2xl text-brand-dark/65">{item.summary}</p> : null}
                </div>
              </li>
            ))}
          </ul>
        ) : null}
      </Container>
    </section>
  );
}
