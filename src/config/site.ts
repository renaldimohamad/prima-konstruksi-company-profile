import { companyProfile } from "@/content/company";
import { contactInfo } from "@/content/contact";

const configuredWebsiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const parsedWebsiteUrl = configuredWebsiteUrl
  ? new URL(configuredWebsiteUrl)
  : null;
const isProductionDeployment =
  process.env.VERCEL_ENV === undefined
    ? process.env.NODE_ENV === "production"
    : process.env.VERCEL_ENV === "production";
const isLocalHostname =
  parsedWebsiteUrl?.hostname === "localhost" ||
  parsedWebsiteUrl?.hostname === "127.0.0.1" ||
  parsedWebsiteUrl?.hostname === "[::1]";

export const siteConfig = {
  companyName: companyProfile.name,
  title: companyProfile.name + " | Profil Perusahaan Konstruksi",
  language: "id",
  websiteUrl:
    isProductionDeployment &&
    parsedWebsiteUrl?.protocol === "https:" &&
    !isLocalHostname
      ? parsedWebsiteUrl.origin
      : null,
  description:
    companyProfile.description +
    " Lihat profil perusahaan dan informasi kontak resmi.",
  logoPath: "/brand/logo/logo.jpeg.png",
  socialImagePath: "/api/og",
  socialImageAlt:
    "Logo dan wordmark PT. Prima Konstruksi pada gambar profil perusahaan.",
  contact: contactInfo,
} as const;
