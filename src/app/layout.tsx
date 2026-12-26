import type { Metadata } from "next";
import { Barlow_Condensed, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { AosProvider } from "@/components/providers/aos-provider";
import { siteConfig } from "@/config/site";
import { OrganizationJsonLd } from "@/components/seo/organization-json-ld";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: siteConfig.websiteUrl
    ? new URL(siteConfig.websiteUrl)
    : undefined,
  title: {
    default: siteConfig.title,
    template: "%s | " + siteConfig.companyName,
  },
  description: siteConfig.description,
  applicationName: siteConfig.companyName,
  alternates: siteConfig.websiteUrl
    ? { canonical: "/" }
    : undefined,
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: siteConfig.companyName,
    title: siteConfig.title,
    description: siteConfig.description,
    ...(siteConfig.websiteUrl
      ? {
          url: siteConfig.websiteUrl,
          images: [
            {
              url: siteConfig.socialImagePath,
              width: 1200,
              height: 630,
              alt: siteConfig.socialImageAlt,
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    ...(siteConfig.websiteUrl
      ? {
          images: [
            {
              url: siteConfig.socialImagePath,
              alt: siteConfig.socialImageAlt,
            },
          ],
        }
      : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang={siteConfig.language}
      className={[manrope.variable, barlowCondensed.variable].join(" ")}>
      <body className="min-h-screen antialiased">
        <OrganizationJsonLd />
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <AosProvider>{children}</AosProvider>
      </body>
    </html>
  );
}
