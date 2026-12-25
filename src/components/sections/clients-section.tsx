import Image from "next/image";
import { Building2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { homepageMessages } from "@/content/homepage-messages";
import type { Client } from "@/types/content";

interface ClientsSectionProps {
  clients: readonly Client[];
}

export function ClientsSection({ clients }: ClientsSectionProps) {
  return (
    <section
      aria-labelledby="clients-heading"
      className="scroll-mt-20 py-16 md:py-20"
      id="clients"
    >
      <Container>
        <div className="grid items-end gap-5 border-b border-brand-dark/15 pb-7 md:grid-cols-[0.7fr_1.3fr] md:gap-10">
          <div data-aos="fade-up">
            <SectionHeading eyebrow="Our clients" id="clients-heading" title="Clients and Partners" />
          </div>
          {clients.length === 0 ? (
            <p className="type-body max-w-2xl text-brand-dark/65 md:justify-self-end" data-aos="fade-up">
              {homepageMessages.clients}
            </p>
          ) : null}
        </div>

        {clients.length > 0 ? (
          <ul className="mt-7 grid grid-cols-2 border-l border-t border-brand-dark/15 sm:grid-cols-3 lg:grid-cols-4">
            {clients.map((client, index) => (
              <li
                className="flex min-h-24 items-center justify-center border-b border-r border-brand-dark/15 px-4 py-5 sm:min-h-28"
                data-aos="fade-up"
                data-aos-delay={index % 4 * 70}
                key={client.id}
              >
                {client.logo ? (
                  <Image
                    alt={client.logo.alt || client.name}
                    className="h-auto max-h-16 w-auto max-w-full object-contain"
                    height={client.logo.height}
                    sizes={client.logo.sizes ?? "160px"}
                    src={client.logo.src}
                    width={client.logo.width}
                  />
                ) : (
                  client.name ? (
                    <span className="type-ui font-semibold uppercase tracking-[0.08em] text-brand-dark/55">
                      {client.name}
                    </span>
                  ) : null
                )}
              </li>
            ))}
          </ul>
        ) : (
          <div aria-hidden="true" className="mt-7 flex items-center gap-3 text-brand-dark/35" data-aos="fade-up">
            <Building2 size={19} strokeWidth={1.5} />
            <span className="h-px flex-1 bg-brand-dark/10" />
          </div>
        )}
      </Container>
    </section>
  );
}
