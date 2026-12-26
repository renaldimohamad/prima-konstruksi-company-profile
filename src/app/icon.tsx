/* eslint-disable @next/next/no-img-element */

import { ImageResponse } from "next/og";
import { readBrandLogo } from "@/lib/brand-assets";
import { brandConfig } from "@/config/brand";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default async function Icon() {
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
        <img alt="" height={22} src={logo} width={30} />
      </div>
    ),
    size,
  );
}
