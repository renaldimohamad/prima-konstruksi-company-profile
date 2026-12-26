/* eslint-disable @next/next/no-img-element */

import { ImageResponse } from "next/og";
import { readBrandLogo } from "@/lib/brand-assets";
import { brandConfig } from "@/config/brand";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const logo = await readBrandLogo();

  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          backgroundColor: brandConfig.colors.white,
          display: "flex",
          height: "100%",
          justifyContent: "center",
          width: "100%",
        }}
      >
        {/* @ts-expect-error Satori accepts ArrayBuffer image sources at runtime. */}
        <img alt="" height={124} src={logo} width={180} />
      </div>
    ),
    size,
  );
}
