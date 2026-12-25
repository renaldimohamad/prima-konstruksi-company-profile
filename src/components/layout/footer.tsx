import Link from "next/link";
import { Container } from "@/components/ui/container";
import { homepageMessages } from "@/content/homepage-messages";
import type { ContactInfo, NavigationItem, Service } from "@/types/content";

interface FooterProps {
  companyName: string;
  items: readonly NavigationItem[];
  services: readonly Service[];
  contact: ContactInfo;
}

export function Footer({ companyName, items, services, contact }: FooterProps) {
  const phoneHref = contact.phone?.replace(/[^\d+]/g, "");

  return (
    <footer className="bg-brand-dark text-brand-white">
      <Container
        className={
          "grid grid-cols-2 gap-x-8 gap-y-9 py-12 sm:gap-x-12 lg:gap-10 lg:py-14 " +
          (services.length > 0
            ? "lg:grid-cols-[1.2fr_1fr_1.2fr_1fr]"
            : "lg:grid-cols-[1.4fr_1fr_1.2fr]")
        }>
        <div className="col-span-2 lg:col-span-1" data-aos="fade-up">
          <Link
            className="font-heading text-2xl font-bold uppercase tracking-wide"
            href="/#home">
            {companyName}
          </Link>
          <span
            aria-hidden="true"
            className="mt-5 block h-1 w-12 bg-brand-orange"
          />
        </div>

        <div data-aos="fade-up">
          <h2 className="type-subheading uppercase">Navigasi</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 lg:grid-cols-1">
            {items.map((item) => (
              <li key={item.id}>
                <Link
                  className="type-ui text-brand-white/70 transition-colors hover:text-brand-white"
                  href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {services.length > 0 ? (
          <div data-aos="fade-up">
            <h2 className="type-subheading uppercase">Layanan</h2>
            <ul className="mt-4 space-y-2">
              {services.map((service) => (
                <li className="type-ui text-brand-white/70" key={service.id}>
                  <Link
                    className="transition-colors hover:text-brand-white"
                    href="/#services">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="col-span-2 lg:col-span-1" data-aos="fade-up">
          <h2 className="type-subheading uppercase">Kontak</h2>
          <ul className="type-ui mt-4 space-y-2 text-brand-white/70">
            {contact.email ? (
              <li>
                <a
                  className="break-all transition-colors hover:text-brand-white"
                  href={"mailto:" + contact.email}>
                  {contact.email}
                </a>
              </li>
            ) : null}
            {contact.phone && phoneHref ? (
              <li>
                <a
                  className="transition-colors hover:text-brand-white"
                  href={"tel:" + phoneHref}>
                  {contact.phone}
                </a>
              </li>
            ) : null}
            {contact.address ? <li>{contact.address}</li> : null}
            {contact.socialLinks.map((social) => (
              <li key={social.id}>
                <a
                  className="transition-colors hover:text-brand-white"
                  href={social.href}
                  rel="noreferrer"
                  target="_blank">
                  {social.label}
                </a>
              </li>
            ))}
            {!contact.email &&
            !contact.phone &&
            !contact.address &&
            contact.socialLinks.length === 0 ? (
              <li className="type-body max-w-xs">{homepageMessages.contact}</li>
            ) : null}
          </ul>
        </div>
      </Container>

      <Container className="border-t border-brand-white/15 py-4">
        <p className="type-ui text-brand-white/55">
          © {new Date().getFullYear()} {companyName}
        </p>
      </Container>
    </footer>
  );
}
