import { contactInfo } from "@/content/contact";
import { siteConfig } from "@/config/site";

export function OrganizationJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.companyName,
    description: siteConfig.description,
    ...(siteConfig.websiteUrl
      ? {
          url: siteConfig.websiteUrl,
          logo: new URL(siteConfig.logoPath, siteConfig.websiteUrl).toString(),
        }
      : {}),
    ...(contactInfo.email ? { email: contactInfo.email } : {}),
    ...(contactInfo.phone ? { telephone: contactInfo.phone } : {}),
    ...(contactInfo.address
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: contactInfo.address,
          },
        }
      : {}),
    ...(contactInfo.socialLinks.length > 0
      ? { sameAs: contactInfo.socialLinks.map((social) => social.href) }
      : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
