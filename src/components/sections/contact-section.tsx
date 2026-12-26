import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactForm } from "@/components/ui/contact-form";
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
  const encodedAddress = contact.address ? encodeURIComponent(contact.address) : "";
  const directionsHref = contact.address
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`
    : undefined;
  const mapEmbedHref = contact.address
    ? `https://maps.google.com/maps?q=${encodedAddress}&output=embed`
    : undefined;

  return (
    <section
      aria-labelledby="contact-heading"
      className="section-space scroll-mt-20 bg-brand-dark/[0.035]"
      id="contact"
    >
      <Container>
        <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <SectionHeading
              description={!hasContact ? homepageMessages.contact : undefined}
              eyebrow="Get in touch"
              id="contact-heading"
              title="Contact Us"
            />

            {hasContact ? (
              <ul className="mt-7 space-y-4">
                {contact.email ? (
                  <li className="flex min-w-0 items-start gap-3" data-aos="fade">
                    <Mail aria-hidden="true" className="mt-1 shrink-0 text-brand-orange" size={18} />
                    <a className="break-all transition-colors hover:text-brand-orange" href={`mailto:${contact.email}`}>
                      {contact.email}
                    </a>
                  </li>
                ) : null}
                {contact.phone && phoneHref ? (
                  <li className="flex items-start gap-3" data-aos="fade">
                    <Phone aria-hidden="true" className="mt-1 shrink-0 text-brand-orange" size={18} />
                    <a className="transition-colors hover:text-brand-orange" href={`tel:${phoneHref}`}>
                      {contact.phone}
                    </a>
                  </li>
                ) : null}
                {contact.socialLinks.map((social) => (
                  <li data-aos="fade" key={social.id}>
                    <a className="transition-colors hover:text-brand-orange" href={social.href} rel="noreferrer" target="_blank">
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div data-aos="fade-up">
            <ContactForm recipientEmail={contact.email} />
          </div>
        </div>

        {contact.address ? (
          <div className="mt-10 grid gap-6 border-t border-brand-dark/15 pt-7 lg:grid-cols-[0.72fr_1.28fr] lg:gap-10">
            <div>
              <p className="type-eyebrow uppercase text-brand-dark/55" data-aos="fade">Office location</p>
              <h3 className="type-subheading mt-2 uppercase" data-aos="fade-up">Visit our office</h3>
              <p className="type-body mt-3 max-w-md text-brand-dark/70" data-aos="fade">{contact.address}</p>
              {directionsHref ? (
                <a
                  className="type-ui mt-4 inline-flex min-h-11 items-center gap-2 font-bold uppercase tracking-[0.05em] text-brand-dark transition-colors hover:text-brand-orange"
                  data-aos="fade-up"
                  href={directionsHref}
                  rel="noreferrer"
                  target="_blank"
                >
                  Get directions
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              ) : null}
            </div>

            {mapEmbedHref ? (
              <div className="relative min-h-64 w-full min-w-0 overflow-hidden rounded-[var(--radius-media)] border border-brand-dark/10 bg-brand-white" data-aos="fade">
                <iframe
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0 grayscale-[0.2]"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  src={mapEmbedHref}
                  title={`Map showing ${contact.address}`}
                />
                <div aria-hidden="true" className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 rounded-[var(--radius-badge)] bg-brand-white/95 px-3 py-2 shadow-sm">
                  <MapPin className="text-brand-orange" size={16} />
                  <span className="type-ui font-semibold text-brand-dark">PT. Prima Konstruksi</span>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
      </Container>
    </section>
  );
}






