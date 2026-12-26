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
      className="section-space scroll-mt-20"
      id="news"
    >
      <Container>
        <div className="grid items-end gap-5 border-b border-brand-dark/15 pb-6 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
          <div>
            <SectionHeading eyebrow="Company updates" id="news-heading" title="News" />
          </div>
          {items.length === 0 ? (
            <p className="type-body max-w-2xl text-brand-dark/65 md:justify-self-end" data-aos="fade">
              {homepageMessages.news}
            </p>
          ) : null}
        </div>

        {items.length > 0 ? (
          <ul className="mt-7 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 editorial-card-grid">
            {items.map((item) => (
              <li className="group flex min-w-0 flex-col overflow-hidden rounded-[var(--radius-card)] border border-brand-dark/10 bg-brand-white transition-[border-color,box-shadow] duration-200 hover:border-brand-dark/20 hover:shadow-sm" data-aos="fade-up" key={item.id}>
                {item.image ? (
                  <div className="relative aspect-[3/2] overflow-hidden bg-brand-dark/[0.04]">
                    <Image
                      alt={item.image.alt}
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                      fill
                      sizes={item.image.sizes ?? "(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw"}
                      src={item.image.src}
                    />
                    {item.image.caption ? (
                      <span className="type-ui absolute bottom-2 left-2 rounded-[var(--radius-badge)] bg-brand-dark/80 px-2 py-1 font-semibold text-brand-white">
                        {item.image.caption}
                      </span>
                    ) : null}
                  </div>
                ) : null}
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="type-ui flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold uppercase tracking-[0.07em] text-brand-dark/50">
                    {item.demoLabel ? <span className="text-brand-orange">{item.demoLabel}</span> : null}
                    {item.publishedAt ? <span>{item.publishedAt}</span> : null}
                  </div>
                  <h3 className="type-subheading mt-2 line-clamp-2 min-h-[2.5em] uppercase">
                    {item.title}
                  </h3>
                  {item.summary ? (
                    <p className="type-body mt-2 line-clamp-3 text-brand-dark/65">
                      {item.summary}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        ) : null}
      </Container>
    </section>
  );
}







