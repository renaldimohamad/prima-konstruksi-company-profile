import { companyProfile } from "@/content/company";
import { contactInfo } from "@/content/contact";

export const siteConfig = {
  companyName: companyProfile.name,
  title: `${companyProfile.name} | Company Profile`,
  language: "en",
  websiteUrl: null,
  description: "Company profile, facilities, services, and verified project information.",
  logoPath: "/brand/logo/logo.jpeg.png",
  contact: contactInfo,
} as const;
