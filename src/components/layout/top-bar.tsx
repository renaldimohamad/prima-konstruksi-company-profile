import { Mail, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { ContactInfo } from "@/types/content";

interface TopBarProps {
  companyName: string;
  contact: ContactInfo;
  previewNote?: string;
}

export function TopBar({ companyName, contact, previewNote }: TopBarProps) {
  const hasContact = Boolean(contact.email || contact.phone || contact.address);

  if (!hasContact && !previewNote) {
    return null;
  }

  const phoneHref = contact.phone?.replace(/[^\d+]/g, "");

  return (
    <div className="bg-brand-dark text-brand-white">
      <Container className="type-ui flex min-h-8 flex-wrap items-center justify-between gap-x-5 gap-y-1 py-1">
        <p className="font-medium">{companyName}</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {contact.email ? (
            <a className="inline-flex items-center gap-2 break-all hover:text-brand-orange" href={"mailto:" + contact.email}>
              <Mail aria-hidden="true" size={15} />
              <span>{contact.email}</span>
            </a>
          ) : null}
          {contact.phone && phoneHref ? (
            <a className="inline-flex items-center gap-2 hover:text-brand-orange" href={"tel:" + phoneHref}>
              <Phone aria-hidden="true" size={15} />
              <span>{contact.phone}</span>
            </a>
          ) : null}
          {!hasContact && previewNote ? <p>{previewNote}</p> : null}
        </div>
      </Container>
    </div>
  );
}
