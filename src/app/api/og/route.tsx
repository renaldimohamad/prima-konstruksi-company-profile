/* eslint-disable @next/next/no-img-element */

import { ImageResponse } from "next/og";
import { brandConfig } from "@/config/brand";
import { siteConfig } from "@/config/site";
import { getCompanyNameParts } from "@/lib/company-name";
import { readBrandLogo } from "@/lib/brand-assets";

export const runtime = "nodejs";

export async function GET() {
  const logo = await readBrandLogo();
  const { prefix, primary, secondary } = getCompanyNameParts(
    siteConfig.companyName,
  );

  return new ImageResponse(
    (
      <div
        style={{
          backgroundColor: brandConfig.colors.white,
          color: brandConfig.colors.dark,
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          padding: 64,
          width: "100%",
        }}
      >
        <div
          style={{
            backgroundColor: brandConfig.colors.primary,
            height: 8,
            width: 112,
          }}
        />
        <div
          style={{
            alignItems: "center",
            display: "flex",
            gap: 58,
            height: 380,
          }}
        >
          <div
            style={{
              alignItems: "center",
              border: "2px solid " + brandConfig.colors.dark,
              display: "flex",
              height: 300,
              justifyContent: "center",
              width: 380,
            }}
          >
            {/* @ts-expect-error Satori accepts ArrayBuffer image sources at runtime. */}
            <img alt="" height={206} src={logo} width={300} />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ alignItems: "baseline", display: "flex", gap: 12 }}>
              {prefix ? (
                <span
                  style={{
                    color: brandConfig.colors.primary,
                    fontSize: 28,
                    fontWeight: 700,
                  }}
                >
                  {prefix}
                </span>
              ) : null}
              <span style={{ fontSize: 88, fontWeight: 800, lineHeight: 0.9 }}>
                {primary}
              </span>
            </div>
            <span
              style={{
                fontSize: 34,
                fontWeight: 600,
                letterSpacing: 7,
                marginLeft: 46,
                marginTop: 8,
              }}
            >
              {secondary}
            </span>
            <span
              style={{
                color: brandConfig.colors.dark,
                fontSize: 24,
                letterSpacing: 5,
                marginLeft: 46,
                marginTop: 36,
              }}
            >
              PROFIL PERUSAHAAN
            </span>
          </div>
        </div>
        <div
          style={{
            borderTop: "2px solid " + brandConfig.colors.primary,
            color: brandConfig.colors.dark,
            display: "flex",
            fontSize: 22,
            fontWeight: 600,
            paddingTop: 18,
          }}
        >
          {siteConfig.companyName}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
