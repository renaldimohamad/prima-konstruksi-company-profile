import { companyProfile } from "@/content/company";
import { contactInfo } from "@/content/contact";

export const siteConfig = {
  companyName: companyProfile.name,
  title: `${companyProfile.name} | Profil Perusahaan`,
  language: "id",
  websiteUrl: null,
  description: "Profil perusahaan, layanan konstruksi, contoh materi demo, dan informasi kontak PT. Prima Konstruksi.",
  logoPath: "/brand/logo/logo.jpeg.png",
  contact: contactInfo,
} as const;
