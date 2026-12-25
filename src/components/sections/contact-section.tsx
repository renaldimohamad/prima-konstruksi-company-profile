import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { homepageMessages } from "@/content/homepage-messages";
import type { ContactInfo } from "@/types/content";

interface ContactSectionProps {
  contact: ContactInfo;
}

export function ContactSection({ contact }: ContactSectionProps) {
  const hasContact = Boolean(
    contact.email || contact.phone || contact.address || contact.socialLinks.length > 0,
  );
  const phoneHref = contact.phone?.replace(/[^\d+]/g, "");

  return (
    <section
      aria-labelledby="contact-heading"
      className="scroll-mt-20 bg-brand-dark/[0.035] py-16 md:py-20"
      id="contact"
    >
      <Container>
        <div className="max-w-3xl">
          <div data-aos="fade-up">
            <SectionHeading
              description={!hasContact ? homepageMessages.contact : undefined}
              eyebrow="Get in touch"
              id="contact-heading"
              title="Contact Us"
            />

            {hasContact ? (
              <ul className="mt-8 space-y-4">
                {contact.email ? (
                  <li className="flex min-w-0 items-start gap-3">
                    <Mail className="mt-1 shrink-0 text-brand-orange" aria-hidden="true" size={18} />
                    <a className="break-all hover:text-brand-orange" href={"mailto:" + contact.email}>
                      {contact.email}
                    </a>
                  </li>
                ) : null}
                {contact.phone && phoneHref ? (
                  <li className="flex items-start gap-3">
                    <Phone className="mt-1 shrink-0 text-brand-orange" aria-hidden="true" size={18} />
                    <a className="hover:text-brand-orange" href={"tel:" + phoneHref}>
                      {contact.phone}
                    </a>
                  </li>
                ) : null}
                {contact.address ? (
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-1 shrink-0 text-brand-orange" aria-hidden="true" size={18} />
                    <span>{contact.address}</span>
                  </li>
                ) : null}
                {contact.socialLinks.map((social) => (
                  <li key={social.id}>
                    <a className="hover:text-brand-orange" href={social.href} rel="noreferrer" target="_blank">
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
